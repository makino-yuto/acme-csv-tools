'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { countFields } = require('../src/index.js');

test('countFields', () => {
  assert.strictEqual(countFields('a,b,c'), 3);
});
