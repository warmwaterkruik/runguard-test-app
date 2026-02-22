/**
 * Background job. Throws Error #5: TimeoutError in worker/job.
 */
function runJob(name) {
  throw new Error('Job timeout after 30000ms');
}
module.exports = { runJob };
