# SEO deployment contract

- Canonical origin: `https://ianyroute.ro`
- Preferred host: `ianyroute.ro` (non-www)
- Canonical paths: trailing slash
- Hosting: GitHub Pages

GitHub Pages enforces HTTPS after the custom domain is verified. Configure DNS so
`www.ianyroute.ro` redirects permanently to `https://ianyroute.ro`, and enable
"Enforce HTTPS" in repository Pages settings. GitHub Pages serves directory
routes with trailing slashes; canonical tags provide the definitive URL.

Before publishing address-bearing structured data, update
`src/config/business.ts` with the verified public address and set
`addressVerified` to `true`. The current email is retained from the existing
site but remains marked unverified.
