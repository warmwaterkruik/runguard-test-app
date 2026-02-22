/**
 * Parser util. Throws Error #4: SyntaxError in utils/parse.
 */
function parseJSON(input) {
  return JSON.parse(input);
}
module.exports = { parseJSON };
