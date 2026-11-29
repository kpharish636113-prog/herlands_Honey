# herlands_Honey

Premium honey e-commerce frontend built with Next.js, React, TypeScript and Tailwind CSS.

## Local development

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:3000`.

## Database

Configure `DATABASE_URL`, then:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

## Razorpay

Set `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`. The server endpoint `POST /api/payments/razorpay` creates a Razorpay order. Verify payment signatures server-side before confirming an order.

## Production

```bash
npm run build
npm start
```

## Implementation status

- Complete: premium responsive storefront, shop filters, product detail routes, persistent cart and wishlist, checkout layout, brand/about/contact/journal pages, policy and account routes, sitemap, robots and Prisma schema.
- Requires credentials/setup: PostgreSQL migrations, authentication provider, live Razorpay verification, email delivery, image and video library assets.
- Demo content: product data, customer wording, origin information and brand statistics are editable placeholders and must be replaced with supplied, verified brand content before launch.

## Media attribution

- Hero honeycomb: Wikimedia Commons, “Fresh honeycomb dripping honey India”.
- Bee honeycomb: Wikimedia Commons, “Western honey bee on a honeycomb”.
- Reference-specific brand media must be supplied by the brand owner and licensed for reuse.
