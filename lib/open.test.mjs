// Run: node lib/open.test.mjs
import assert from 'node:assert';
import { isOpen } from './open.js';
const at = (s) => isOpen(new Date(`${s}+05:30`));
assert(at('2027-01-01T10:00')); // Friday, opening minute
assert(!at('2027-01-01T09:59'));
assert(at('2027-01-01T18:59'));
assert(!at('2027-01-01T19:00'));
assert(!at('2027-01-02T12:00')); // Saturday
assert(at('2027-01-03T12:00')); // Sunday
console.log('opening hours ok');
