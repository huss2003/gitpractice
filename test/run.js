const assert = require('assert');
const { total, validate } = require('../src/orders');

assert.strictEqual(total({ items: [{ price: 10, qty: 2 }, { price: 5, qty: 1 }] }), 25, 'total of the order must be 25');
assert.throws(() => validate({ items: [] }), 'an empty order must be rejected');
console.log('tests passed');
