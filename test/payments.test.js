import { test } from 'node:test';
import assert from 'node:assert/strict';
import { authorize } from '../src/payments.js';

test('authorizes a normal amount', () => assert.deepEqual(authorize({ amount_cents: 10000 }), { authorized: true }));
test('refuses a negative amount', () => assert.equal(authorize({ amount_cents: -1 }).authorized, false));
test('refuses an amount over the limit', () => assert.equal(authorize({ amount_cents: 2_000_000 }).authorized, false));
