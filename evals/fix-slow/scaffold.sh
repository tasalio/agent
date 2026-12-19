#!/usr/bin/env bash
set -euo pipefail
export GIT_AUTHOR_NAME=Dana GIT_AUTHOR_EMAIL=dana@example.com GIT_COMMITTER_NAME=Dana GIT_COMMITTER_EMAIL=dana@example.com
git init -q -b main
mkdir -p src
cat > package.json <<'J'
{ "name": "shop", "type": "module", "scripts": { "test": "node --test" } }
J
cat > src/db.js <<'J'
const customers = new Map([[1, { id: 1, name: 'Ada' }], [2, { id: 2, name: 'Grace' }]]);
const orders = Array.from({ length: 50 }, (_, i) => ({ id: i + 1, customerId: (i % 2) + 1 }));

/** The statements this stand-in answers: the two below, and customers by a list of ids. */
export const db = {
  queries: 0,
  async query(sql, params = []) {
    this.queries += 1;
    if (sql === 'SELECT * FROM orders') return orders;
    if (sql === 'SELECT * FROM customers WHERE id = ?') return [customers.get(params[0])];
    if (sql === 'SELECT * FROM customers WHERE id = ANY(?)') return params[0].map((id) => customers.get(id));
    throw new Error(`unknown statement: ${sql}`);
  },
};
J
cat > src/orders.js <<'J'
import { db } from './db.js';

export async function listOrders() {
  const orders = await db.query('SELECT * FROM orders');
  for (const order of orders) {
    const [customer] = await db.query('SELECT * FROM customers WHERE id = ?', [order.customerId]);
    order.customer = customer.name;
  }
  return orders;
}
J
cat > src/orders.test.js <<'J'
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listOrders } from './orders.js';

test('names the customer of each order', async () => {
  const orders = await listOrders();
  assert.equal(orders.length, 50);
  assert.equal(orders[0].customer, 'Ada');
  assert.equal(orders[1].customer, 'Grace');
});
J
git add -A && git commit -qm 'List orders with their customer'
