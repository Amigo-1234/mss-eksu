# Future platform

A plan for what needs a server. None of it is built. It extends [the proposed admin and backend](../ARCHITECTURE.md), which covers hosting, daily editing and the first set of roles.

## Principles

1. The organisation owns every account. No service is registered to one student.
2. A role belongs to an office for a session, never to a person for ever.
3. Collect the least that works, say why, and delete it on time.
4. The public website keeps working if the private side is down.
5. Money and private messages each have their own access. The Ameer does not see welfare messages by default.

## What exists now and what it becomes

| Now, on the visitor's device | Later | Step that connects them |
| --- | --- | --- |
| `my-mssn` preferences, version 1 | `member_profiles` | On first sign-in, offer to copy the device's choices to the account. Never copy silently |
| `bookmarks` | `saved_items` | Same offer. Keep the ids: `event-…`, `weekly-…`, `opp-…`, `res-…`, `place-…` |
| Request forms that open WhatsApp or email | `enquiries` | `RequestForm` keeps its fields and gains a submit action |
| Files in `src/data/` | Tables of the same shape | Replace the functions in `src/lib/content.ts` |

## Records

| Area | Tables | Notes |
| --- | --- | --- |
| People | `people`, `member_profiles`, `memberships` | One person, one record. Department and level may change each session |
| Sessions and offices | `sessions`, `offices`, `appointments` | An appointment joins a person, an office and a session, with start and end dates |
| Committees | `committees`, `committee_members` | Belong to a session |
| Faculty representatives | `representatives` | Need the person's consent and an expiry date |
| Permissions | `roles`, `role_permissions`, `grants` | A grant names a role, an area and an end date |
| Dues | `dues_periods`, `dues_payments` | A receipt number for every payment |
| Donations | `campaigns`, `donations`, `disbursements` | Raised and spent come from reconciled records only |
| Events | `events`, `registrations`, `attendance` | The event fields already exist in `EventItem` |
| Learning | `tutorial_sessions`, `tutors`, `materials`, `classes` | Every material needs a stated right to publish |
| Publishing | `articles`, `reviews`, `newsletter_issues`, `subscribers` | Religious content needs a named reviewer |
| Places | `prayer_places`, `jamaah_times` | Times have an effective date and a named contact |
| Enquiries | `enquiries`, `enquiry_notes` | Welfare is stored apart and expires |
| Alumni | `alumni_profiles`, `mentor_offers` | Opt-in, and each field can be hidden |
| Messages | `push_subscriptions`, `notifications` | People choose topics. Quiet hours by default |
| History | `audit_log` | Append only |

## Membership card and QR check

1. A member signs in and opens a card with name, photo, department and session.
2. The QR code holds a signed token that lasts about a minute. It contains no personal details.
3. A steward's phone sends the token to the server and sees only "valid", the name and the photo.
4. A screenshot stops working when the token expires. A lost phone is handled by ending that device's sign-in.

For places with poor signal, a steward can download the list for one event. It is wiped when the event ends.

## Roles

| Role | Can | Cannot |
| --- | --- | --- |
| Member | Edit their own profile, register, see their own payments | See other members |
| Faculty representative | See members of their faculty who opted in | Export the list |
| Committee member | Edit drafts for their committee | Publish |
| Publicity | Publish news, events and announcements | See enquiries or money |
| Academic | Manage tutorials, tutors and materials | See welfare |
| Da'wah | Manage classes and religious content, with a reviewer | Approve their own religious content |
| Welfare | Read and answer welfare enquiries | Export them |
| Finance | Record and reconcile dues and donations | Change the bank account alone |
| General Secretary | Manage sessions, offices and appointments | Read welfare messages |
| Owner (Ameer and a staff adviser) | Grant roles, approve bank details, start a handover | Delete the audit log |

Rules are enforced in the database for every request. Hiding a button is not security.

Two people must approve: a change of bank details, a refund, an export of member data, and a new owner.

## Handing over to a new administration

| When | Who | What happens |
| --- | --- | --- |
| Four weeks before | General Secretary | Creates the new session and lists the incoming officers |
| Two weeks before | System | Invites each one. They verify an email and turn on two-step sign-in |
| Overlap | Both | New officers can read. Old officers can still publish |
| Handover day | Owner and staff adviser | Both approve. All of the old session's grants end at once |
| Same day | System | Ends old sign-ins, replaces shared keys and lists anything still in a personal name |
| Within a week | New Treasurer | Confirms bank details, balances and open pledges in writing |
| After | System | The old council moves to the leadership archive, with its reports |

Nothing is lost, because records belong to the session. Nobody keeps access, because grants carry an end date. If nobody acts, access still ends, and the staff adviser can open a new session.

## Privacy

- Follow the Nigeria Data Protection Act. Name a person responsible.
- Suggested limits: welfare enquiries, 12 months. Registrations, one session. Location, never stored.
- A member can download or delete their record. Payment records stay as the law requires.
- No religious or welfare detail goes to an analytics or advertising service.

## Order of work

| Phase | Build | Needs first |
| --- | --- | --- |
| 1 | Sign-in for officers, sessions, publishing, events, places | A shared email, a domain, named owners |
| 2 | Enquiries and event registration | Who answers what, and a privacy notice |
| 3 | Newsletter and push messages | A sending domain and an editor |
| 4 | Membership, card and attendance | Agreement on what membership means |
| 5 | Dues, donations and reports | Confirmed account, a payment provider and an auditor |
| 6 | Alumni and mentorship | An alumni contact |

Each phase should run for a month before the next one starts.
