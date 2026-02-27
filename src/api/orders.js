/**
 * Order API. Throws Error #2: TypeError in api/orders.
 */
function getOrder(id) {
  if (typeof id !== 'string') {
    if (id == null || (typeof id !== 'number' && typeof id !== 'bigint')) {
      throw new TypeError('Order ID must be a string');
    }
    id = String(id);
  }
  return { id, total: 0 };
}
module.exports = { getOrder };
