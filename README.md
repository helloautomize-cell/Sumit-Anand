# drsumitanandortho.com

Website for Dr. Sumit Anand, joint replacement and sports injury surgeon at Miracle Apollo Spectra, Gurugram (Sector 82).
Built by Automize Media Labs.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

Node 20 or newer is required. The project was built on Node 22.

## Environment

Copy `.env.example` to `.env.local` for local configuration. Never commit real `.env` files.

## Images

Supplied photography lives in `public/images`. Optional placeholder replacements can be added under `public/images/ph/`; `npm run dev` and `npm run build` regenerate the image manifest automatically.
