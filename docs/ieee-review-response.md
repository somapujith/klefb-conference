# AIQSEC 2027 — response to IEEE Hyderabad Section review

Point-by-point record of how each review comment is addressed on the conference website, and what the organisers still have to supply before resubmission. Page paths are relative to the site root.

All conference facts (title, dates, venue, organisers, review policy) live in `src/data/conference.js`; tracks in `src/data/tracks.js`; fees in `src/data/registrationFees.js`; committee in `src/data/committee.js`; host-institute events in `src/data/host.js`.

| # | Para | Comment (summary) | Where it is addressed | Status |
|---|------|-------------------|-----------------------|--------|
| 1 | 2 | Website incomplete, conference title missing | Browser title and meta tags; header (KLH logo + AIQSEC logo); home hero with the full title "International Conference on Artificial Intelligence, Quantum Computing & Security"; footer. "Coming soon" pages replaced (Important Dates, Speakers). | Done |
| 2 | 3 | Dates less than 12 months away; must be in person | Conference set to **December 20–21, 2027**, in person. "In person" shown in the hero, CFP policies, venue and registration pages. Presentation in person is mandatory, and the IEEE no-show policy is stated. | **At risk**: December 2027 is only 12 months away if IEEE CEE approves by December 20, 2026; any later approval breaks the 12-month rule |
| 3 | 4 | Name and address of organising / co-sponsoring institutes; financial vs technical sponsors | `/about#organisers`: KLEF (organiser and financial sponsor) with full address; KL Deemed to be University main campus; IEEE Hyderabad Section (technical co-sponsor, applied); IEEE KLEFB Student Branch (technical association). Summary in the home page and footer. | Done |
| 4 | 5 | Tracks aligned with the theme; domain-expert track chairs | `/tracks`: six tracks (T1–T6) mapped onto the AI / quantum / security theme, each with topics and a track-chairs block. | **Needs names**: add confirmed chairs to `src/data/tracks.js` |
| 5 | 7 | Scopus profiles of General, TPC and Publication chairs; email consent from everyone listed | `/committee`: Scopus links on the Honorary, General and TPC & Publication chairs. Until IDs are added, each link is a Scopus author search, labelled "Find on Scopus". | **Needs data**: add `scopusId` per chair; collect consent emails and set `consent: 'received'` in `src/data/committee.js` |
| 6 | 8–9 | Budget details; TCS fee US$1,450 (IEEE CEE), ₹25,000 (Hyderabad Section), IEEE Xplore US$22 per paper | Not on the website. Include it in the proposal's own budget section. | **Proposal only** |
| 7 | 10 | At least 15% discount for IEEE members and student members | `/registration`: every IEEE tier is at least 15% below the matching non-IEEE fee, with the saving shown on each fee. A minimum-discount check is built into the fee data. | Done |
| 8 | 13 | Host institute's research strength; tutorials, workshops and symposiums conducted | `/about#host` (focus areas, IEEE student branch chapters) and `/about#events` (events table). | **Needs data**: add past tutorials, workshops and symposiums to `src/data/host.js` |
| 9 | 15 | Double-blind; 3-tier review + AI check + plagiarism check | `/call-for-papers#review`: plagiarism check (iThenticate, ≤15% overall, ≤3% single source), AI-content check with IEEE disclosure rule, then Tier 1 desk review, Tier 2 double-blind review by at least three reviewers, and Tier 3 meta-review with the TPC decision. Camera-ready papers are checked again. | Done |
| 10 | — | Greater international and national representation in committees | `/committee`: representation summary (countries, institutions, international members), with each list split into International and National. | **Needs members**: add confirmed international and national members |

## Before resubmitting

1. Confirm the title expansion and the dates in `src/data/conference.js`. Changing `year` and the `IMPORTANT_DATES` entries updates every page. The December 20–21, 2027 dates meet IEEE's 12-month rule only if IEEE CEE approves by December 20, 2026; if approval will come later, move the conference into 2028.
2. Name a track chair for each of T1–T6, with email consent.
3. Get email consent from every committee member listed (IEEE para 7). Attach the emails to the proposal.
4. Add Scopus author IDs for the General, TPC and Publication chairs.
5. List the host institute's past tutorials, workshops and symposiums, with dates.
6. Recruit additional international and national committee members.
7. Do not describe IEEE technical co-sponsorship as approved until IEEE confirms it. The site currently says "applied for" and shows no IEEE co-sponsor logo. `/about` does show IEEE society logos for the student branch chapters: confirm IEEE permits that before approval.
8. Confirm the spelling of these committee names: "Dr. L. Kotewara Rao", "Dr. Obsagilo" (single name), "Dr. Jayakumar Loganthan", "Vardhmaan".
9. Set the paper-submission portal link (`SUBMISSION_URL` in `src/data/conference.js`). The site shows the link as soon as it is set, marked with the opening date.
10. Set the conference bank account (`BANK_ACCOUNT` in `src/data/conference.js`) to offer bank transfer. International authors cannot pay by UPI, so they need it; add a SWIFT/BIC code to the account and to the Payment page for them.
11. Redeploy the payment server (`server/`) and point `VITE_API_URL` at it. Until it answers, the Payment page tells visitors not to send money. Complete the security review of the server and the admin login before redeploying.
12. Confirm the UPI account behind `public/qr-code.jpg`.
