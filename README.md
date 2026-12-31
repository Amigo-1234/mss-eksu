# MSSN EKSU website

A proposal for a new website for the Muslim Students' Society of Nigeria, Ekiti State University Branch. It has not been approved by MSSN EKSU and is not an official publication.

It is a frontend only. There is no server, database, login or payment. Anything a visitor saves stays in their own browser.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run build` then `npm start` | Production build, served locally |
| `npm run lint` / `npm run typecheck` | Code checks |
| `npm run content` | Rebuilds the Qur'an, adhkar and reminder files from their sources (needs internet) |

## Change the content

Pages read from typed files, so text can change without touching the design.

| To change | Edit |
| --- | --- |
| Name, contacts, social links, bank account | `src/config/site.ts` |
| Menus | `src/config/navigation.ts` |
| Prayer location, method, official jama'ah times | `src/config/prayer.ts` |
| Grading scale | `src/config/academics.ts` |
| Announcement bar | `src/data/announcements.ts` |
| Da'wah Weekend | `src/data/campaign.ts` |
| Weekly programmes and Ta'leem | `src/data/weekly.ts` |
| Prayer places and their positions | `src/data/locations.ts` |
| Faculties and departments | `src/data/faculties.ts` |
| Faculty representatives and group links | `src/data/communities.ts` |
| Study library and tutorial sessions | `src/data/academic-resources.ts` |
| Opportunities | `src/data/opportunities.ts` |
| Learning paths and subjects | `src/data/learning.ts` |
| Ramadan programme | `src/data/ramadan.ts` |
| Welfare, question and feedback forms | `src/data/requests.ts` |
| Events, news, lectures | `src/data/events.ts`, `news.ts`, `lectures.ts` |
| Executives, history, values, questions | `src/data/organisation.ts` |
| Photographs | `src/data/images.ts` and `public/images/` |
| Freshers' checklist | `src/data/freshers.ts` |

Do not edit `src/data/generated/` by hand. Those files are copied from published sources by `scripts/build-islamic-content.mjs`.

## Switches

| Setting | Now | Effect |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_LIVE` | not set | While it is not `true`, search engines are blocked, "To confirm" notes show, and the footer says this is a proposal |
| `NEXT_PUBLIC_SITE_URL` | not set | The real address, used for share previews and the sitemap. On Vercel the project address is used by default |
| `announced` in `src/data/ramadan.ts` | `false` | Shows the official Ramadan programme once its details are filled in |
| `donations.live` in `src/config/site.ts` | `false` | Keeps the copy button for the bank account switched off |

Do not turn on either live switch until MSSN EKSU has approved it in writing.

## More

- [Proposed admin and backend](docs/ARCHITECTURE.md)
- [Future platform: membership, permissions and handover](docs/architecture/future-platform.md)

## How the parts fit

- `src/lib/content.ts` is the only door between pages and content.
- `src/lib/preferences.ts` and `src/hooks/use-mssn.ts` hold a visitor's own choices, with a version number so that later changes can upgrade them.
- `src/lib/schedule.ts` turns dated events and weekly classes into calendar days.
- `src/lib/search.ts` builds the search list from the same data as the pages, so search cannot go out of date.
- Everything saved in the browser has a key that starts with `mssn:`.
