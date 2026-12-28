# BrandLumeo creative portfolio

Run the site with `npm install` and `npm run dev`. To build production assets, use `npm run build`.

## Add new works

1. Place original images in `public/work/posters/` or `public/work/branding/`, and video files in `public/work/videos/`.
2. Add an entry to `src/portfolio.js` using the existing image or video helper. Choose one of the four category IDs: posters, branding, motion, reels.
3. Use a truthful title and description. Include the video filename extension (e.g. `new-reel.mp4`). For a dedicated thumbnail, pass its public URL as the fifth argument to `video()`.
4. For logo work, only identify it as designed by BrandLumeo after confirming the design credit. Existing brand assets are labeled as reference assets. Add verified brand mockups and additional motion/AI clips when available.

The image galleries use existing local assets, not stock images or fabricated client names. The 15 existing website video copies have been excluded and preserved in the workspace folder `excluded-website-videos/`, outside the public frontend. The original brandlumeo.com website is unchanged. Both video galleries are ready for new uploads.

