# Michael Ogunkalu — Personal Portfolio

A simple profile and project portfolio to share alongside my CV. Built with Next.js (App Router) and TypeScript, exported as a static site and hosted on Vercel.

## Run locally
Requires Node.js 20.9+.
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Update your content
| What | Where |
|---|---|
| Name, role, intro, email, LinkedIn, headline stats, experience, education, certifications | `data/profile.ts` |
| Projects | `data/projects.ts` |
| Portrait | `public/images/michael-ogunkalu.jpg` |
| Downloadable CV | `public/michael-ogunkalu-cv.pdf` (replace the file, keep the name; the public copy omits the phone number) |
| Project screenshots | `public/projects/<slug>.jpg`, then set `image: '/projects/<slug>.jpg'` on the project |
| Styling | `app/globals.css` (colours are variables at the top) |

### Add or edit a project
Each project in `data/projects.ts` needs a unique `number` and `slug`. The slug becomes the page URL (`/projects/<slug>`). Valid statuses are `Live`, `Proof of concept` and `In progress`. Set `featured: true` to show it on the homepage (the first six are shown). Projects without an `image` show a neat initials tile. Set `internal: true` on internal company systems: the site then hides their web address (no "Visit live project" link and no address bar text), and the address never reaches the browser.

Screenshots look best at 1440×900. Only publish screenshots you are cleared to share, and use demo data for internal systems.

## Publish on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, **Add New → Project**, import the repository and click **Deploy** (no settings needed).
3. Every later `git push` redeploys automatically.

Link previews (LinkedIn, WhatsApp, email) use your portrait and pick up the Vercel domain automatically.

## Security
Security headers (CSP, clickjacking protection and others) are set in `vercel.json`. If you add a third-party service (analytics, fonts, embedded video), its domain must be added to the Content-Security-Policy there.

## Production build
```bash
npm run build
```
Static output is generated in `out/`.
