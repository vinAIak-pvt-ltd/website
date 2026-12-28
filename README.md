# vinaiak.com

The company's site: what Vinaiak AI does, who uses it, and a pricing page for the training portal's
credit packs. Next.js 16, React 19 and Tailwind 4, in Catppuccin Mocha (the `ctp-*` colours in
`src/app/globals.css`), built as a static export with no server functions.

| Page | What it shows |
| --- | --- |
| `/` | Solutions, why the assistant stands out (keeping up with a website that changes, and what it does with stale data, first; then files, accuracy, concision, speed, every department, scans, paying as you go), how it works, customers, and a contact form that writes an email to sales. |
| `/pricing` | The credit packs on sale, what credits pay for, and common questions. |

## Prices

`/pricing` reads the packs from the portal's API, `https://train.vinaiak.com/api/pricing`, which
reads the DynamoDB table `pricing`. It reads them twice:

- **At build time**, so the page's HTML already has the prices.
- **In the browser**, so a price changed since the last build shows. The backend lets only
  `https://vinaiak.com` and `https://www.vinaiak.com` read it from a browser. Elsewhere, such as
  `next dev` or a preview URL, that read fails quietly and the build's prices stay.

`NEXT_PUBLIC_PRICING_API` points both reads at another backend's `/api/pricing`.

## Develop

```sh
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # writes the site to out/
```

`out/` is plain files: host it on Vercel, GitHub Pages, or any static host. `/pricing` is
`out/pricing.html`, which those hosts serve without the extension.
