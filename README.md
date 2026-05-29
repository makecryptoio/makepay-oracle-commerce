# MakePay Oracle Commerce Connector

Oracle CX Commerce Generic Payment webhook service for MakePay hosted checkout.

## Features

- Oracle extension metadata starter (`extension/ext.json`).
- Generic Payment webhook endpoint: `POST /oracle-commerce/payment`.
- Creates MakePay hosted payment links from Oracle order/payment payloads.
- MakePay webhook verification endpoint for reconciliation.
- Designed for Oracle Commerce stores that delegate payment handling to an
  external hosted payment system.

## Environment

```bash
MAKEPAY_KEY_ID=...
MAKEPAY_KEY_SECRET=...
MAKEPAY_WEBHOOK_SECRET=...
MAKEPAY_RETURN_URL=https://shop.example.com/checkout/payment-return
MAKEPAY_BASE_URL=https://www.makecrypto.io
```

## Oracle Direction

Oracle CX Commerce custom payment integrations use extensions and payment
webhooks. The Generic Payment webhook is the best fit for hosted external
payment systems.

- [Understand payment integrations](https://docs.oracle.com/en/cloud/saas/cx-commerce/21b/dosfa/understand-payment-integrations.html)
- [Install extension and configure gateway](https://docs.oracle.com/cd/E80490_01/Cloud.16-6/ExtendingCC/html/s1503installtheextensionandconfiguret01.html)
- [Use webhooks](https://docs.oracle.com/en/cloud/saas/cx-commerce/21a/ccdev/use-webhooks1.html)

## Development

```bash
npm test
npm run validate
```

