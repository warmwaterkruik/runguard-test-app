const { describe, it } = require('node:test');
const assert = require('node:assert');
const { getOrder } = require('./orders');

describe('getOrder', () => {
  it('should return order for string id', () => {
    const order = getOrder('abc');
    assert.strictEqual(order.id, 'abc');
    assert.strictEqual(order.total, 0);
  });

  it('should handle numeric ids gracefully', () => {
    const order = getOrder(123);
    assert.strictEqual(order.id, '123');
  });
});
