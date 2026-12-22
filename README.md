# Jawwad Kareem

A responsive, single-page portfolio built with HTML, CSS, JavaScript and Vite. The site serves its fonts, portrait, project artwork and résumé locally.

## Run the site

Use Node.js 22.14 or newer in the Node 22 series. From the repository root, run `npm ci` and `npm run dev`.

To test the production version, run `npm run build` followed by `npm run preview`.

## Deploy to Vercel

The GitHub remote is [syedjawwadkareem/jawwad-portfolio](https://github.com/syedjawwadkareem/jawwad-portfolio). Before publishing, check the contact details in the downloadable PDF, which includes a phone number.

1. Push the local commit with `git push -u origin main`.
2. [Import the repository on Vercel](https://vercel.com/new) using the repository root.
3. Use the settings in `vercel.json` and deploy. Vite builds the static site into `dist` with `npm run build`. Vercel also serves the optional function in `api/contact.js`.

## Contact delivery

By default the form opens a draft in the visitor’s email app. To send directly, set both variables in Vercel and redeploy.

- `RESEND_API_KEY` holds the sending key for [Resend](https://resend.com/docs/api-reference/emails/send-email).
- `CONTACT_FROM` holds a sender on your verified domain, such as `Portfolio <hello@example.com>`.

Keep both server-side. Only the delivery mode is exposed to the browser. The handler sends to a fixed recipient, sets the visitor as the reply address and applies a per-instance throttle. If the provider cannot confirm delivery, visitors can still open a draft. Run `node --test` to check the handler with a mock mail provider. Vite preview alone does not run the function.

## Navigation and data

- Use Ctrl+K or Command+K to search pages, projects and actions. A header button opens the same menu. Theme preference is saved locally.
- The GitHub section requests public repositories as it approaches the screen. Expanding a repository fetches its latest three commits. A dated list in `activity.js` serves as a fallback.
- The technology grid in `toolkit.js` loads on demand. Its icons come from Simple Icons. The Geist and Geist Mono font licenses are in `public`.

## Update the site

- Edit the introduction, experience, bio and contact links in `index.html`.
- Edit the project descriptions, dates and technologies in `main.js`. Keep the diagrams and simulated example in `studies.js` in the same order. The project covers use the four quadrants of `public/projects.webp` in reading order.
- Replace `public/Jawwad-Kareem-Resume.pdf` to update the download.
- The full-color transparent portrait is `public/jawwad.webp`. The browser chooses between that file and the smaller `public/portrait-*.webp` versions. Keep the same transparent square crop across sizes. The grayscale effect and warm overlay live in `style.css`. The `public/light-*.webp` files supply the background. The social preview is `public/share.jpg`.
