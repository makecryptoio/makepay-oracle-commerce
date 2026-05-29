# Setup

## 1. Generate Extension ID

In Oracle Commerce administration, generate an extension ID and place it in
`extension/ext.json`.

## 2. Deploy Webhook Service

```bash
npm start
```

## 3. Configure Generic Payment Webhook

Set the Generic Payment webhook URL:

```text
https://payments.example.com/oracle-commerce/payment
```

Use Basic Authorization or your gateway's equivalent protection.

## 4. Configure MakePay Webhook

```text
https://payments.example.com/makepay/webhooks
```

