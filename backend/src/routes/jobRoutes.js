import express from 'express';
import mongoose from 'mongoose';
import Job, { EMPLOYMENT_TYPES, WORK_MODES } from '../models/Job.js';
import { requireHrAuth } from '../middleware/auth.js';
import { uploadJobImages } from '../middleware/upload.js';
import { sanitizeRichText } from '../utils/sanitizeRichText.js';
import { archiveExpiredJobs } from '../services/archiveService.js';

const router = express.Router();

function computeExpiresAt(expiresAtInput, durationDaysInput) {
  if (expiresAtInput) {
    const parsed = new Date(expiresAtInput);
    if (Number.isNaN(parsed.getTime())) {
      throw Object.assign(new Error('Invalid expiresAt date.'), { statusCode: 400 });
    }
    return parsed;
  }

  const defaultDays = Number(process.env.DEFAULT_JOB_EXPIRY_DAYS) || 30;
  const days = durationDaysInput !== undefined ? Number(durationDaysInput) : defaultDays;
  if (!Number.isFinite(days) || days <= 0) {
    throw Object.assign(new Error('durationDays must be a positive number.'), { statusCode: 400 });
  }

  const target = new Date();
  target.setDate(target.getDate() + days);
  return target;
}

function buildFilterQuery(queryParams) {
  const filter = {};
  const { workMode, employmentType, location, search } = queryParams;

  if (workMode && WORK_MODES.includes(workMode)) {
    filter.workMode = workMode;
  }
  if (employmentType && EMPLOYMENT_TYPES.includes(employmentType)) {
    filter.employmentType = employmentType;
  }
  if (location) {
    filter.location = { $regex: String(location).trim(), $options: 'i' };
  }
  if (search) {
    const regex = { $regex: String(search).trim(), $options: 'i' };
    filter.$or = [{ title: regex }, { location: regex }, { description: regex }];
  }

  return filter;
}

function parseImagesFromBody(bodyImages, uploadedFiles) {
  const images = [];

  if (bodyImages) {
    let parsed = bodyImages;
    if (typeof bodyImages === 'string') {
      try {
        parsed = JSON.parse(bodyImages);
      } catch {
        parsed = [bodyImages];
      }
    }
    if (Array.isArray(parsed)) {
      for (const item of parsed) {
        if (typeof item === 'string' && item.trim()) {
          images.push({ url: item.trim(), filename: '', alt: '' });
        } else if (item && typeof item.url === 'string' && item.url.trim()) {
          images.push({
            url: item.url.trim(),
            filename: item.filename || '',
            alt: item.alt || '',
          });
        }
      }
    }
  }

  if (Array.isArray(uploadedFiles)) {
    for (const file of uploadedFiles) {
      images.push({
        url: `/uploads/jobs/${file.filename}`,
        filename: file.filename,
        alt: file.originalname,
      });
    }
  }

  return images;
}

/* ============================================================================
 * PUBLIC ROUTES (Careers Page)
 * ========================================================================== */

/**
 * GET /api/jobs/options
 * Returns dropdown options for workMode and employmentType.
 */
router.get('/options', (_req, res) => {
  res.json({
    workModes: WORK_MODES,
    employmentTypes: EMPLOYMENT_TYPES,
  });
});

/**
 * GET /api/jobs
 * Public list of active, non-expired jobs.
 */
router.get('/', async (req, res, next) => {
  try {
    await archiveExpiredJobs();

    const filter = {
      ...buildFilterQuery(req.query),
      status: 'active',
      expiresAt: { $gt: new Date() },
    };

    const jobs = await Job.find(filter)
      .select('-createdBy')
      .sort({ createdAt: -1 })
      .lean();

    res.json({ count: jobs.length, jobs });
  } catch (err) {
    next(err);
  }
});

/* ============================================================================
 * HR PORTAL ROUTES (Protected by JWT)
 * ========================================================================== */

/**
 * GET /api/jobs/hr/all
 * HR view of all jobs (filterable by status=active|archived).
 */
router.get('/hr/all', requireHrAuth, async (req, res, next) => {
  try {
    await archiveExpiredJobs();

    const filter = buildFilterQuery(req.query);
    if (req.query.status === 'active' || req.query.status === 'archived') {
      filter.status = req.query.status;
    }

    const jobs = await Job.find(filter)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .lean();

    res.json({ count: jobs.length, jobs });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/jobs/hr/archived
 * HR-only view of archived jobs.
 */
router.get('/hr/archived', requireHrAuth, async (req, res, next) => {
  try {
    await archiveExpiredJobs();

    const filter = {
      ...buildFilterQuery(req.query),
      status: 'archived',
    };

    const jobs = await Job.find(filter)
      .populate('createdBy', 'name email')
      .sort({ archivedAt: -1, updatedAt: -1 })
      .lean();

    res.json({ count: jobs.length, jobs });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/jobs/hr/:id
 * HR view of a single job (active or archived).
 */
router.get('/hr/:id', requireHrAuth, async (req, res, next) => {
  try {
    await archiveExpiredJobs();

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid job ID.' });
    }

    const job = await Job.findById(req.params.id)
      .populate('createdBy', 'name email')
      .lean();

    if (!job) {
      return res.status(404).json({ message: 'Job not found.' });
    }

    res.json({ job });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/jobs
 * HR creates a new job opening.
 */
router.post('/', requireHrAuth, uploadJobImages.array('images', 5), async (req, res, next) => {
  try {
    const {
      title,
      description,
      location,
      workMode,
      employmentType,
      googleFormUrl,
      expiresAt,
      durationDays,
      imageUrls,
    } = req.body || {};

    const cleanDescription = sanitizeRichText(description);
    if (!cleanDescription.trim()) {
      return res.status(400).json({ message: 'Job description is required.' });
    }

    const computedExpiresAt = computeExpiresAt(expiresAt, durationDays);
    const images = parseImagesFromBody(imageUrls, req.files);

    const job = await Job.create({
      title,
      description: cleanDescription,
      location,
      workMode,
      employmentType,
      googleFormUrl,
      images,
      expiresAt: computedExpiresAt,
      status: computedExpiresAt <= new Date() ? 'archived' : 'active',
      archivedAt: computedExpiresAt <= new Date() ? new Date() : null,
      createdBy: req.hrUser._id,
    });

    res.status(201).json({ job });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/jobs/:id
 * HR updates an existing job opening.
 */
router.put('/:id', requireHrAuth, uploadJobImages.array('images', 5), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid job ID.' });
    }

    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found.' });
    }

    const {
      title,
      description,
      location,
      workMode,
      employmentType,
      googleFormUrl,
      expiresAt,
      durationDays,
      imageUrls,
      replaceImages,
    } = req.body || {};

    if (title !== undefined) job.title = title;
    if (description !== undefined) {
      const cleanDescription = sanitizeRichText(description);
      if (!cleanDescription.trim()) {
        return res.status(400).json({ message: 'Job description cannot be empty.' });
      }
      job.description = cleanDescription;
    }
    if (location !== undefined) job.location = location;
    if (workMode !== undefined) job.workMode = workMode;
    if (employmentType !== undefined) job.employmentType = employmentType;
    if (googleFormUrl !== undefined) job.googleFormUrl = googleFormUrl;

    if (expiresAt !== undefined || durationDays !== undefined) {
      job.expiresAt = computeExpiresAt(expiresAt, durationDays);
      if (job.expiresAt > new Date() && job.status === 'archived') {
        job.status = 'active';
        job.archivedAt = null;
      }
    }

    const incomingImages = parseImagesFromBody(imageUrls, req.files);
    if (replaceImages === true || replaceImages === 'true') {
      job.images = incomingImages;
    } else if (incomingImages.length > 0) {
      job.images.push(...incomingImages);
    }

    await job.save();
    res.json({ job });
  } catch (err) {
    next(err);
  }
});

/**
 * PATCH /api/jobs/:id/archive
 * HR manually archives a job.
 */
router.patch('/:id/archive', requireHrAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid job ID.' });
    }

    const job = await Job.findByIdAndUpdate(
      req.params.id,
      { $set: { status: 'archived', archivedAt: new Date() } },
      { new: true }
    );

    if (!job) {
      return res.status(404).json({ message: 'Job not found.' });
    }

    res.json({ job });
  } catch (err) {
    next(err);
  }
});

/**
 * PATCH /api/jobs/:id/restore
 * HR restores an archived job back to active with a fresh expiration date if needed.
 */
router.patch('/:id/restore', requireHrAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid job ID.' });
    }

    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found.' });
    }

    const { expiresAt, durationDays } = req.body || {};
    if (expiresAt !== undefined || durationDays !== undefined || job.expiresAt <= new Date()) {
      job.expiresAt = computeExpiresAt(expiresAt, durationDays);
    }

    job.status = 'active';
    job.archivedAt = null;
    await job.save();

    res.json({ job });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/jobs/:id
 * HR permanently deletes a job.
 */
router.delete('/:id', requireHrAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid job ID.' });
    }

    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found.' });
    }

    res.json({ message: 'Job deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

/* ============================================================================
 * PUBLIC SINGLE JOB ROUTE (must come after /options and /hr/* routes)
 * ========================================================================== */

/**
 * GET /api/jobs/:id
 * Public view of a single active job.
 */
router.get('/:id', async (req, res, next) => {
  try {
    await archiveExpiredJobs();

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid job ID.' });
    }

    const job = await Job.findOne({
      _id: req.params.id,
      status: 'active',
      expiresAt: { $gt: new Date() },
    })
      .select('-createdBy')
      .lean();

    if (!job) {
      return res.status(404).json({ message: 'Job not found or no longer active.' });
    }

    res.json({ job });
  } catch (err) {
    next(err);
  }
});

export default router;
