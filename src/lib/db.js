/**
 * DB layer. Throws Error #3: ConnectionError in lib/db.
 */
function connect() {
  throw new Error('Connection refused (ECONNREFUSED 127.0.0.1:5432)');
}
module.exports = { connect };
