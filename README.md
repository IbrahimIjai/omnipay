# OmniPay Hackathon Project

## Proejct Structure

- **web-base**: The Payment Platform (Dashboard & API).
- **sdk**: The JS/React SDK for merchants.
- **demo-vendor**: A sample e-commerce store using the SDK.

## How to Run

### 1. Start the Platform (Web Base)

Queries database and handles payments.

```bash
cd web-base
pnpm dev
# Runs on http://localhost:3000
```

### 2. Build the SDK

If you make changes to the SDK source:

```bash
cd sdk
npm run build
```

### 3. Start the Merchant Store (Demo Vendor)

Simulates a customer buying items.

```bash
cd demo-vendor
# First time setup:
pnpm add ../sdk
pnpm dev
# Runs on http://localhost:3001
```

## Testing Flow

1. Open `http://localhost:3000/register` -> Connect Wallet -> Create Merchant.
2. Go to `http://localhost:3000/dashboard` -> Copy your **API Key**.
3. Open `demo-vendor/app/page.tsx` and paste your API Key into `useState("...")`.
4. Go to `http://localhost:3001` -> Click "Buy with OmniPay".
5. Scan the QR Code with your mobile wallet!
