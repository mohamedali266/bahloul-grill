import { test } from 'node:test';
import assert from 'node:assert/strict';
import { eveningContact, getContactShift } from '../src/contactShifts.ts';

test('contact shifts switch at 10:00, 16:00 and midnight in Berlin winter time', () => {
  for (const [date, expected] of [
    ['2026-12-04T08:59:59Z', 'closed'],
    ['2026-12-04T09:00:00Z', 'morning'],
    ['2026-12-04T14:59:59Z', 'morning'],
    ['2026-12-04T15:00:00Z', 'evening'],
    ['2026-12-04T22:59:59Z', 'evening'],
    ['2026-12-04T23:00:00Z', 'closed'],
  ]) assert.equal(getContactShift(new Date(date)), expected, date);
});

test('contact shifts follow Berlin daylight-saving time and daily weekend schedules', () => {
  for (const [date, expected] of [
    ['2027-06-06T07:59:59Z', 'closed'],
    ['2027-06-06T08:00:00Z', 'morning'],
    ['2027-06-06T13:59:59Z', 'morning'],
    ['2027-06-06T14:00:00Z', 'evening'],
    ['2027-06-06T21:59:59Z', 'evening'],
    ['2027-06-06T22:00:00Z', 'closed'],
  ]) assert.equal(getContactShift(new Date(date)), expected, date);
  assert.equal(eveningContact.countryCode + eveningContact.phoneNumber.replace(/\s/g, ''), '+4917680031847');
});
