# 3D Portfolio

Modern personal portfolio built with Next.js, TypeScript, Spline, and Framer Motion.

## Features

- Interactive 3D keyboard skills showcase (Spline)
- Animated sections and transitions
- Projects, certifications, and blog support
- Contact form powered by Resend
- Optional realtime widgets via WebSocket endpoint
- Optional Umami analytics support

## Tech Stack

- Next.js 14
- React 18 + TypeScript
- Tailwind CSS + Sass
- GSAP + Framer Motion
- Spline Runtime
- Resend

## Local Development

1. Install dependencies:

```bash
pnpm install
```

2. Create local environment file:

```bash
cp .env.example .env.local
```

3. Start development server:

```bash
pnpm dev
```

4. Open `http://localhost:3000`.

## Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Yes (for contact form) | API key for sending emails |
| `RESEND_FROM_EMAIL` | Recommended | Verified sender email/domain |
| `CONTACT_EMAIL_TO` | Optional | Destination email for form submissions |
| `NEXT_PUBLIC_WS_URL` | Optional | Enables realtime features |
| `UMAMI_DOMAIN` | Optional | Umami script host |
| `UMAMI_SITE_ID` | Optional | Umami site ID |

## Content Update Guide

- Personal/site details: `src/data/config.ts`
- Skills and experience: `src/data/constants.ts`
- Projects list: `src/data/projects.tsx`
- Static media: `public/assets/`
- Blog posts: `src/content/blogs/`

## Build and Run

```bash
pnpm build
pnpm start
```

## Deployment (Vercel)

### Dashboard method

1. Push repository to GitHub.
2. Import project in Vercel.
3. Set environment variables.
4. Deploy.

### CLI method

```bash
pnpm dlx vercel
pnpm dlx vercel --prod
```

## Fast Loading Without Code Changes

Use these deployment-level optimizations:

1. Deploy on Vercel (global CDN by default).
2. Keep large media in `public/assets/` compressed before upload.
3. Keep only one lockfile (`pnpm-lock.yaml`) for predictable, faster CI installs.
4. Avoid enabling optional realtime/analytics env vars unless needed.
5. Use production build (`pnpm build`) and serve with `pnpm start`.

## License

MIT
