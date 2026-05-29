import { createMakePayPaymentLink } from './makepay.js';

export function buildPaymentLinkPayload(env, oraclePayload) {
  const order = oraclePayload.order || oraclePayload;
  const priceInfo = order.priceInfo || oraclePayload.priceInfo || {};
  const total = priceInfo.total || priceInfo.amount || oraclePayload.amount || 0;
  const currency = priceInfo.currencyCode || oraclePayload.currencyCode || 'USD';

  return {
    title: `Oracle Commerce order ${order.id || order.orderId || ''}`.trim(),
    amount: String(total),
    currency,
    returnUrl: env.MAKEPAY_RETURN_URL,
    successUrl: env.MAKEPAY_RETURN_URL,
    failureUrl: env.MAKEPAY_RETURN_URL,
    metadata: {
      source: 'oracle-commerce',
      orderId: order.id || order.orderId,
      profileId: order.profileId,
    },
  };
}

export async function handleGenericPaymentWebhook(env, oraclePayload, fetchImpl = fetch) {
  // Generic Payment webhook response for hosted external payment systems.
  const paymentLink = await createMakePayPaymentLink(env, buildPaymentLinkPayload(env, oraclePayload), fetchImpl);
  return {
    success: true,
    transactionId: paymentLink.uid,
    paymentId: paymentLink.uid,
    hostedPaymentUrl: paymentLink.url,
    responseCode: 'MAKEPAY_LINK_CREATED',
    responseDescription: 'MakePay hosted payment link created.',
  };
}

