# Go Active Physiotherapy — Website & Admin Portal

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · MongoDB Atlas/Mongoose · Framer Motion · Jane App booking.

## Quick start

```bash
cp .env.example .env.local   # fill in values
npm install
npm run dev                  # http://localhost:3000
```

The public site works with no database: it uses the content migrated from the old site (`src/lib/seed-data.ts`).
When `MONGODB_URI` is set, each empty collection is filled from that content the first time it's read, and from then on the admin portal controls everything.

## Admin setup

1. Set `AUTH_SECRET` (32+ random chars), `ADMIN_EMAIL` and `ADMIN_INITIAL_PASSWORD` (10+ chars).
2. Go to `/admin/login` and sign in with those details. The first admin account is created automatically. There is no public sign-up.
3. Modules: Dashboard, Enquiries (new/read/resolved), Settings (logo, hero, about, contact, hours, socials, booking link, insurers, SEO), Services, Conditions, Practitioners, Blogs, FAQs, Testimonials, Clinic Gallery, Page Content (About/Referrals/Privacy body).
4. Each save refreshes the affected cache tags right away, so changes show on the live site.

## Image uploads

- `LocalImageField` resizes and compresses images in the browser (WEBP, ≤2400px, ~3.5 MB) so uploads stay under Vercel's request limit. GIFs are uploaded unchanged.
- `POST /api/upload` (admin only): checks the folder against a whitelist, checks the MIME type and file signature, allows up to 8 MB, and stores the image in MongoDB (`StoredUpload`).
- `GET /api/uploads/[folder]/[filename]`: serves the image with immutable one-year caching. Images are kept across redeploys.
- When an image is replaced or deleted, it is removed from storage once no document or setting references it.

## Deploy (Vercel)

1. Import the repo into Vercel and add every variable from `.env.example`.
2. In Atlas, allow Vercel's IPs (or 0.0.0.0/0) under Network Access.
3. Set `NEXT_PUBLIC_SITE_URL` to the production domain; it is used for canonical URLs, the sitemap and structured data.
4. 301 redirects from the old WordPress URLs are set in `next.config.ts`.

## Security notes

- Sessions are HS256 JWTs in an HTTP-only, SameSite=Strict cookie that is Secure in production and lasts 8 hours.
- `proxy.ts` blocks admin pages and APIs, and every admin route handler checks the session again on the server, along with a same-origin check.
- Login is limited to 8 attempts per 15 minutes per IP, and enquiries to 5 per 10 minutes, plus a honeypot field and a minimum fill-time check. The limiter keeps counts in memory, one count per server instance. Use Redis/Upstash if you need a limit shared across instances.
- Blog and page HTML is cleaned when saved. The enquiry form deliberately avoids collecting health details.

## Content to confirm with the clinic before launch

- **Practitioners**: the old team page lists "Patel Zarna"; this site shows "Zarna Patel", so confirm the name order. Luis Soto's photo was left out because the old file (`Acupuncture.jpg`) looked generic. Clinicians named in reviews (Priyanka Narula, Ananya/Anaya, Jay, Ashish) are not on the team page.
- **Chiropractic and massage**: the service pages mention chiropractors and an RMT, but none are listed on the team page.
- **Psychotherapy**: not added. It was requested at onboarding but no credentials are confirmed. Social Worker Counselling is included.
- **Blog posts**: only the titles and excerpts were migrated. Paste the full articles in Admin → Blogs.
- **FAQs**: "What to bring" and "Session length" are saved as drafts until the clinic answers them.
- **Testimonials**: these are short, word-for-word excerpts of public Google reviews. Add more in the admin; never paraphrase a review.
- **Privacy policy**: the default text is a starting point and needs the clinic's review.
- **Imagery**: the clinic's own photos are used where they exist. Service and condition images are Unsplash photos, and any image that fails to load falls back to a branded placeholder.
- **WhatsApp**: hidden until a number is added in Settings.
