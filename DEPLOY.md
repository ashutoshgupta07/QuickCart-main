# QuickCart on Vercel

This project uses the Next.js preset. The root directory is the folder containing package.json. Use Node.js 24.x, npm ci, npm run build and the default Next.js output settings.

## Before publishing

1. Revoke the exposed Clerk secret, MongoDB database user password and Inngest signing and event keys. Review provider access logs. Removing a file does not revoke credentials or erase Git history.
2. Set fresh values in Vercel under Project Settings → Environment Variables. Use separate development credentials for previews. Never put database passwords or secret keys in NEXT_PUBLIC variables.
3. NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY must be present at build time. Set CLERK_SECRET_KEY from the same Clerk instance for authentication. Configure the deployed domain in Clerk.
4. Set MONGODB_URI to the MongoDB connection URI. The app selects the quickcart database. Configure database network access for the deployment.
5. Set INNGEST_SIGNING_KEY and INNGEST_EVENT_KEY. Sync /api/inngest in Inngest and configure delivery of clerk/user.created, clerk/user.updated and clerk/user.deleted events. NEXT_PUBLIC_CURRENCY defaults to ₹.

## Test locally

Copy .env.example to .env.local and fill in fresh development values. Remove any stale .env file. Keep local secrets out of Git.

```sh
npm ci
npm run build
npm start
```

Check the home page, cart and sign-in. Verify user synchronization with a test account through Inngest. An unsigned production request to /api/inngest should be rejected. After changing Vercel environment variables, redeploy to pick up the new values.

The storefront uses demo products and client-side cart data.
