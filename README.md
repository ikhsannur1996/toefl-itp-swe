# TOEFL ITP Structure & Written Expression Practice

A free, static web app for practicing **TOEFL ITP Section 2 (Structure and Written Expression)**.
It currently has **30 tests x 40 questions = 1200 unique questions**, with an English explanation for every question.

## Features

- **30 full-length tests.** Each one follows the real Section 2 layout: 15 Part A (Structure) questions and 25 Part B (Written Expression) questions. No question is repeated across tests.
- **Slightly harder than the real test.** Sentences are longer and more academic, and the distractors are plausible. Every question still has exactly one correct answer.
- **Balanced answer keys.** Correct answers are spread evenly across A–D in each part.
- **Step-by-step explanations.** Every question names the grammar point it tests. The full breakdown marks the subject, verb, object and tested part of the sentence, crosses out the extra words, then gives the rule, the trap, the corrected sentence and why each other option is wrong.
- **Two modes.**
  - Practice Mode gives instant feedback after each question.
  - Timed Test Mode runs for 25 minutes, like the real section.
- **Score estimate.** Your Section 2 score is shown on the ITP scale (31–68).
- **Wide variety of question types.** The bank uses 34 Structure types and 36 Written Expression types. Inside each test every question tests a different type, and each test has its own mix, so no two tests feel the same.
- **Topic filter.** Practice one grammar point at a time, across 63 grammar topics (matching Structure and Written Expression types share one topic).
- **Random order.** Questions can be shuffled within each part, and Part A always comes before Part B.
- **Home page at a glance.** A Continue card takes you back to the exact question you left, a summary shows tests done, your average score and questions to review, and every test is a card with its latest score or progress. Filter tests by Not started, In progress or Done.
- **Autosave.** Answers, flags and the timer are saved as you go, so closing the browser loses nothing.
- **Flag questions.** Flag any question to come back to it. The question map shows which questions are answered, flagged, correct or wrong.
- **Review after each test.** The results page shows your score, your Structure and Written Expression scores, the topics you missed, and a Retry wrong ones button. Questions you got wrong are collected so you can practice them again from Home.
- **Keyboard shortcuts on desktop.** Press A–D (or 1–4) to answer, the arrow keys to move, and F to flag.
- **Comfortable reading.** Dark mode and three text sizes, saved on your device.
- **Works on any screen.** The layout adapts to desktop, tablet and phone browsers, with large tap targets on touch screens.
- **No setup.** There is no build step, backend or dependencies, and the app works offline.

## Tests

| # | Theme | # | Theme |
|---|---|---|---|
| 01 | Astronomy & Space | 16 | Theater, Dance & Film |
| 02 | U.S. History & Government | 17 | Sociology & Population |
| 03 | Biology | 18 | Crafts & Design |
| 04 | Geology, Oceans & Weather | 19 | Public Health |
| 05 | Art, Music & Literature | 20 | Insects, Microbes & Fungi |
| 06 | Economics, Business & Technology | 21 | Aviation & Flight |
| 07 | Anthropology, Archaeology & Linguistics | 22 | Photography, Printing & Books |
| 08 | Medicine, Chemistry & Physics | 23 | Rivers, Lakes & Water |
| 09 | Architecture, Cities & Transportation | 24 | Festivals & Traditions |
| 10 | Psychology, Education & Food | 25 | Clocks, Calendars & Measurement |
| 11 | Sports & Games | 26 | Museums, Libraries & Archives |
| 12 | Journalism & Broadcasting | 27 | Maritime History & Navigation |
| 13 | Energy & Environment | 28 | Mail, Telegraph & Telephone |
| 14 | Mathematics & Computing | 29 | Bridges, Tunnels & Engineering |
| 15 | Exploration & Geography | 30 | Farming & Agriculture |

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
app.js         App logic: home, test cards, modes, autosave, flags, scoring, review
questions.js   Question data (masterQuestions + testPackages)
```

## Adding more tests

All content lives in `questions.js`:

- `masterQuestions` is the list of every question. Each question has an `id` (for example `P30-S01`), a `part`, a `topic` (the question type), a `qtype` code, `options`, an `answer` index (0 = A … 3 = D) and an `explanation`.
  - Structure questions have a `question` with one `_______` blank.
  - Written Expression questions have `sentenceParts` (four underlined parts labeled A–D) and a `correction`.
- `testPackages` lists each test as `{ id, name, questionIds }`.

To add a test, append its 40 questions to `masterQuestions` and add a new entry to `testPackages`. The test count, the unique-question total and navigation all update automatically.

## Note on scoring

The Section 2 score uses a conversion table on the ITP scale of 31–68. It is an estimate, because each official ETS form is scaled slightly differently.

TOEFL and TOEFL ITP are registered trademarks of ETS. This project is not affiliated with or endorsed by ETS.
