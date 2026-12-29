import mongoose from 'mongoose';

export const WORK_MODES = ['Hybrid', 'Remote', 'In Office'];
export const EMPLOYMENT_TYPES = [
  'Internship',
  'Part-time',
  'Full-time',
  'Contract',
  'Consultant',
];
export const JOB_STATUSES = ['active', 'archived'];

const jobImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    filename: { type: String, default: '' },
    alt: { type: String, default: '', trim: true },
  },
  { _id: true }
);

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
      maxlength: 150,
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      maxlength: 150,
    },
    workMode: {
      type: String,
      enum: {
        values: WORK_MODES,
        message: `Work mode must be one of: ${WORK_MODES.join(', ')}`,
      },
      required: [true, 'Work mode is required'],
    },
    employmentType: {
      type: String,
      enum: {
        values: EMPLOYMENT_TYPES,
        message: `Employment type must be one of: ${EMPLOYMENT_TYPES.join(', ')}`,
      },
      required: [true, 'Employment type is required'],
    },
    googleFormUrl: {
      type: String,
      required: [true, 'Google Form application link is required'],
      trim: true,
      validate: {
        validator: (value) => {
          try {
            const parsed = new URL(value);
            return parsed.protocol === 'http:' || parsed.protocol === 'https:';
          } catch {
            return false;
          }
        },
        message: 'Google Form URL must be a valid http or https URL',
      },
    },
    images: {
      type: [jobImageSchema],
      default: [],
    },
    status: {
      type: String,
      enum: JOB_STATUSES,
      default: 'active',
    },
    expiresAt: {
      type: Date,
      required: [true, 'Expiration date is required'],
    },
    archivedAt: {
      type: Date,
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'HrUser',
      required: true,
    },
  },
  { timestamps: true }
);

jobSchema.index({ status: 1, expiresAt: 1 });
jobSchema.index({ workMode: 1, employmentType: 1, status: 1 });

const Job = mongoose.model('Job', jobSchema);
export default Job;
