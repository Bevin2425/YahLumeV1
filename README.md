# YahLume v1.0

Premium faith-inspired candle storefront built for Cloudflare Workers with Static Assets and Stripe Checkout.

## Included
- Responsive luxury storefront
- Eight configurable products
- Collection filters and product details
- Persistent cart and wishlist
- Fragrance finder
- Search
- Stripe-hosted checkout endpoint
- Shipping, returns, FAQ, privacy, and terms starter pages
- Cloudflare Workers deployment configuration

## Deploy from GitHub to Cloudflare

1. Replace the contents of the existing GitHub repository with the contents of this folder.
2. In Cloudflare, open **Workers & Pages → yahlume → Settings → Build**.
3. Use:
   - Build command: `npm install`
   - Deploy command: `npx wrangler deploy`
   - Root directory: `/`
4. Under **Settings → Variables and Secrets**, add:
   - Name: `STRIPE_SECRET_KEY`
   - Value: your Stripe secret key beginning with `sk_test_` while testing.
5. Enable the workers.dev URL temporarily or add `yahlume.com` under **Domains & Routes**.
6. Deploy again.

## Local preview
```bash
npm install
npm run dev
```

## Important launch work
- Replace sample products, prices, and product descriptions in both `public/products.json` and `worker.js`.
- Add final product photography.
- Review the starter legal policies with qualified counsel.
- Configure Stripe shipping rates, taxes, receipts, and webhook-based order fulfillment.
- Test Stripe in test mode before using a live key.
