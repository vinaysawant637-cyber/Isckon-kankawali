# ISKCON Kankavli — Temple Website

Official web application for **ISKCON Kankavli** (Bandhkarwadi, Near School No. 2, Kankavli, Sindhudurg, Maharashtra 416602).

Built with React 19, TypeScript (`strict: true`), Vite, Tailwind CSS v4, Motion, and Lucide icons. Supports English and Marathi (`EN / मराठी`), Light and Dark themes (pre-paint initialized without flash), keyboard & screen-reader accessibility, mobile thumb-first navigation, and deep-linked hash routing (`#home`, `#about`, `#visit`, `#sunday`, `#philosophy/<topicId>`, `#media/<itemId>`, `#donate`).

## Local Setup

```bash
npm install
npm run dev      # Starts Vite dev server on port 3000
npm run lint     # Type-checks with tsc --noEmit (strict mode)
npm run build    # Produces production bundle in dist/
```

## Updating Temple Content (`src/data/templeData.ts`)

All bilingual copy (`{ en, mr }`), darshan timings, festivals, Bhagavad Gita verses, and gallery items live in `src/data/templeData.ts`.

### Pending `TODO(content)` Placeholders to Fill When Verified

Search for `TODO(content):` across the repo before production launch:

1. **`src/data/templeData.ts`**
   - `TEMPLE_INFO.upiId`: Set to the verified official temple UPI ID string to automatically enable the direct UPI payment button & copy flow on the Seva/Donate page.
   - `TEMPLE_INFO.sundayFeastTiming`: Confirm exact Sunday Feast start and end hours with the Bandhkarwadi temple desk.
   - `TEMPLE_INFO.officialEmail`: Add official temple email address once confirmed.
   - `TEMPLE_INFO.osmEmbedUrl`: Replace town-center orientation coordinates (`16.265, 73.705`) with the exact Bandhkarwadi temple GPS coordinates.
   - `FESTIVALS_CALENDAR`: Add exact upcoming yearly Gregorian calendar dates alongside the lunar timings.
2. **`index.html` & `public/sitemap.xml`**
   - Update `<link rel="canonical">`, `og:url`, `HinduTemple` JSON-LD `url` / `geo` / `sameAs` (Instagram, YouTube, Facebook), and `public/sitemap.xml` URLs with the final production domain.
