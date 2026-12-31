# Proposed admin and backend

This is a proposal. None of it is built. Membership, cards, dues and handover are covered in [Future platform](architecture/future-platform.md). The aim is that a new executive with no technical background can keep the website current, and that each year's handover takes an hour.

## Recommended shape

- One Next.js project: the public website plus a private `/admin` area.
- One managed PostgreSQL database with file storage and sign-in. Supabase fits, because it offers all three in one place.
- Public pages stay cached and fast. Publishing something in the admin refreshes only the pages that show it.
- The organisation owns every account (domain, hosting, database, email) through a shared MSSN EKSU address, not a student's personal one.

The page components already take the types in `src/types/content.ts`. Moving to a database means replacing the files in `src/data/` with functions that return the same types.

## What it manages

| Record | Main fields | Who edits |
| --- | --- | --- |
| Settings | Contacts, social links, bank account, live switches | Ameer, General Secretary |
| Sessions | Name, start, end, current | General Secretary |
| Executives | Person, office, session, photo, order | General Secretary |
| Announcements | Message, link, start, end | PRO |
| News | Title, body, image, author, status | PRO |
| Events | Title, category, dates, venue, registration | PRO, Da'wah Secretary |
| Registrations | Event, name, contact, consent, attended | Event organiser |
| Donation campaigns | Purpose, budget, dates, status | Financial Secretary |
| Donations | Campaign, amount, reference, status | Payment provider writes; Treasurer reads |
| Prayer timetables | Effective date, five jama'ah times, Jumu'ah | Named mosque contact |
| Resources and lectures | Title, speaker, file or link, reviewer | Da'wah Secretary |
| Gallery | Album, image, description, consent | PRO |
| Enquiries | Topic, message, assigned to, status | By topic. Welfare is restricted |
| Freshers | Checklist steps, prayer places | Welfare Secretary |
| Notifications | Audience, message, sent time | PRO |
| Activity log | Who changed what, and when | Read only |

## Roles

| Role | Can do |
| --- | --- |
| Owner (Ameer and one staff adviser) | Everything, including roles and handover |
| Publisher | Publish in their own area |
| Contributor | Write drafts for a publisher to approve |
| Finance | View and reconcile donations. Changing the bank account needs two people |
| Welfare | Read private enquiries. Nobody else can |

Islamic content needs a named reviewer before it can be published.

## Yearly handover

1. An owner creates the new session and enters the new executives.
2. Each new person receives an email invitation and sets their own sign-in.
3. On the handover date, the old executives lose editing rights. Their work and names stay.
4. The past council appears under "Past administrations" automatically.
5. A checklist confirms the bank account, phone numbers and recovery email.

## Protecting people

- Collect only what is needed, and say why. Follow the Nigeria Data Protection Act.
- Keep welfare messages separate, restricted, and deleted on a set schedule.
- Enforce permissions in the database, not only in the interface.
- Require two-step sign-in for owners and finance.
- Back up daily, and test restoring once a session.

## Payments

Start with confirmed bank transfer. If online giving is wanted later, use a Nigerian provider such as Paystack or Flutterwave with its own hosted payment page, so card details never touch this website. Show an amount raised only from reconciled records.

## Suggested order

1. Executives confirm the content and supply photographs.
2. Settings, executives, announcements, news and events, with sign-in and roles.
3. Enquiries and event registration.
4. Prayer timetable, lectures and gallery uploads.
5. Donations, after written approval.
6. Notifications.
