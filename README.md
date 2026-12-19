# pass-hsh

Deterministic password hasher for the browser. Enter a master password and a context string (site, service, label); get the same derived password every time those two match.

Runs entirely client-side with HMAC-SHA256 via the Web Crypto API. Deployable on Vercel.

## Develop

```bash
npm install
npm run dev
```

## Deploy

Push to GitHub and import the repo in [Vercel](https://vercel.com), or:

```bash
npx vercel
```
