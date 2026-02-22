/**
 * Order API. Throws Error #2: TypeError in api/orders.
 */
function getOrder(id) {
  if (typeof id === 'number') {
    id = String(id);
  }
  if (typeof id !== 'string') {
    throw new TypeError('Order ID must be a string');
  }
  return { id, total: 0 };
}
module.exports = { getOrder };
