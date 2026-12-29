# Jawwad Kareem · Portfolio

Next.js App Router, React and TypeScript. The homepage and seven shareable project pages are prerendered. The optional contact endpoint runs on the server. Layout and typography use Tailwind CSS, custom CSS, Lucide icons, and locally hosted Geist fonts. The site uses CSS for scroll effects and Canvas for the portrait waveform.

## Development

Use Node.js 22.14 or a newer compatible release and npm. Install dependencies with `npm ci`, then start the development server with `npm run dev`.

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Check TypeScript |
| `npm test` | Check the contact route with mocked email delivery |
| `npm run build` | Generate the production build in `.next` |
| `npm start` | Serve the production build |
| `npm run preview` | Serve the production build at [127.0.0.1:4173](http://127.0.0.1:4173) |

## Deploy to Vercel

The remote is [syedjawwadkareem/jawwad-portfolio](https://github.com/syedjawwadkareem/jawwad-portfolio). The résumé in `public` is downloadable and contains a phone number.

1. Push the local main branch with `git push -u origin main`.
2. [Import the repository](https://vercel.com/new) with the repository root as the project directory. Select Next.js and leave the build and output overrides empty. Remove any old Vite or `dist` override if reusing a project.
3. The canonical origin defaults to `https://jawwad-portfolio-eight.vercel.app`. If you connect a custom domain, set `SITE_URL` to its full HTTPS origin and redirect the old domain to it.
4. Deploy. The website works with no mail credentials.

## Google Search

The homepage has a canonical URL, social metadata, and profile JSON-LD, and is the only page in the sitemap. The sitemap and ProfilePage use the same date of the last meaningful homepage update from `lib/seo.ts`. Case studies remain public and linked from the homepage. They use `noindex, follow`, and `robots.txt` allows crawlers to read that directive. Project copy on the homepage uses `data-nosnippet`, and the public résumé has a `noindex` response header.

1. Add the public URL as a URL-prefix property in [Google Search Console](https://search.google.com/search-console/).
2. For HTML tag verification, set `GOOGLE_SITE_VERIFICATION` in Vercel to the tag’s `content` value only. Redeploy, then select Verify.
3. Submit `sitemap.xml` in Sitemaps and use URL Inspection to check the homepage. Monitor indexing and search queries in Search Console.

## Contact delivery

By default the portfolio offers a direct email link. To add the contact form and enable direct delivery, set `RESEND_API_KEY` and `CONTACT_FROM` in Vercel and redeploy. Use a sending key and an address on a verified domain from [Resend](https://resend.com/docs/api-reference/emails/send-email).

The client receives a Boolean indicating whether direct sending is configured. The server uses a fixed recipient in `lib/profile.ts`, a honeypot field and a per-instance throttle. The draft remains available if sending fails. Keep the key server-side.

## Content and navigation

- Home and experience content live in `app/page.tsx`. Project summaries and steps live in `lib/projects.ts`. The simulated phone conversation lives in `components/voice-example.tsx`. `components/cover.tsx` maps the original projects to the four quadrants of `public/projects.webp`.
- Project cards link directly to their shareable `/work/[slug]` pages.
- Use Ctrl+K or Command+K for quick actions. Light and dark modes persist locally. The site respects the reduced-motion setting.
- The motion switch in the intro and the command palette overrides the system motion preference for this browser. The animated waveform pauses outside the viewport and behind dialogs.
- Replace `public/Jawwad-Kareem-Resume.pdf` to update the résumé. The transparent portrait uses three local WebP sizes and a Next.js image loader. `public/share.jpg` supplies the social preview.
- Geist font licenses are in `public`.
