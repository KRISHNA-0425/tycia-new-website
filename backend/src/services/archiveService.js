import Job from '../models/Job.js';

/**
 * Move all active jobs whose expiresAt timestamp has passed into 'archived' status.
 */
export async function archiveExpiredJobs() {
  const now = new Date();
  const result = await Job.updateMany(
    { status: 'active', expiresAt: { $lte: now } },
    { $set: { status: 'archived', archivedAt: now } }
  );
  return result.modifiedCount || 0;
}
