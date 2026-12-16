# Celero Group — Corporate Website (Next.js)

Official redesigned corporate website for **Celero Group** (`celerobd.com`), built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Firebase** (Auth + Firestore + Analytics), and **ImageKit** (Media & Blog image hosting).

## Features

- **Corporate Pages:** Homepage, Founder & Management, Strategic Business Units (`/sbus`), Celero Lives, Shetu Digital, Pure Lives, Media & Gallery, Blog, Career, and Contact.
- **Admin Console (`/admin`):**
  - Protected via Firebase Email/Password Authentication, Edge Middleware (`src/middleware.ts`), and RS256 Google x509 ID-token verification (`/api/auth/admin-session`).
  - **Blog CMS (`/admin/blog`):** Create, edit, preview, publish/draft, and delete articles with ImageKit cover & inline image uploads.
  - **Media Gallery Manager (`/admin/media`):** Upload single or multiple event photos to ImageKit, organize by event/category, and publish directly to `/media`.
- **SEO & Security:** Dynamic `sitemap.xml`, `robots.txt`, JSON-LD (`Organization` & `BlogPosting`), HTTP security headers (`HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), and sanitized HTML rendering.

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your Firebase and ImageKit credentials:
   ```bash
   cp .env.example .env.local
   ```
   > **Never commit `.env.local`** — it is excluded in `.gitignore`.

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Production build:**
   ```bash
   npm run typecheck
   npm run build
   npm run start
   ```

## Firebase & ImageKit Setup

1. **Firebase Authentication:** Enable **Email/Password** in Firebase Console → Authentication → Sign-in method, then create your admin user under **Users**.
2. **Firestore Security Rules:** Deploy [firestore.rules](./firestore.rules) in Firebase Console → Firestore Database → Rules.
3. **ImageKit:** Copy your **URL-endpoint**, **Public Key**, and **Private Key** from ImageKit Dashboard → Developer Options → API Keys into `.env.local` (and into your hosting provider's environment variables on Vercel/Netlify).
4. *(Recommended)* Copy your admin user's UID from Firebase Authentication and set `NEXT_PUBLIC_ADMIN_FIREBASE_UID` in `.env.local` and in `firestore.rules` to lock admin access to your account only.
