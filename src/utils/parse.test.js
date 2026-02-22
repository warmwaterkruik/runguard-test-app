const { describe, it } = require('node:test');
const assert = require('node:assert');
const { parseJSON } = require('./parse');

describe('parseJSON', () => {
  it('should parse valid JSON', () => {
    assert.deepStrictEqual(parseJSON('{"a":1}'), { a: 1 });
  });

  it('should return null for invalid JSON', () => {
    const result = parseJSON('not valid json');
    assert.strictEqual(result, null);
  });

  it('should return null for undefined input', () => {
    const result = parseJSON(undefined);
    assert.strictEqual(result, null);
  });
});
