# RedoApix — Digital Presence Platform for Indian Businesses

A production-ready Next.js website: a business directory where every listed business gets its
own premium mini-website, a QR-code lead capture flow, and a lead-generation-ready architecture.

This guide assumes **zero prior web development experience**. Follow it top to bottom and your
site will be live on your own domain in about 30 minutes.

---

## 1. What's inside this project

```
redoapix/
├── app/                      # Every page of the website (Next.js "App Router")
│   ├── page.tsx               → Homepage
│   ├── layout.tsx             → Wraps every page (navbar, footer, SEO defaults)
│   ├── globals.css            → Global styles (colors, fonts, spacing)
│   ├── robots.ts              → Auto-generates /robots.txt
│   ├── sitemap.ts             → Auto-generates /sitemap.xml (includes every business)
│   ├── icon.png               → Favicon / browser tab icon (placeholder)
│   ├── directory/page.tsx     → Searchable business directory
│   ├── business/[slug]/page.tsx → Every business's own page (dynamic route)
│   ├── about/page.tsx         → About RedoApix
│   ├── book-a-meeting/page.tsx→ Meeting request form (Calendly-ready)
│   ├── contact/page.tsx       → Contact page
│   ├── privacy-policy/page.tsx
│   └── terms/page.tsx
├── components/                # Reusable building blocks (navbar, cards, forms, etc.)
├── lib/
│   ├── data.ts                 → ALL dummy business data lives here — edit this to add
│   │                              real businesses (see Section 10 below)
│   ├── types.ts                → TypeScript shape of a "Business", "Lead", etc.
│   └── utils.ts
├── public/                    # Static files served as-is (images, og-image.png)
├── package.json                → Dependency list + npm scripts
├── tailwind.config.ts           → Design system (colors, fonts, spacing, shadows)
├── next.config.mjs
└── tsconfig.json
```

**Design system:** warm cream/clay/forest color palette, a serif display font for headings and a
clean sans-serif for body text, soft shadows, rounded corners, and Framer Motion animations —
defined centrally in `tailwind.config.ts` and `app/globals.css` so the whole site stays consistent.

**Tech stack:** Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion ·
Lucide Icons. No external UI library is required — every component is hand-built and lightweight.

---

## 2. Software you need to install (one-time, ~10 minutes)

1. **Node.js** (which includes npm) — [https://nodejs.org](https://nodejs.org) — download the
   **LTS** version and install it like any normal program (click Next, Next, Finish).
   - To check it worked, open a terminal (Command Prompt / Terminal / PowerShell) and type:
     ```
     node -v
     npm -v
     ```
     You should see version numbers, not an error.
2. **A code editor** — [VS Code](https://code.visualstudio.com) (free) is recommended.
3. **A GitHub account** — [https://github.com/join](https://github.com/join) (free).
4. **A Vercel account** — [https://vercel.com/signup](https://vercel.com/signup) — sign up with
   your GitHub account (one click, free).

That's it. No paid software needed.

---

## 3. Where to paste the generated files

1. Create a folder anywhere on your computer, e.g. `Documents/redoapix`.
2. Copy **every file and folder** from this project into that folder, keeping the exact same
   folder structure shown in Section 1 (`app/`, `components/`, `lib/`, `public/`, `package.json`,
   etc. all sitting directly inside `redoapix/`).
3. Open that folder in VS Code: `File → Open Folder…`

---

## 4. Install dependencies

1. In VS Code, open a terminal: `Terminal → New Terminal`.
2. Make sure you're inside the project folder, then run:
   ```
   npm install
   ```
3. Wait for it to finish (1-3 minutes). You'll see a new `node_modules` folder appear — that's
   normal and expected; it holds all the libraries the site depends on.

---

## 5. Run the site on your computer (local preview)

```
npm run dev
```

Then open **http://localhost:3000** in your browser. You should see the RedoApix homepage.
Leave this terminal running while you make edits — the site will refresh automatically.

To stop it, click into the terminal and press `Ctrl + C`.

---

## 6. Deploy to Vercel (get a live URL in ~5 minutes)

1. **Push the project to GitHub:**
   - Go to [github.com/new](https://github.com/new), name the repository `redoapix`, keep it
     **Public** or **Private** (either works), click **Create repository**.
   - Back in your VS Code terminal, run these commands one by one (replace the URL in the last
     line with the one GitHub shows you after creating the repo):
     ```
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/redoapix.git
     git push -u origin main
     ```
2. **Import into Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new), click **Import** next to your `redoapix`
     repository (log in with GitHub if prompted).
   - Vercel auto-detects it's a Next.js project — leave all settings as default.
   - Click **Deploy**. Wait ~1-2 minutes.
3. You'll get a live URL like `redoapix.vercel.app` — your site is now live on the internet.

---

## 7. Connect your custom domain

You said you've already purchased a domain — here's how to point it at your new site:

1. In your Vercel project, go to **Settings → Domains**.
2. Type your domain (e.g. `redoapix.com`) and click **Add**.
3. Vercel will show you either:
   - **A records / CNAME records** to add, or
   - Instructions to change your **nameservers**.
4. Log in to wherever you bought the domain (GoDaddy, Namecheap, Hostinger, BigRock, etc.), find
   the **DNS settings**, and add the exact records Vercel showed you.
5. DNS changes can take anywhere from 5 minutes to a few hours to activate — Vercel's dashboard
   will show a green checkmark once your domain is verified.

## 8. HTTPS (SSL)

Nothing to do here — **Vercel automatically issues and renews a free SSL certificate** the moment
your domain is verified. Your site will be served securely over `https://` automatically.

---

## 9. How to edit business details later

All business data lives in **one file**: `lib/data.ts`. Each business is an object inside the
`businesses` array, matching the shape defined in `lib/types.ts` — things like `name`, `phone`,
`address`, `services`, `offers`, `workingHours`, `gallery`, etc.

To edit an existing business:
1. Open `lib/data.ts`.
2. Find the business by its `name` or `slug`.
3. Change any field's value (it's just text between quotes).
4. Save the file. If running locally (`npm run dev`), the change appears instantly. On the live
   site, commit and push the change to GitHub (Section 13) and Vercel redeploys automatically.

---

## 10. How to add a new business in under 2 minutes

1. Open `lib/data.ts`.
2. Copy an existing business object (from `{ id: "1", ...` down to the closing `},`).
3. Paste it at the end of the `businesses` array, just before the closing `];`.
4. Update at minimum: `id` (a unique number as text, e.g. `"9"`), `slug` (a unique URL-friendly
   name, e.g. `"my-new-business-city"` — no spaces, lowercase, hyphens only), `name`, `category`,
   `city`, `area`, `shortDescription`, `about`, `phone`, `whatsapp`, `email`, `address`.
5. Save. The business now automatically appears in the Directory page and gets its own live page
   at `/business/your-slug`.

> The `slug` becomes part of the URL and the QR code destination — keep it short and permanent
> once shared publicly.

---

## 11. How to generate a QR code for each business

Every business page already lives at a predictable URL:
`https://yourdomain.com/business/<slug>`

To turn that into a printable QR code:
1. Go to a free QR generator such as [https://www.qr-code-generator.com](https://www.qr-code-generator.com)
   or [https://qrcode.tec-it.com](https://qrcode.tec-it.com).
2. Paste the business's full URL, e.g. `https://redoapix.com/business/the-clay-oven-pune`.
3. Download the QR code as PNG or SVG and print it on the business's counter, menu or visiting
   card.

When a customer scans it, they'll land on that business's page, be asked for their name and
phone number first (the lead-capture gate), and then see the full page with a "Welcome to
[Business Name]" popup.

---

## 12. How to later connect Supabase for lead collection

Right now, leads (name + phone submitted via the QR gate) are saved to the visitor's browser
using `localStorage`, and meeting requests are logged to the browser console — this keeps the
demo fully functional with **zero backend setup**. The code is intentionally structured so a real
database is a drop-in swap:

1. Create a free project at [supabase.com](https://supabase.com).
2. Create a `leads` table with columns matching `LeadRecord` in `lib/types.ts`:
   `business_slug (text)`, `name (text)`, `phone (text)`, `submitted_at (timestamptz)`.
3. Install the Supabase client:
   ```
   npm install @supabase/supabase-js
   ```
4. Add your project URL and public API key as environment variables in a `.env.local` file
   (and in Vercel's **Settings → Environment Variables**):
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
5. In `components/LeadCaptureGate.tsx`, replace the `saveLeadLocally(lead)` call with a Supabase
   insert, e.g. `await supabase.from("leads").insert(lead)`. A comment above that function marks
   exactly where to make the swap.
6. Do the same for meeting requests inside `components/MeetingForm.tsx` (there's a `TODO` comment
   marking the exact spot, with a Calendly-embed alternative noted right beside it).

---

## 13. How to update the site after deployment

1. Make your edits locally (in VS Code).
2. Preview with `npm run dev` to make sure everything looks right.
3. Save, then run:
   ```
   git add .
   git commit -m "Describe what you changed"
   git push
   ```
4. Vercel automatically detects the new push and redeploys — your live site updates within
   about a minute, with zero downtime.

---

## 14. How to back up the project

- **Best option:** your GitHub repository already *is* your backup — every `git push` is saved
  in the cloud under your GitHub account.
- **Extra safety:** periodically zip your whole project folder (excluding `node_modules`, which
  can always be regenerated with `npm install`) and store it on Google Drive or an external
  drive.

---

## 15. Common errors and how to fix them

| Problem | Likely cause | Fix |
|---|---|---|
| `npm install` fails | No internet connection, or Node.js not installed correctly | Re-check `node -v`; reinstall Node.js LTS from nodejs.org |
| `npm run dev` shows a red error overlay | A typo was introduced in a `.tsx` file (often a missing comma or bracket in `lib/data.ts`) | Read the error message — it names the exact file and line number. Undo your last edit with `Ctrl+Z` and try again carefully |
| Localhost page is blank/white | The dev server isn't actually running, or you're on the wrong port | Check the terminal for "Ready" and make sure you're visiting `http://localhost:3000` |
| Vercel deployment fails ("Build Failed") | Usually the same kind of typo as above, caught during the production build | Click "View Build Logs" in Vercel — it shows the exact file and error. Fix locally, commit, and push again |
| Domain shows "Domain not configured" in Vercel | DNS records not added yet, or still propagating | Double-check the exact records in your domain registrar's DNS settings; allow up to a few hours |
| New business doesn't show up on the live site | You edited `lib/data.ts` locally but forgot to `git push` | Run `git add . && git commit -m "add business" && git push` |
| QR code opens a 404 page | The `slug` in the QR code URL doesn't exactly match the `slug` field in `lib/data.ts` | Copy the slug directly from `lib/data.ts` when generating the QR code — check for typos/case |
| Images don't load | Using a very large external image URL, or the domain isn't allowed | For placeholder/demo purposes, Unsplash images are used and already allowed in `next.config.mjs`. For your own image hosting domain, add it under `images.remotePatterns` in `next.config.mjs` |

---

## Notes on placeholder content

Several pieces of content are intentionally left as editable placeholders for you to fill in
before launch:
- **Logo:** a placeholder square with "RA" sits in the navbar and footer (`components/Navbar.tsx`,
  `components/Footer.tsx`) — swap it for `<Image src="/logo.svg" ... />` once you have a logo file.
- **Footer:** company address, GST number, CIN, phone and email are marked with `[PLACEHOLDER]`
  text in `components/Footer.tsx`.
- **Contact page:** phone/WhatsApp numbers and office address are marked similarly in
  `app/contact/page.tsx`.
- **Google Maps:** both the business page and the contact page currently show a styled
  placeholder box linking out to Google Maps search — replace with a real `<iframe>` embed URL
  from Google Maps ("Share → Embed a map") once you have real addresses.
- **Privacy Policy / Terms:** these are structural placeholders only — have them reviewed by a
  qualified legal professional before launch.
- **OG image / favicon:** `public/og-image.png` and `app/icon.png` are simple auto-generated
  placeholders — replace with your real branding whenever it's ready.

Everything else is fully functional, production-quality code.
