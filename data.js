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
 "check": {
  "questions": 3,
  "minutes": 5
 },
 "meta": {
  "source": "Masar-project-files-Version-3 (dataset, model, gap engine, report)",
  "gap_engine": "detect_gaps.py, gap line 0.60, heuristic blame"
 },
 "catalog": {
  "tracks": [
   {
    "id": "PRG",
    "name": "Programming & Data Structures",
    "skills": [
     "PRG_01",
     "PRG_02",
     "PRG_03",
     "PRG_04",
     "PRG_05",
     "PRG_06",
     "PRG_07",
     "PRG_08",
     "PRG_09",
     "PRG_10"
    ]
   },
   {
    "id": "DBS",
    "name": "Databases & SQL",
    "skills": [
     "DBS_01",
     "DBS_02",
     "DBS_03",
     "DBS_04",
     "DBS_05",
     "DBS_06"
    ]
   },
   {
    "id": "MTH",
    "name": "Math & Statistics",
    "skills": [
     "MTH_01",
     "MTH_02",
     "MTH_03",
     "MTH_04"
    ]
   },
   {
    "id": "AIM",
    "name": "AI & Machine Learning",
    "skills": [
     "AIM_01",
     "AIM_02",
     "AIM_03",
     "AIM_04",
     "AIM_05",
     "AIM_06"
    ]
   }
  ],
  "skills": [
   {
    "id": "PRG_01",
    "name": "Variables & Data Types",
    "track": "PRG"
   },
   {
    "id": "PRG_02",
    "name": "Operators & Boolean Logic",
    "track": "PRG"
   },
   {
    "id": "PRG_03",
    "name": "Conditional Statements (if/else)",
    "track": "PRG"
   },
   {
    "id": "PRG_04",
    "name": "Loops & Iteration (for/while)",
    "track": "PRG"
   },
   {
    "id": "PRG_05",
    "name": "Arrays & Lists",
    "track": "PRG"
   },
   {
    "id": "PRG_06",
    "name": "Functions, Scope & Parameters",
    "track": "PRG"
   },
   {
    "id": "PRG_07",
    "name": "Recursion & Call Stack",
    "track": "PRG"
   },
   {
    "id": "PRG_08",
    "name": "Object-Oriented Programming (OOP)",
    "track": "PRG"
   },
   {
    "id": "PRG_09",
    "name": "Complexity Analysis (Big-O)",
    "track": "PRG"
   },
   {
    "id": "PRG_10",
    "name": "Trees, Graphs & Traversals",
    "track": "PRG"
   },
   {
    "id": "DBS_01",
    "name": "Relational Model & ERD Basics",
    "track": "DBS"
   },
   {
    "id": "DBS_02",
    "name": "Database Normalization (1NF-3NF)",
    "track": "DBS"
   },
   {
    "id": "DBS_03",
    "name": "Basic SQL (SELECT, WHERE, ORDER)",
    "track": "DBS"
   },
   {
    "id": "DBS_04",
    "name": "Aggregations & Grouping",
    "track": "DBS"
   },
   {
    "id": "DBS_05",
    "name": "SQL Joins & Subqueries",
    "track": "DBS"
   },
   {
    "id": "DBS_06",
    "name": "Indexing & Query Optimization",
    "track": "DBS"
   },
   {
    "id": "MTH_01",
    "name": "Linear Algebra (Vectors & Matrices)",
    "track": "MTH"
   },
   {
    "id": "MTH_02",
    "name": "Descriptive Statistics & Distributions",
    "track": "MTH"
   },
   {
    "id": "MTH_03",
    "name": "Probability & Bayes Theorem",
    "track": "MTH"
   },
   {
    "id": "MTH_04",
    "name": "Calculus Basics (Gradients & Loss)",
    "track": "MTH"
   },
   {
    "id": "AIM_01",
    "name": "Data Cleaning & Preprocessing",
    "track": "AIM"
   },
   {
    "id": "AIM_02",
    "name": "Train/Test Split & Data Leakage",
    "track": "AIM"
   },
   {
    "id": "AIM_03",
    "name": "Supervised Learning (Reg. & Class.)",
    "track": "AIM"
   },
   {
    "id": "AIM_04",
    "name": "Model Evaluation Metrics",
    "track": "AIM"
   },
   {
    "id": "AIM_05",
    "name": "Overfitting, Underfitting & Tuning",
    "track": "AIM"
   },
   {
    "id": "AIM_06",
    "name": "Tree Ensembles (RF / XGBoost)",
    "track": "AIM"
   }
  ]
 }
};
