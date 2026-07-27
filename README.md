# ChiStats – Contact Us Page

A pixel-matched recreation of the ChiStats "Contact Us" page, built with
**React + Vite**, **Tailwind CSS**, and **EmailJS** (no backend required).

## 📁 File structure

```
chistats-contact/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ContactPage.jsx   # Hero + contact form
│   │   └── Footer.jsx        # Footer + newsletter signup
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example               # Copy to .env and fill in EmailJS keys
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## 1. Install dependencies

```bash
npm install
```

## 2. Set up EmailJS (no backend needed)

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. Add an **Email Service** (e.g. Gmail) → copy the **Service ID**.
3. Create two **Email Templates**:
   - One for the contact form (fields used: `first_name`, `last_name`,
     `job_title`, `company_name`, `business_email`, `mobile_number`).
   - One for the newsletter signup (field used: `subscriber_email`).
   - Copy each **Template ID**.
4. Go to **Account → API Keys** → copy your **Public Key**.
5. Copy `.env.example` to `.env` and paste in your keys:

```bash
cp .env.example .env
```

```
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_CONTACT_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_NEWSLETTER_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
```

> The `.env` file is git-ignored so your keys stay private. Vite only
> exposes variables prefixed with `VITE_` to the browser bundle — this is
> expected/required for EmailJS's public key (it's designed to be used
> client-side).

## 3. Run locally

```bash
npm run dev
```

Visit `http://localhost:5173`.

## 4. Deploy to Vercel

**Option A — Vercel CLI**

```bash
npm i -g vercel
vercel
```

**Option B — Git + Vercel dashboard**

1. Push this project to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Vite** (auto-detected).
4. Under **Environment Variables**, add the same 4 `VITE_EMAILJS_*` keys
   from your `.env` file.
5. Deploy 🚀

## 5. Editing with Builder.io

This is a plain React/Tailwind codebase (no CMS lock-in), so you can:

- Connect the repo to **Builder.io's Visual Editor / Figma-to-code** flow
  and target the `ContactPage.jsx` / `Footer.jsx` components, or
- Wrap sections in Builder.io's `<BuilderComponent>` if you want specific
  areas (e.g. hero copy) to be visually editable, or
- Simply edit the JSX/Tailwind classes directly — every section (hero,
  form fields, footer columns, newsletter) is broken into small, clearly
  named pieces so Builder.io can register them as custom components.

## Notes

- All colors are defined as custom Tailwind tokens in `tailwind.config.js`
  (`brandPurple`, `footerNavy`, `btnOrange`, etc.) so the palette stays
  exactly as in the original design — update values there, not inline,
  if you ever need to tweak the theme.
- Required fields are validated client-side before EmailJS is called.
- No backend/server is used — EmailJS sends mail directly from the
  browser using your public key + service/template IDs.
