'use strict';

const banglaDigits = '০১২৩৪৫৬৭৮৯';
const ungroupedAmount = /^[0-9]+$/;
const westernGrouping = /^[0-9]{1,3}(?:,[0-9]{3})+$/;
const lakhGrouping = /^[0-9]{1,2}(?:,[0-9]{2})+,[0-9]{3}$/;
const amountPattern = /^(-?)(?:৳\s*)?([0-9,]+)(?:\.([0-9]{1,2}))?$/;

function readAmount(input) {
  if (typeof input !== 'string' && typeof input !== 'number') {
    return null;
  }

  const text = String(input).trim().replace(/[০-৯]/g, (digit) =>
    String(banglaDigits.indexOf(digit)),
  );
  const match = amountPattern.exec(text);

  if (!match) {
    return null;
  }

  const [, sign, integer, fraction = ''] = match;

  if (!ungroupedAmount.test(integer) && !westernGrouping.test(integer) && !lakhGrouping.test(integer)) {
    return null;
  }

  const whole = integer.replace(/,/g, '').replace(/^0+(?=[0-9])/, '');
  const paisa = fraction.padEnd(2, '0');
  const negative = sign === '-' && (whole !== '0' || paisa !== '00');

  return { whole, paisa, negative };
}

function formatBDT(input, { digits = 'english' } = {}) {
  const amount = readAmount(input);

  if (amount === null) {
    return null;
  }

  const { whole, paisa, negative } = amount;
  const grouped = whole.replace(/\B(?=(?:[0-9]{2})*[0-9]{3}$)/g, ',');
  const fraction = paisa === '00' ? '' : '.' + paisa;
  const formatted = (negative ? '-' : '') + '৳' + grouped + fraction;

  if (digits === 'bangla') {
    return formatted.replace(/[0-9]/g, (digit) => banglaDigits[Number(digit)]);
  }

  return formatted;
}

function parseBDT(input) {
  const amount = readAmount(input);

  if (amount === null) {
    return null;
  }

  const { whole, paisa, negative } = amount;
  const decimal = (negative ? '-' : '') + whole + '.' + paisa;
  const value = Number(decimal);

  return value.toFixed(2) === decimal ? value : null;
}

exports.formatBDT = formatBDT;
exports.parseBDT = parseBDT;
