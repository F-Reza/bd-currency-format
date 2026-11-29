'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { formatBDT, parseBDT } = require('..');

test('formats whole taka in English or Bangla digits with lakh and crore grouping', () => {
  assert.equal(formatBDT(0), '৳0');
  assert.equal(formatBDT(999), '৳999');
  assert.equal(formatBDT(1000), '৳1,000');
  assert.equal(formatBDT(125000), '৳1,25,000');
  assert.equal(formatBDT(12345678), '৳1,23,45,678');
  assert.equal(formatBDT(125000, { digits: 'bangla' }), '৳১,২৫,০০০');
});

test('formats paisa and negative amounts', () => {
  assert.equal(formatBDT(1250.5), '৳1,250.50');
  assert.equal(formatBDT('৳১,২৫০.৫০', { digits: 'bangla' }), '৳১,২৫০.৫০');
  assert.equal(formatBDT('-৳ ১,২৫০.০৫'), '-৳1,250.05');
  assert.equal(formatBDT('0.04'), '৳0.04');
  assert.equal(formatBDT('00012.00'), '৳12');
  assert.equal(formatBDT('-0.00'), '৳0');
});

test('parses Bangla digits, symbols, and both supported comma grouping styles', () => {
  assert.equal(parseBDT('৳১,২৫০.৫০'), 1250.5);
  assert.equal(parseBDT(' ৳ ১,২৫,০০০.৫০ '), 125000.5);
  assert.equal(parseBDT('125,000.50'), 125000.5);
  assert.equal(parseBDT('-৳১,২৫০.০৫'), -1250.05);
  assert.equal(parseBDT('00012'), 12);
  assert.equal(parseBDT(0), 0);
});

test('rejects invalid input rather than silently correcting ambiguous amounts', () => {
  const invalid = [
    null, undefined, {}, true, NaN, Infinity, '', '৳', '1,2,345', '12,50',
    '1,0000', '123,45,678', '৳৳12', '1 250', '1.250,50', '12.345', '1e3',
    '12 BDT', '১২.০৫.০১',
  ];

  for (const input of invalid) {
    assert.equal(parseBDT(input), null);
    assert.equal(formatBDT(input), null);
  }
});

test('formats large decimal strings without rounding and rejects lossy numeric parsing', () => {
  assert.equal(formatBDT('9007199254740993.55'), '৳9,00,71,99,25,47,40,993.55');
  assert.equal(parseBDT('9007199254740993.55'), null);
});
