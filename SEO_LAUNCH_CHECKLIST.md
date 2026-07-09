# SEO launch checklist

## Before deploy

- Verify the address, email, hours, phone, and Google Business Profile URL.
- Add the verified address to `src/config/business.ts`; only then enable address schema.
- Set `PUBLIC_GA_ID` and `PUBLIC_GOOGLE_SITE_VERIFICATION` in the production build environment.
- In GitHub Pages, confirm `ianyroute.ro` and enable **Enforce HTTPS**.
- Configure the `www` hostname to redirect permanently to `https://ianyroute.ro`.

## Search and measurement

- Add the `ianyroute.ro` domain property in Google Search Console.
- Submit `https://ianyroute.ro/sitemap.xml`.
- Inspect `/`, `/servicii/itp/`, `/servicii/mecanica/`, and `/servicii/electronica/`.
- In GA4 DebugView/Realtime, verify `phone_click`, `email_click`, and `maps_click`.
- Mark phone and Maps clicks as key events if they represent qualified leads.
- Add UTM parameters to the Google Business Profile website link.
- Confirm GBP name, address, phone, hours, categories, services, and website match the site.

## Baseline and monitoring

- On launch day record indexed pages, branded/non-branded clicks, impressions, CTR, calls, and Core Web Vitals.
- Check indexing, enhancements, 404s, and Core Web Vitals weekly for four weeks.
- Continue monthly checks after the first month.
