# Nexlevr Hero Rebuild

This is my rebuild of the hero section from [nexlevr.app](https://nexlevr.app), made for Quest 1 of the Nexlevr AI-Native Full Stack beginner track.

**Live demo:** https://nexlever-hero.vercel.app/

## What I built

I picked the hero section and recreated it from scratch. It has:

- A top bar with the logo, nav links and a "Call" button
- The main headline, subtitle and short description
- Small labels like "Products · Brands · Learning" and "Remote-first · Worldwide"
- A soft red glow in the background (I used this instead of the video)
- A responsive layout that works from phone width up to desktop

## Built with

- Next.js (App Router)
- Tailwind CSS
- Deployed on Vercel

## How I made it

I'm new to Next.js, so I built this together with an AI assistant (Claude). I set up the project, made the layout mobile-first, then added `md:` styles for bigger screens. I changed parts of the code myself to see how Tailwind classes work, like colors, spacing and text sizes.

## What I learned

- How a Next.js project is set up and what `app/page.tsx` does
- How Tailwind's responsive prefixes (like `md:`) work
- How to push code to GitHub and deploy it on Vercel

## Run it locally

```bash
git clone https://github.com/YOUR-USERNAME/nexlevr-hero.git
cd nexlevr-hero
npm install
npm run dev
```

Then open http://localhost:3000.

## Notes

This is a learning project and not the official Nexlevr site. All design credit goes to the original at nexlevr.app.