# imtihan.app

The public website for the Imtihan app: landing page, legal pages and the pages the app links to.
Next.js, exported as static files and hosted on Vercel, which deploys every push to `main`.
The admin portal is a separate project (`imtihan_web`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the site to out/
```

## Pages

| Address | What it is |
|---|---|
| `/` | Landing page |
| `/privacy`, `/terms`, `/delete-account` | Legal pages, English and Urdu |
| `/p/<code>`, `/parent` | Where the app's parent links land. Says the report is coming soon |
| `/r/<partner-code>` | A partner's invite link: shows the code to enter in the app |
| `/mcqs/…` | Free chapter-wise MCQs (10 per chapter) from the live Punjab pack, in `content/mcqs.json` |
| `/results` | Links to every board's official result website. We never fetch or store results |
| `/testers` | How to join the closed test: Google Group, Play opt-in, install |
| `/download` | Link for posters and QR codes |
| `/upgrade` | Linked from the app's "ask a parent" message. Says the app is free |
| `/contact` | Support email |

`/p/…` and `/r/…` are not real folders: `vercel.json` serves the `/p` and `/r` pages for them.
`npm run dev` does not do that, so test those links on a Vercel preview deployment.

## Things to change in one place

`lib/site.js` holds the support email, the list of boards and which classes are live, and
`RESULT_BOARDS` (the result-site links), `RESULT_SEASON` (set it to `{ en, ur }` on result day to show
a banner above the home page linking to `/results`) and `APP_IS_PUBLIC`. While that is `false`, every download button invites people to `/testers`. Set it to `true`
when the Play Store listing is public.

## Languages

English is the default, like the app. Every piece of text is written with `<T ur="…" en="…" />`, which puts both
languages in the page; CSS hides the one not chosen, and the header button saves the choice.
The legal pages always show both languages.

## Free MCQ pages

The questions come from the published Punjab content pack (the same world-readable file the app
downloads). The build never reads Cloud Storage; refresh the copy after publishing a new pack:

```bash
npm run sync-mcqs   # rewrites content/mcqs.json; commit it to update the site
```

It takes 10 questions per chapter, spread across the chapter's topics, and skips chapters with fewer
than 5. Re-running on the same pack picks the same questions.

## Legal text and screenshots

`content/legal/*.html`, `public/screens/`, the icon and the share image come from the app repo.
After changing them there, run:

```bash
node scripts/import-assets.mjs ../../imtihan_mobile_app
```
