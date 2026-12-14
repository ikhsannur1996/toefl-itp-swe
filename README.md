# TOEFL ITP Structure & Written Expression Practice

A free, static web app for practicing **TOEFL ITP Section 2 (Structure and Written Expression)**.
It currently has **26 tests x 40 questions = 1040 unique questions**, with an English explanation for every question.

## Features

- **26 full-length tests.** Each one follows the real Section 2 layout: 15 Part A (Structure) questions and 25 Part B (Written Expression) questions. No question is repeated across tests.
- **Slightly harder than the real test.** Sentences are longer and more academic, and the distractors are plausible. Every question still has exactly one correct answer.
- **Balanced answer keys.** Correct answers are spread evenly across A–D in each part.
- **Explanations.** Every question names the grammar point it tests. Written Expression questions also show the correction.
- **Two modes.**
  - Practice Mode gives instant feedback after each question.
  - Timed Test Mode runs for 25 minutes, like the real section.
- **Score estimate.** Your Section 2 score is shown on the ITP scale (31–68).
- **Topic filter.** Practice one grammar point at a time, across 34 grammar categories.
- **Random order.** Questions can be shuffled within each part, and Part A always comes before Part B.
- **Saved progress.** Progress is kept in your browser's localStorage.
- **Works on any screen.** The layout adapts to desktop, tablet and phone browsers, with large tap targets on touch screens.
- **No setup.** There is no build step, backend or dependencies, and the app works offline.

## Tests

| # | Theme | # | Theme |
|---|---|---|---|
| 01 | Astronomy & Space | 14 | Mathematics & Computing |
| 02 | U.S. History & Government | 15 | Exploration & Geography |
| 03 | Biology | 16 | Theater, Dance & Film |
| 04 | Geology, Oceans & Weather | 17 | Sociology & Population |
| 05 | Art, Music & Literature | 18 | Crafts & Design |
| 06 | Economics, Business & Technology | 19 | Public Health |
| 07 | Anthropology, Archaeology & Linguistics | 20 | Insects, Microbes & Fungi |
| 08 | Medicine, Chemistry & Physics | 21 | Aviation & Flight |
| 09 | Architecture, Cities & Transportation | 22 | Photography, Printing & Books |
| 10 | Psychology, Education & Food | 23 | Rivers, Lakes & Water |
| 11 | Sports & Games | 24 | Festivals & Traditions |
| 12 | Journalism & Broadcasting | 25 | Clocks, Calendars & Measurement |
| 13 | Energy & Environment | 26 | Museums, Libraries & Archives |

## Run it locally

Open `index.html` in any modern browser (Chrome, Edge, Firefox or Safari). No internet connection is needed.

You can also serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to Vercel

This is a plain static site, so Vercel needs no build settings.

1. On vercel.com, choose **Add New → Project** and import this GitHub repository.
2. Leave **Framework Preset** as **Other**, and leave Build Command and Output Directory empty.
3. Click **Deploy**.

Every push to `main` will redeploy the site automatically.

## Project structure

```
index.html     Page layout
style.css      Styles
app.js         App logic: test selection, modes, scoring, filters, progress
questions.js   Question data (masterQuestions + testPackages)
```

## Adding more tests

All content lives in `questions.js`:

- `masterQuestions` is the list of every question. Each question has an `id` (for example `P26-S01`), a `part`, a `topic`, `options`, an `answer` index (0 = A … 3 = D) and an `explanation`.
  - Structure questions have a `question` with one `_______` blank.
  - Written Expression questions have `sentenceParts` (four underlined parts labeled A–D) and a `correction`.
- `testPackages` lists each test as `{ id, name, questionIds }`.

To add a test, append its 40 questions to `masterQuestions` and add a new entry to `testPackages`. The test count, the unique-question total and navigation all update automatically.

## Note on scoring

The Section 2 score uses a conversion table on the ITP scale of 31–68. It is an estimate, because each official ETS form is scaled slightly differently.

TOEFL and TOEFL ITP are registered trademarks of ETS. This project is not affiliated with or endorsed by ETS.
