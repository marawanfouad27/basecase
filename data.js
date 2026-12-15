window.DATA = {
 "student": {
  "id": "S021",
  "skills_assessed": 13,
  "skills_total": 26,
  "questions": 49,
  "sittings": 4,
  "mean_mastery": 0.68,
  "gap_count": 6,
  "accuracy_pct": 65,
  "first": "2026-10-09",
  "last": "2026-11-05",
  "gap_line": 0.6,
  "rmse": 0.097
 },
 "tracks": {
  "PRG": "Programming & Data Structures",
  "DBS": "Databases & SQL",
  "MTH": "Math & Statistics",
  "AIM": "AI & Machine Learning"
 },
 "skills": [
  {
   "skill": "AIM_02",
   "name": "Train/Test Split & Data Leakage",
   "track": "AIM",
   "level": 2,
   "mastery": 0.2783,
   "gap": true
  },
  {
   "skill": "PRG_05",
   "name": "Arrays & Lists",
   "track": "PRG",
   "level": 2,
   "mastery": 0.439,
   "gap": true
  },
  {
   "skill": "DBS_02",
   "name": "Database Normalization (1NF-3NF)",
   "track": "DBS",
   "level": 2,
   "mastery": 0.5364,
   "gap": true
  },
  {
   "skill": "PRG_04",
   "name": "Loops & Iteration (for/while)",
   "track": "PRG",
   "level": 2,
   "mastery": 0.5423,
   "gap": true
  },
  {
   "skill": "MTH_03",
   "name": "Probability & Bayes Theorem",
   "track": "MTH",
   "level": 2,
   "mastery": 0.5867,
   "gap": true
  },
  {
   "skill": "AIM_01",
   "name": "Data Cleaning & Preprocessing",
   "track": "AIM",
   "level": 2,
   "mastery": 0.5894,
   "gap": true
  },
  {
   "skill": "MTH_01",
   "name": "Linear Algebra (Vectors & Matrices)",
   "track": "MTH",
   "level": 1,
   "mastery": 0.6168,
   "gap": false
  },
  {
   "skill": "PRG_02",
   "name": "Operators & Boolean Logic",
   "track": "PRG",
   "level": 1,
   "mastery": 0.8297,
   "gap": false
  },
  {
   "skill": "DBS_03",
   "name": "Basic SQL (SELECT, WHERE, ORDER)",
   "track": "DBS",
   "level": 2,
   "mastery": 0.8367,
   "gap": false
  },
  {
   "skill": "PRG_03",
   "name": "Conditional Statements (if/else)",
   "track": "PRG",
   "level": 2,
   "mastery": 0.8462,
   "gap": false
  },
  {
   "skill": "MTH_02",
   "name": "Descriptive Statistics & Distributions",
   "track": "MTH",
   "level": 1,
   "mastery": 0.8898,
   "gap": false
  },
  {
   "skill": "DBS_01",
   "name": "Relational Model & ERD Basics",
   "track": "DBS",
   "level": 1,
   "mastery": 0.9085,
   "gap": false
  },
  {
   "skill": "PRG_01",
   "name": "Variables & Data Types",
   "track": "PRG",
   "level": 1,
   "mastery": 0.9273,
   "gap": false
  }
 ],
 "gaps": [
  {
   "skill": "PRG_04",
   "name": "Loops & Iteration (for/while)",
   "track": "PRG",
   "level": 2,
   "mastery": 0.5423,
   "rank": 1,
   "focus": "Off-by-one: does not track the counter's value in the last iteration, so the loop runs forever or stops one iteration short.",
   "cause": null,
   "action": "Prints the counter's value on every iteration of a for loop, then repeats it after changing the start and the end."
  },
  {
   "skill": "PRG_05",
   "name": "Arrays & Lists",
   "track": "PRG",
   "level": 2,
   "mastery": 0.439,
   "rank": 2,
   "focus": "Starts the index at 1, confuses the index with the value, or walks the array by value instead of by index.",
   "cause": {
    "skill": "PRG_04",
    "name": "Loops & Iteration (for/while)",
    "mastery": 0.5423
   },
   "action": "An array of 6 elements: writes (index, value) pairs, then swaps two elements and writes the result."
  },
  {
   "skill": "AIM_01",
   "name": "Data Cleaning & Preprocessing",
   "track": "AIM",
   "level": 2,
   "mastery": 0.5894,
   "rank": 3,
   "focus": "Drops missing rows without asking why, and treats every outlier as an error.",
   "cause": {
    "skill": "PRG_05",
    "name": "Arrays & Lists",
    "mastery": 0.439
   },
   "action": "A table of 10 rows with 3 problems: decides for each row (drop / impute / keep) and writes the reason."
  },
  {
   "skill": "AIM_02",
   "name": "Train/Test Split & Data Leakage",
   "track": "AIM",
   "level": 2,
   "mastery": 0.2783,
   "rank": 4,
   "focus": "Data leakage: normalises or imputes before the split, or leaves duplicate rows across train and test.",
   "cause": {
    "skill": "AIM_01",
    "name": "Data Cleaning & Preprocessing",
    "mastery": 0.5894
   },
   "action": "Puts the preprocessing steps in the right order, and marks exactly where the split belongs and why there."
  },
  {
   "skill": "DBS_02",
   "name": "Database Normalization (1NF-3NF)",
   "track": "DBS",
   "level": 2,
   "mastery": 0.5364,
   "rank": 5,
   "focus": "Leaves repeating groups inside a table, and does not see the update conflict they cause.",
   "cause": null,
   "action": "Takes an unnormalised table, splits it up to 3NF, and names the conflict that disappeared after the split."
  },
  {
   "skill": "MTH_03",
   "name": "Probability & Bayes Theorem",
   "track": "MTH",
   "level": 2,
   "mastery": 0.5867,
   "rank": 6,
   "focus": "Falls into base-rate neglect: reads P(A|B) as if it were P(B|A).",
   "cause": null,
   "action": "A table of 100 people: counts the probability in both directions and writes the difference between them in numbers."
  }
 ],
 "step": {
  "why": "Three of your six gaps sit above it: Arrays & Lists 0.44, Data Cleaning & Preprocessing 0.59, Train/Test Split & Data Leakage 0.28.",
  "blocks_on": 3
 },
 "chain": [
  {
   "skill": "PRG_04",
   "name": "Loops & Iteration (for/while)",
   "mastery": 0.5423,
   "sits_on": null
  },
  {
   "skill": "PRG_05",
   "name": "Arrays & Lists",
   "mastery": 0.439,
   "sits_on": "PRG_04"
  },
  {
   "skill": "AIM_01",
   "name": "Data Cleaning & Preprocessing",
   "mastery": 0.5894,
   "sits_on": "PRG_05"
  },
  {
   "skill": "AIM_02",
   "name": "Train/Test Split & Data Leakage",
   "mastery": 0.2783,
   "sits_on": "AIM_01"
  }
 ],
 "roots": [
  {
   "skill": "PRG_01",
   "name": "Variables & Data Types",
   "mastery": 0.9273
  },
  {
   "skill": "PRG_03",
   "name": "Conditional Statements (if/else)",
   "mastery": 0.8462
  }
 ],
 "outside": [
  {
   "skill": "DBS_02",
   "name": "Database Normalization (1NF-3NF)",
   "mastery": 0.5364
  },
  {
   "skill": "MTH_03",
   "name": "Probability & Bayes Theorem",
   "mastery": 0.5867
  }
 ],
 "chain_note": "Nothing behind Loops is below the line: Variables & Data Types sits at 0.93 and Conditional Statements (if/else) at 0.85. So the chain starts here, and every skill below it sits on the one above.",
 "outside_note": "Outside this chain: Database Normalization (1NF-3NF) 0.54 and Probability & Bayes Theorem 0.59 are gaps too, and neither has anything below it under the line.",
 "start_why": "The chain starts here: three of your six gaps sit above it, and nothing behind it is under the line.",
 "bank": {
  "questions": 6,
  "minutes": 12
 },
 "check": {
  "questions": 3,
  "minutes": 5
 },
 "questions": [
  {
   "id": "PRG_04_Q1",
   "skill": "PRG_04",
   "level": 2,
   "difficulty_b": -0.18,
   "expected_sec": 93,
   "stem": "A for loop counts from 0.",
   "code": "for i in range(3):\n    print(i)",
   "prompt": "What does it print?",
   "options": [
    {
     "text": "0 1 2",
     "correct": true,
     "why": "range(3) gives 0, 1 and 2: it starts at 0 and stops before 3."
    },
    {
     "text": "1 2 3",
     "correct": false,
     "why": "You started the counter at 1. range(3) starts at 0, so the first value printed is 0."
    },
    {
     "text": "0 1 2 3",
     "correct": false,
     "why": "You counted the stop value in. range(3) stops before 3, so 3 is never printed."
    },
    {
     "text": "0 1",
     "correct": false,
     "why": "You stopped one early. The loop runs three times: 0, 1 and 2."
    }
   ]
  },
  {
   "id": "PRG_04_Q2",
   "skill": "PRG_04",
   "level": 2,
   "difficulty_b": -0.1,
   "expected_sec": 103,
   "stem": "Same loop, with a start and an end.",
   "code": "for i in range(1, 5):\n    print(i)",
   "prompt": "How many lines does it print, and what is the last one?",
   "options": [
    {
     "text": "4 lines, the last is 4",
     "correct": true,
     "why": "range(1, 5) starts at 1 and stops before 5, so it prints 1, 2, 3, 4."
    },
    {
     "text": "5 lines, the last is 5",
     "correct": false,
     "why": "You counted the stop value in. The second number is where it stops, not a value it prints."
    },
    {
     "text": "4 lines, the last is 5",
     "correct": false,
     "why": "Four lines is right, but the last value is 4: the loop stops before 5."
    },
    {
     "text": "3 lines, the last is 3",
     "correct": false,
     "why": "You dropped one at each end. It starts at 1 and runs to 4: four lines."
    }
   ]
  },
  {
   "id": "PRG_04_Q3",
   "skill": "PRG_04",
   "level": 2,
   "difficulty_b": -0.02,
   "expected_sec": 112,
   "stem": "The counter is used inside the loop.",
   "code": "total = 0\nfor i in range(4):\n    total = total + i\nprint(total)",
   "prompt": "What does it print?",
   "options": [
    {
     "text": "6",
     "correct": true,
     "why": "The loop runs for i = 0, 1, 2, 3, so total is 0 + 1 + 2 + 3 = 6."
    },
    {
     "text": "10",
     "correct": false,
     "why": "You added 4 as well. range(4) stops before 4, so the last value of i is 3."
    },
    {
     "text": "3",
     "correct": false,
     "why": "You left out the first pass. i = 0 adds nothing, but 1, 2 and 3 still add up to 6."
    },
    {
     "text": "4",
     "correct": false,
     "why": "That is the number of passes, not the sum of the counter."
    }
   ]
  }
 ],
 "meta": {
  "source": "Masar-project-files-Version-3 (dataset, model, gap engine, report)",
  "gap_engine": "detect_gaps.py, gap line 0.60, heuristic blame"
 }
};
