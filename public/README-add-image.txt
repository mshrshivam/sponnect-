To use the desert image you provided in the Featured Journeys card:

1. Save the attached desert photo to the project public folder with this filename:

   public/desert-dunes-rajasthan.jpg

2. Restart the dev server (if it's running):

   npm run dev

3. The card titled "Desert Dunes of Rajasthan" will now use that file as its background image.

Notes:
- The code already points to `/desert-dunes-rajasthan.jpg` in the destination mappings.
- If you prefer another filename or a subfolder (e.g. public/images/...), update the mapping in:
  - `src/components/DestinationCard.tsx` and
  - `src/app/destinations/[slug]/page.tsx`

If you'd like, I can add the image for you if you upload the exact binary file here or confirm I should use the attached image (I may need the original file contents to write it into the repo).