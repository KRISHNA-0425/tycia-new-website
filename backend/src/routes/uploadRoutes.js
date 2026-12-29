import express from 'express';
import { requireHrAuth } from '../middleware/auth.js';
import { uploadJobImages } from '../middleware/upload.js';

const router = express.Router();

/**
 * POST /api/uploads/images
 * HR-only endpoint to upload images (for job cards or inline rich-text editor).
 */
router.post('/images', requireHrAuth, uploadJobImages.array('images', 5), (req, res) => {
  const files = req.files || [];
  if (files.length === 0) {
    return res.status(400).json({ message: 'No image files uploaded.' });
  }

  const uploaded = files.map((file) => ({
    url: `/uploads/jobs/${file.filename}`,
    filename: file.filename,
    alt: file.originalname,
  }));

  return res.status(201).json({ images: uploaded });
});

export default router;
