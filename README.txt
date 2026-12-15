BASECASE - 520-question practice preview

HOW TO OPEN
Double-click index.html. Nothing to install, no server, no internet needed.
Works in Chrome, Edge, Firefox or Safari.

THE FLOW
Start        choose a track, then a skill, or view the separate sample result
Question     three practice questions for one skill, with immediate feedback
Result       a fixed example of a learning-gap result and its recommendation
Gap detail   the example gap and its prerequisite chain
Report       the sample student’s skill estimates, including all six example gaps

WHAT IS CLICKABLE
Open a track on the main screen and select a skill to start. The Back to main
screen button above each question discards that attempt. Choose a skill again
to start a fresh round. The sample result, gap detail and full report can also
be opened without answering any practice questions.

THE DATA
Every number is student S021 from the shipped project files: mean mastery 0.68,
6 gaps, 49 questions over 4 sittings, 65% correct, and the mastery of all thirteen
skills the student has touched.

The chain is the one the engine ranks first. Loops & Iteration (PRG_04) is at 0.54
with three of the six gaps above it, and nothing behind it is below the 0.60 line,
so it is the top of the chain. Under it, each gap names the one it sits on:
Arrays & Lists 0.44 sits on PRG_04, Data Cleaning & Preprocessing 0.59 sits on
PRG_05, Train/Test Split & Data Leakage 0.28 sits on AIM_01. The other two gaps,
Database Normalization 0.54 and Probability & Bayes 0.59, sit outside the chain.

Focus and Action text come from remediation.csv; the chain, the blame and the
ranking come from student_gaps.csv and student_action_plans.json; the
prerequisites come from curriculum_map.json.

THE QUESTIONS
The bank contains 520 questions: 20 for each of the 26 existing skills.
The demo practice questions are authored to match the Basecase curriculum
map and its remediation materials. DEMO question IDs are local labels, not
question IDs or calibrated items from the trained model.

A round contains three randomly selected questions from one skill. The same
question never appears twice in a round. The interface skips the previous
round’s three items for that skill in the same visit, using session storage
when the browser allows it and in-page memory otherwise. Answers show feedback
only, are not saved, and do not affect the sample metrics or recommendation.

FILES
index.html       the five screens
styles.css       layout and appearance
app.js           topic selection, sampling, screen switching and feedback
data.js          the project’s skill catalog and separate sample report data
practice-*.js    the authored practice banks, grouped by track
lattice.svg      the prerequisite graph used as the background texture

THE BACKGROUND
The lines behind the content are the project's own prerequisite graph: the 26
skills as nodes and the 42 edges between them, drawn at low opacity so they never
compete with the text. On the reading-heavy screens (gap detail, report) the
graph is quieter and sits below the text rather than behind it.
