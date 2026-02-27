/**
 * Parser util. Throws Error #4: SyntaxError in utils/parse.
 */
function parseJSON(input) {
  if (input == null || typeof input !== 'string') {
    return null;
  }
  try {
    return JSON.parse(input.trim());
  } catch (e) {
    return null;
  }
}
module.exports = { parseJSON };
