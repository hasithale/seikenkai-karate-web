# Seikenkai Karate Team

Next.js App Router frontend for Japan Shotokan Karate do Seikenkai Sri Lanka.

## Run locally

```sh
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Public routes

| Main | Subpages |
| --- | --- |
| / | |
| /classes | /classes/karate, /classes/yoga, /classes/other |
| /resources | /resources/syllabus, /resources/rules |
| /registration | |
| /contact | |

## Updating the site

- Layout and navigation live in `components/shell.tsx` and `components/interaction.tsx`. Reusable presentation lives in `components/ui.tsx` and the related component files. Shared styles are in `app/globals.css`.
- Replace the logo in `public/images/logo.webp` or update the asset path in `lib/site.ts`. The site favicon uses the association logo in `app/favicon.ico`.
- The supplied homepage video is at `public/videos/hero.mp4`. Replace that file with an optimized MP4 or set `NEXT_PUBLIC_HERO_VIDEO` in `.env.local` to point to another video. The homepage uses the poster while the video is unavailable or loading. Set `NEXT_PUBLIC_SITE_URL` to a full production origin for canonical URLs, sharing images and sitemap entries.
- Update branch and headmaster details, class programs, dojo rules and belt requirements in `lib/site.ts`. Branch and program IDs are used for registration links, for example `/registration?branch=kandy&class=other&program=fitness`.
- Add gallery images, clip sources, thumbnails and official PDFs under `public`, then fill in their paths in `lib/site.ts`. Video entries accept a local source or a YouTube privacy-enhanced or Vimeo embed URL. Download links render when configured.
- Set verified phone, email, WhatsApp number, map URLs and social profiles in `lib/site.ts`. Use the international dialing format for WhatsApp.
- Connect registration and inquiries in `lib/submission.ts` by replacing the demo adapter with a request to the future API. The API must independently validate submissions and return a suitable result. The current frontend does not persist personal data or send it anywhere.

## Production assets and information pending

Other class photos, branch photos, headmaster portraits, gallery photos, training clips, official syllabus and rules PDFs, verified branch profiles and schedules, contact details, dojo location, social profiles and submission endpoints.
