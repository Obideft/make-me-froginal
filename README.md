# MAKE ME FROGINAL 🐸

A FROGINALS community experiment: turn yourself into a pixel-art swamp character and join the growing shared world of **Swamp City**.

## MVP experience

1. Upload a photo.
2. Choose a FROGINAL character variation.
3. Give your character a swamp name.
4. Add your character to the city map.

## Current build status

This first commit establishes the responsive Next.js interface and a local interaction prototype. The four character cards are sample concepts, and the city placement is currently local demo state.

Not connected yet:
- AI image transformation and generation
- User accounts and permanent character records
- Shared persistent city data and sprite storage
- Moderation, upload validation and production privacy controls

The city should use one persistent master background with independently stored transparent character sprites and saved coordinates. Do not regenerate the entire city image whenever a new resident joins.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS v4
- CSS pixel-art scene styling

## Next milestones

1. Approve the empty Swamp City master background.
2. Connect an image-generation provider for four photo-aware character variations.
3. Add Supabase storage and database tables for users, characters and placements.
4. Render approved transparent sprites at persistent city coordinates.
5. Add upload moderation, rate limits and privacy-safe photo retention.
