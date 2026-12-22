# Jawwad Kareem

A responsive, single-page portfolio built with HTML, CSS, JavaScript and Vite. The site serves its fonts, portrait, project artwork and résumé locally.

## Run the site

Use Node.js 22.14 or newer in the Node 22 series. From the repository root, run `npm ci` and `npm run dev`.

To test the production version, run `npm run build` followed by `npm run preview`.

## Deploy to Vercel

The GitHub remote is [syedjawwadkareem/jawwad-portfolio](https://github.com/syedjawwadkareem/jawwad-portfolio). Before publishing, check the contact details in the downloadable PDF, which includes a phone number.

1. Push the local commit with `git push -u origin main`.
2. [Import the repository on Vercel](https://vercel.com/new) using the repository root.
3. Use the settings in `vercel.json` and deploy. Vite builds the static site into `dist` with `npm run build`. No secrets or database are required.

## Update the site

- Edit the introduction, experience, bio and contact links in `index.html`.
- Edit the project descriptions, dates and technologies in `main.js`. The project covers use the four quadrants of `public/projects.webp` in reading order.
- Replace `public/Jawwad-Kareem-Resume.pdf` to update the download.
- The full-color transparent portrait is `public/jawwad.webp`. The browser chooses between that file and the smaller `public/portrait-*.webp` versions. Keep the same transparent square crop across sizes. The grayscale effect and warm overlay live in `style.css`. The `public/light-*.webp` files supply the background. The social preview is `public/share.jpg`.
