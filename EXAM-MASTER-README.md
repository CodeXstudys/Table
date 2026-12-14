# Exam Master upgrade: notes

New files: exam-data.js (notes, 66 authored questions, flashcards, syllabus text), exam.js (tab logic), this README.
Changed: periodic-table.html (loads the 2 scripts; fixed Bohr model drawing an empty 5th shell for Pd), service-worker.js (cache v19, new files cached, network-first for new scripts).

Question bank: 66 authored + 96 generated from element data (config/position, unpaired electrons) = 162, all labelled ORIGINAL PRACTICE or GENERATED. The older NCERT Prep tab adds 31 more.
PYQs: 0 verified PYQs are bundled. Import your own verified JSON in the NCERT Prep > PYQs tab.
NCERT: chapter/section titles only; page and line references are pending verification. Nothing is quoted from NCERT.
Exam formats: NEET (180 MCQ, +4/-1, 3 h) is from secondary sources; JEE Main / Advanced marking is illustrative. Confirm on the official brochures.

Deploy (Cloudflare Pages): upload the folder as-is, no build command, output directory = root. Open /periodic-table.html (vercel.json rewrites do not apply there).
Deploy (Vercel): import the folder as a static project, no build; vercel.json provides /periodic-table.


PeriodicLab tab removed (lab.js, lab-app.js, lab-app.css deleted); its features now live natively in games.js, courses.js and table-plus.js.


Games + Courses (native tabs): games.js adds a "Games" tab (7 games: 60s Speed Duel, Elemle, Trick Flip Match, Table Builder, Bucket Sorter Rush, Trend Ladder, Orbital Forge). courses.js adds a "Courses" tab (2 step-by-step chapters, 18 lessons, a check question per lesson, charts drawn from the table's own element data, spin-only magnetic moment calculator). Both are original code that reuse the table's data (E, MN, cfg, pos); nothing is copied from the PeriodicLab bundle. Progress keys: codex-games-v1, codex-courses-v1. Course text is original revision notes, not official NCERT; verify before exams. Service worker cache is now v21.


Table Plus (table-plus.js): Speaker (Web Speech API, en-IN voice preferred; element drawer has Speak/Trick/Stop, toolbar Read speaks the visible elements in order), Cards / Full Table view, Hinglish / English toggle (key codex-lang-v1; affects Table Plus controls and speaker text only), Filter (block + group) and Heatmap (Slater Z_eff computed from the electron configuration, plus radius, IE, EN, density, melting and boiling point from the table data). Speaker voices depend on the device/browser. Service worker cache v22.


Navbars (navbars.js): bottom navbar = Table | Lab | Profile. Table = top navbar with all 9 tabs (Table, Tricks, NEET/JEE Quiz, Review, Memory, NCERT Prep, Exam Master, Games, Courses) + toolbar (Filter, Heatmap, Full Table, Read, Language). Lab = a menu screen of 8 cards (Tricks ... Courses); nothing opens until tapped, and "Back to Lab" returns to the menu. Profile = profile dashboard (profile.js is loaded on this page; Table Plus classes were renamed cx- -> tp- to stop clashing with profile.js's .cx-bar progress bar, which had squashed the toolbar to 8px).
Table Plus view: default is Small Table (cards, PeriodicLab style, 5 per row on phones, category colour bar); the Full Table button switches to the 18-column table and back. Choice is remembered (tp-view-v1). Service worker cache v23.
Lab menu also has two Open buttons at the top: Small Table (opens the Table tab in cards view) and Full Table (opens the 18-column table).
Each Lab tool card also has its own Open button.
