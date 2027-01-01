// Run: node lib/live.test.mjs
import assert from 'node:assert';
import { isLive } from './live.js';
const at = (s) => isLive('2027-01-15', Date.parse(`${s}+05:30`));
assert(!at('2027-01-15T09:59'));
assert(at('2027-01-15T10:00'));
assert(at('2027-02-01T00:00'));
console.log('post dates ok');
