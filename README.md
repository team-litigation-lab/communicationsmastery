# LSH Communication Mastery Track

The Free Upskill course behind the Training Portal's **Communication Mastery Track** card: 11 lessons, 15 Canva decks and 8 Ice Breakers, on the standard LSH course engine (the Health Subro build). Lesson cards → a lesson's Objectives → its steps: Training Agenda, each deck, then END of Module.

| Lesson | Title | Decks (slides) |
|---|---|---|
| 1 | Introduction to Accent Reduction | 32 |
| 2 | Phonetics: Vowel Sounds | 26 |
| 3 | Parts of Speech | 47 + 44 |
| 4 | Phonetics: Consonant Sounds | 30 |
| 5 | Verb Tenses | 44 + 57 |
| 6 | Pronunciation on Aspiration | 40 |
| 7 | Subject-Verb Agreement | 35 |
| 8 | Intonation | 38 + 33 |
| 9 | Reported Speech | 29 |
| 10 | Rhythm, Patterns & Informal Speech | 31 + 47 |
| 11 | Conditionals | 17 |

- **Decks:** embedded live from Canva, so an edit in Canva shows here with no deploy. Each deck must stay shared as "anyone with the link can view". Replace one in 🛡 Admin → Course Links, or in `js/cs-course.js`.
- **Ice Breakers:** eight interactive activities in a tab of their own (🧊 Ice Breakers), apart from the lessons: listed in `js/cs-course.js` (`icebreakers`), one page each in `activities/<name>/index.html`. They were copied from the `lshtraining.workers.dev` sites on 2026-12-30, so a change there does not reach this copy. They keep their own scores and nothing is recorded.
- **Course content:** `js/cs-course.js` (lessons, objectives, topics, decks). The engine calls a lesson a "day" in the code and in saved progress: never renumber one.
- **Graded pieces:** none yet. A lesson is complete when its decks are done. Adding a module of kind `practice` (`js/cs-practice.js`) brings back the Practice Lab, the scores and the pass mark.
- **Hosting:** Cloudflare Worker `communicationsmastery` (`wrangler.json`). Storage is the shared `LSH_KV` namespace under the `comm:` prefix. Secrets on the Worker: `MASTER_ADMIN_PASSWORD` and `PORTAL_SSO_SECRET` (the same value the Training Portal signs its tickets with). Without `MASTER_ADMIN_PASSWORD` the Worker is open to anyone, so never deploy a new copy without it.
- **The Portal side:** topic `FREE UPSKILL PROGRAMS`, id `comm`. The Worker follows the Portal's `COURSE-PROGRAMS.md`: a ticket for another program is refused, each ticket works once, and a trainee whose access is revoked is shut out.
- **Checks:** `.github/workflows/checks.yml` (site check, sign-in rules, Worker build, browser tests).
- **Deploys:** the repo is connected to the `communicationsmastery` Worker (Cloudflare Workers Builds): every push to `main` goes live by itself.

## 🧑‍💼 Staff edition (self-paced)

LSH staff take this same course from its Staff card on the LSH Training Portal: same site, nothing a trainer runs. The Portal's ticket names the topic `STAFF FREE UPSKILL PROGRAMS`; `worker.js` (`editionEnv`) then keeps their records under `commstaff:`, apart from the trainees', and `js/lsh-staff.js` opens every video, hides rankings, Batch Sheet, Presenter view and trainer feedback, and says staff / admin instead of trainee / trainer. Nothing changes for trainees and trainers. Checked by `.github/scripts/staff-records.mjs` and `staff-walk.cjs`.
