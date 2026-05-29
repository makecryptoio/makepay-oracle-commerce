import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import test from 'node:test';
import { verifyMakePayWebhook } from '../src/makepay.js';
import { buildPaymentLinkPayload, handleGenericPaymentWebhook } from '../src/oracle.js';

const env = {
  MAKEPAY_KEY_ID: 'key_id',
  MAKEPAY_KEY_SECRET: 'key_secret',
  MAKEPAY_RETURN_URL: 'https://shop.example.com/return',
};

test('builds MakePay payload from Oracle Commerce order', () => {
  const payload = buildPaymentLinkPayload(env, {
    order: {
      id: 'order-1',
      profileId: 'profile-1',
      priceInfo: { total: 42.5, currencyCode: 'USD' },
    },
  });
  assert.equal(payload.amount, '42.5');
  assert.equal(payload.currency, 'USD');
  assert.equal(payload.metadata.source, 'oracle-commerce');
});

test('returns Generic Payment webhook response with hosted URL', async () => {
  const response = await handleGenericPaymentWebhook(env, {
    order: { id: 'order-1', priceInfo: { total: 10, currencyCode: 'EUR' } },
  }, async (url, options) => {
    assert.match(url, /payment-links/);
    assert.equal(options.headers['X-MakeCrypto-Key-Id'], 'key_id');
    return {
      ok: true,
      status: 200,
      text: async () => '{"paymentLink":{"uid":"plink_123","url":"https://pay.example/plink_123"}}',
    };
  });
  assert.equal(response.success, true);
  assert.equal(response.transactionId, 'plink_123');
  assert.equal(response.hostedPaymentUrl, 'https://pay.example/plink_123');
});

test('verifies MakePay webhook signatures', () => {
  const rawBody = '{"type":"payment.succeeded"}';
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = createHmac('sha256', 'webhook_secret').update(`${timestamp}.${rawBody}`).digest('hex');
  assert.equal(verifyMakePayWebhook(rawBody, `t=${timestamp},v1=${signature}`, 'webhook_secret', timestamp), true);
  assert.equal(verifyMakePayWebhook(rawBody, `t=${timestamp},v1=${signature}`, 'wrong_secret', timestamp), false);
});

