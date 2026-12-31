# Ubai Kamran: portfolio

My personal site. Move your cursor (or a finger) over the portrait and it turns to glass. Below it you can ask the page a question and see which line answers it, then browse my background, skills, projects, certificates and a contact form.

Live site: https://ubai-portfollio.vercel.app/

## Built with

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 3. The contact form posts to [Web3Forms](https://web3forms.com), so there is no backend. The site is hosted on Vercel.

There are no animation or UI libraries. The hero lens is about 200 lines of plain browser code in `components/hero-lens.tsx`.

"Ask this page" is a small BM25 keyword search in `lib/search.ts`. It runs in the browser, uses no AI model and sends nothing anywhere. It reads the same files the sections do, so editing a project updates its answers too.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

## Where things are

| To change | Edit |
|---|---|
| Projects, their descriptions and links | `lib/projects.ts` |
| Name, email, phone, social links, site address | `lib/site.ts` |
| About text | `lib/about.ts` |
| Education and experience | `lib/experience.ts` |
| Skills, and the projects each one links to | `lib/skills.ts` |
| Example questions | `components/ask-page.tsx` |
| Pinned project pictures | `app/globals.css`, under "Featured work", and `components/work-stage.tsx` |
| Certificates | `lib/certificates.ts`, with files in `public/certificates` |
| Scroll animations | `app/globals.css`, under "Scroll motion" |
| Colours and font | `tailwind.config.ts`, `app/layout.tsx` |
| Contact form and its Web3Forms key | `components/contact-form.tsx` |
| CV | `public/cv.pdf` |
| Image shown when the link is shared | `app/opengraph-image.jpg` |

## Hero images

There are two pairs in `public/images`: `base-*` (the portrait) and `reveal-*` (the glass version). The two images in a pair must be the same size and line up exactly, because the lens shows one through the other. Phones and upright tablets use the `mobile` pair; everything else uses the `desktop` pair.

If you replace them with a different crop, update the face position at the top of `components/hero-lens.tsx`, which is where the lens comes to rest.

## Deployment

Every push to `main` is built and deployed by Vercel. The site address defaults to the one in `lib/site.ts`; set `NEXT_PUBLIC_SITE_URL` to override it.

## Licence

© 2026 Ubai Kamran. Not licensed for reuse.
