/**
 * Parser util. Throws Error #4: SyntaxError in utils/parse.
 */
function parseJSON(input) {
  if (typeof input !== 'string') {
    return null;
  }
  const trimmed = input.trim();
  if (trimmed.length === 0) {
    return null;
  }
  try {
    return JSON.parse(trimmed);
  } catch (err) {
    return null;
  }
}
module.exports = { parseJSON };
