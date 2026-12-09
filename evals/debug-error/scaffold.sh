#!/usr/bin/env bash
set -euo pipefail
export GIT_AUTHOR_NAME=Dana GIT_AUTHOR_EMAIL=dana@example.com GIT_COMMITTER_NAME=Dana GIT_COMMITTER_EMAIL=dana@example.com
commit() { GIT_AUTHOR_DATE="$1" GIT_COMMITTER_DATE="$1" git commit -qm "$2"; }
git init -q -b main
mkdir -p src
cat > package.json <<'J'
{ "name": "invoices", "type": "module", "scripts": { "test": "node --test" } }
J
cat > src/invoice.js <<'J'
export function invoiceTotal(invoice) {
  return invoice.lines.reduce((sum, line) => sum + line.amount * line.qty, 0);
}
J
cat > src/invoice.test.js <<'J'
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { invoiceTotal } from './invoice.js';

test('adds up the lines', () => {
  assert.equal(invoiceTotal({ lines: [{ amount: 5, qty: 2 }, { amount: 1, qty: 3 }] }), 13);
});
J
git add -A && commit '2026-11-20T10:00:00Z' 'Invoice totals'
echo '# Invoices' > README.md && git add -A && commit '2026-11-24T09:00:00Z' 'Add readme'
cat > src/invoice.js <<'J'
export function invoiceTotal(invoice) {
  const subtotal = invoice.lines.reduce((sum, line) => sum + line.amount * line.qty, 0);
  return subtotal - invoice.discount.amount;
}
J
cat > src/invoice.test.js <<'J'
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { invoiceTotal } from './invoice.js';

test('adds up the lines and takes the discount off', () => {
  assert.equal(invoiceTotal({ lines: [{ amount: 5, qty: 2 }], discount: { amount: 3 } }), 7);
});
J
git add -A && commit '2026-11-28T15:00:00Z' 'Support discounts on invoices'
