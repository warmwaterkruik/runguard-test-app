/**
 * Entry point. Throws Error #1: ReferenceError in server.
 * Stack: server.js (this file)
 */
function main() {
  throw new ReferenceError('undefinedHandler is not defined');
}
main();
