
// Custom tests for additional booking rules.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { slotAt, startServer } from './helpers/server.js';

let app;

before(async () => {
  app = await startServer('2026-12-17T10:00:00+05:30');
});

after(async () => {
  await app.close();
});

const hold = (slotId, phone = '9000012345', name = 'Arjun') =>
  app.post('/api/holds', { slotId, phone, name });

test('the health check answers successfully', async () => {
  const res = await app.get('/api/health');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { ok: true });
});

test('a 12-digit phone number starting with 91 is accepted', async () => {
  const res = await hold('VN-C1-2026-12-17-18', '919000012345');
  assert.equal(res.status, 201);
});

test('a hold exactly 60 minutes before the slot starts is accepted', async () => {
  app.setNow('2026-12-17T17:00:00+05:30');
  const res = await hold('VN-C1-2026-12-17-18');
  assert.equal(res.status, 201);
});

test('Vijay Nagar has a 23:00 slot on Friday', async () => {
  const res = await app.get('/api/slots?pitch=VN-C1&date=2026-12-18');
  assert.equal(res.status, 200);
  assert.ok(res.body.slots.some((slot) => slot.start === '23:00'));
});

test('Vijay Nagar does not have a 23:00 slot on Thursday', async () => {
  const res = await app.get('/api/slots?pitch=VN-C1&date=2026-12-17');
  assert.equal(res.status, 200);
  assert.equal(res.body.slots.some((slot) => slot.start === '23:00'), false);
});

test('Christmas Day adds the special-date surcharge to Rau football', async () => {
  const res = await app.get('/api/slots?pitch=RAU-F1&date=2026-12-25');
  assert.equal(res.status, 200);
  const slot = slotAt(res.body, '18:00');
  assert.equal(slot.pricePaise, 180000);
});
