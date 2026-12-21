import type { CodeXRayLine, BugEntry, QuizQuestion } from './curriculum';

export interface SqlLesson {
  slug: string;
  module: string;
  moduleNum: number;
  lessonNum: number;
  title: string;
  duration: string;
  summary: string;
  concepts: { heading: string; body: string }[];
  glossaryIds: string[];
  codeTitle: string;
  codeXRay: CodeXRayLine[];
  expectedOutput: string;
  showJoinVisualizer?: boolean;
  tryIt: {
    task: string;
    starter: string;
    solution: string;
    note: string;
  };
  quiz: QuizQuestion[];
  bugs: BugEntry[];
  cs50sqlTag: string;
}

export const SQL_MODULES = [
  { num: 1, title: 'Module 1 · Querying Basics', range: 'Lessons 1–3' },
  { num: 2, title: 'Module 2 · Relating Tables (JOINs)', range: 'Lessons 4–6' },
  { num: 3, title: 'Module 3 · Summaries & Analytics', range: 'Lessons 7–9' },
  { num: 4, title: 'Module 4 · Real-World Database Craft', range: 'Lessons 10–12' },
];

export const SQL_LESSONS: SqlLesson[] = [
  // MODULE 1
  {
    slug: 'sql-01-select-from',
    module: 'Module 1 · Querying Basics',
    moduleNum: 1,
    lessonNum: 1,
    title: 'SELECT, FROM, LIMIT & Reading Tables',
    duration: '12 min',
    summary: 'Ask your first real database question cleanly — without pulling millions of accidental rows.',
    concepts: [
      {
        heading: 'How a SQL database stores information',
        body: 'A relational **database** stores data inside **tables** — just like clean Excel sheets where every row is one record (e.g., one student) and every column is one fact (`id`, `name`, `city`).',
      },
      {
        heading: 'Why pros avoid SELECT * on giant tables',
        body: '`SELECT *` grabs every single column. On a tiny learning table that’s fine, but on production tables with 50 columns and millions of rows, pick exact column names and add `LIMIT` while exploring.',
      },
    ],
    glossaryIds: ['sql', 'database', 'primary-key'],
    codeTitle: 'first_query.sql — inspect only what you need',
    codeXRay: [
      { code: 'SELECT name, city', explain: 'Chooses only the 2 columns we actually want to display.', state: '2 columns picked' },
      { code: 'FROM students', explain: 'Names the table where those rows live.', state: 'table = students' },
      { code: 'LIMIT 5;', explain: 'Safety brake! Stops after 5 rows; semicolon `;` finishes the SQL statement.', state: 'max 5 rows' },
    ],
    expectedOutput: 'name   | city\n-------+------\nAsha   | Patna\nRohan  | Delhi\nMaya   | Pune',
    tryIt: {
      task: 'Select `title` and `duration` from the `courses` table, returning at most 10 rows.',
      starter: 'SELECT ___, ___\nFROM ___\nLIMIT ___;',
      solution: 'SELECT title, duration\nFROM courses\nLIMIT 10;',
      note: 'SQL keywords are case-insensitive, but UPPERCASE (`SELECT`, `FROM`) makes queries dramatically easier to scan.',
    },
    quiz: [
      {
        q: 'Which clause stops a query from dumping 5,000,000 rows while you are just previewing a table?',
        options: ['STOP 5', 'LIMIT 5', 'CUT 5'],
        correct: 1,
        explanation: '`LIMIT 5` returns at most the first 5 rows in SQLite and PostgreSQL.',
      },
    ],
    bugs: [
      { error: 'no such table: student', cause: 'Singular typo (`student`) when the real table is plural (`students`).', fix: 'List exact table names first (`.tables` in SQLite, `\\dt` in Postgres).' },
    ],
    cs50sqlTag: 'CS50SQL Week 0 · Querying',
  },
  {
    slug: 'sql-02-where-filtering',
    module: 'Module 1 · Querying Basics',
    moduleNum: 1,
    lessonNum: 2,
    title: 'WHERE, AND/OR, IN, LIKE & NULL Logic',
    duration: '15 min',
    summary: 'Filter exact rows safely — including the #1 SQL trap where `= NULL` silently returns zero rows.',
    concepts: [
      {
        heading: 'Filtering rows with WHERE',
        body: '`WHERE` tests every row and keeps only rows where your condition is **True**. Combine filters using `AND`, `OR`, `IN (...)`, `BETWEEN`, and pattern matching with `LIKE` (`%` means any characters).',
      },
      {
        heading: 'The #1 NULL Trap',
        body: 'In SQL, **`NULL`** means *missing or unknown* — NOT zero and NOT empty text. Because "unknown equals unknown" is unknown, `WHERE course_id = NULL` **always returns 0 rows**! Always write `IS NULL` or `IS NOT NULL`.',
      },
    ],
    glossaryIds: ['sql', 'null', 'boolean'],
    codeTitle: 'filter_students.sql — parentheses + IS NULL',
    codeXRay: [
      { code: 'SELECT name, score, city', explain: 'Returns only needed columns.', state: '3 cols' },
      { code: 'FROM students', explain: 'Source table.', state: 'scanning table' },
      { code: "WHERE (city = 'Patna' OR city = 'Delhi')", explain: 'Parentheses force OR to group together BEFORE AND!', state: 'city matched' },
      { code: '  AND score >= 70', explain: 'Filters out scores below 70.', state: 'high scores' },
      { code: '  AND email IS NOT NULL;', explain: 'Correct way to exclude missing emails (never `!= NULL`).', state: 'NULLs removed' },
    ],
    expectedOutput: 'name   | score | city\n-------+-------+------\nAsha   | 91    | Patna\nRohan  | 78    | Delhi',
    tryIt: {
      task: 'Find all students whose `course_id` is missing (`NULL`) using the right SQL keyword.',
      starter: 'SELECT name\nFROM students\nWHERE course_id ___;',
      solution: 'SELECT name\nFROM students\nWHERE course_id IS NULL;',
      note: 'Single quotes `\'text\'` are for string values in standard SQL — double quotes are for identifiers.',
    },
    quiz: [
      {
        q: 'Why does `SELECT * FROM students WHERE phone = NULL;` return 0 rows even when 50 phones are missing?',
        options: ['SQLite deletes NULL rows', 'NULL means unknown, so `=` cannot match it — you must use `IS NULL`', 'You must write `== NULL`'],
        correct: 1,
        explanation: 'Use `IS NULL` or `IS NOT NULL` whenever testing for missing values in SQL.',
      },
    ],
    bugs: [
      { error: 'Unexpected extra rows when mixing AND + OR', cause: '`AND` binds tighter than `OR`, breaking your intended logic.', fix: 'Always wrap `OR` branches inside parentheses: `(a OR b) AND c`.' },
    ],
    cs50sqlTag: 'CS50SQL Week 0 · Filtering',
  },
  {
    slug: 'sql-03-order-distinct-alias',
    module: 'Module 1 · Querying Basics',
    moduleNum: 1,
    lessonNum: 3,
    title: 'ORDER BY, DISTINCT & Clean Aliases (AS)',
    duration: '12 min',
    summary: 'Sort leaderboards cleanly, strip duplicate entries, and rename output columns for human reports.',
    concepts: [
      {
        heading: 'Deterministic sorting',
        body: 'SQL databases do NOT guarantee row order unless you explicitly write `ORDER BY`. Add `ASC` (smallest first, default) or `DESC` (largest first — great for top-10 leaderboards!).',
      },
      {
        heading: 'Unique lists with DISTINCT',
        body: '`SELECT DISTINCT city FROM students;` returns each unique city once — identical in spirit to a Python `set`.',
      },
    ],
    glossaryIds: ['sql', 'tuple'],
    codeTitle: 'top_scores.sql — readable report output',
    codeXRay: [
      { code: 'SELECT name AS learner, score AS points', explain: 'Aliases (`AS`) give friendly column titles in the result.', state: 'renamed cols' },
      { code: 'FROM students', explain: 'Reads from students table.', state: 'source' },
      { code: 'ORDER BY score DESC, name ASC', explain: 'Highest score first; breaks ties alphabetically by name!', state: 'sorted cleanly' },
      { code: 'LIMIT 3;', explain: 'Returns just the top 3 podium results.', state: 'top 3' },
    ],
    expectedOutput: 'learner | points\n--------+-------\nAsha    | 95\nKabir   | 91\nRohan   | 84',
    tryIt: {
      task: 'List every unique `city` in `students` sorted alphabetically A → Z.',
      starter: 'SELECT ___ city\nFROM students\nORDER BY city ___;',
      solution: 'SELECT DISTINCT city\nFROM students\nORDER BY city ASC;',
      note: 'Combine `DISTINCT` + `ORDER BY` to populate clean UI dropdown filters!',
    },
    quiz: [
      {
        q: 'Which keyword sorts rows from highest score down to lowest score?',
        options: ['SORT HIGH', 'ORDER BY score DESC', 'ORDER BY score ASC'],
        correct: 1,
        explanation: '`DESC` means descending (largest → smallest).',
      },
    ],
    bugs: [
      { error: 'Rows jump into random order after updating a row', cause: 'Relying on insertion order without `ORDER BY`.', fix: 'Always add an explicit `ORDER BY` whenever order matters to your UI or tests.' },
    ],
    cs50sqlTag: 'CS50SQL Week 0 · Sorting',
  },

  // MODULE 2: JOINS (WITH LIVE INTERACTIVE MATCHER!)
  {
    slug: 'sql-04-keys-normalization',
    module: 'Module 2 · Relating Tables (JOINs)',
    moduleNum: 2,
    lessonNum: 4,
    title: 'Primary Keys, Foreign Keys & Why We Split Tables',
    duration: '14 min',
    summary: 'Design clean tables once so updates never create conflicting duplicates across thousands of rows.',
    concepts: [
      {
        heading: 'Why not put everything in one giant spreadsheet?',
        body: 'If you repeat `"Python Mastery"` on 10,000 student rows and rename the course later, updating 9,999 rows leaves 1 broken typo! Splitting into `students` and `courses` stores each fact **once**.',
      },
      {
        heading: 'The Key Contract',
        body: 'A **Primary Key** (`courses.id`) uniquely identifies one row. A **Foreign Key** (`students.course_id`) references that Primary Key to link the two tables safely.',
      },
    ],
    glossaryIds: ['primary-key', 'sql', 'database'],
    codeTitle: 'schema.sql — connecting two clean tables',
    codeXRay: [
      { code: 'CREATE TABLE courses (', explain: 'Defines the parent lookup table.', state: 'table 1' },
      { code: '  id INTEGER PRIMARY KEY,', explain: 'Guaranteed unique ID for every course.', state: 'PK enforced' },
      { code: '  title TEXT NOT NULL UNIQUE', explain: 'No blank or duplicate course names allowed.', state: 'clean rules' },
      { code: ');', explain: 'Closes courses definition.', state: 'done' },
      { code: 'CREATE TABLE students (', explain: 'Defines the child table holding enrollments.', state: 'table 2' },
      { code: '  id INTEGER PRIMARY KEY, name TEXT NOT NULL,', explain: 'Each student gets a unique ID + mandatory name.', state: 'PK enforced' },
      { code: '  course_id INTEGER REFERENCES courses(id)', explain: 'Foreign Key ensures no student points at a fake course ID!', state: 'FK linked' },
      { code: ');', explain: 'Closes students definition.', state: 'relational ready' },
    ],
    expectedOutput: 'Tables created: courses, students (FK integrity active)',
    tryIt: {
      task: 'Identify which column is the Primary Key and which is the Foreign Key in `orders(order_id, customer_id, total)`.',
      starter: 'Primary Key = ___\nForeign Key = ___',
      solution: 'Primary Key = order_id\nForeign Key = customer_id (references customers.id)',
      note: 'One customer can place many orders — a classic One-to-Many (1:N) relationship!',
    },
    quiz: [
      {
        q: 'What does a Foreign Key prevent?',
        options: ['Sorting rows alphabetically', 'Inserting a row referencing a parent ID that does not exist (orphan records)', 'Using `SELECT` queries'],
        correct: 1,
        explanation: 'Foreign keys protect referential integrity automatically at the database level.',
      },
    ],
    bugs: [
      { error: 'FOREIGN KEY constraint failed', cause: 'Tried inserting a `course_id` (like `999`) that does not exist in `courses`.', fix: 'Insert the parent row first, or pass `NULL` if optional.' },
    ],
    cs50sqlTag: 'CS50SQL Week 1 & 2 · Relating & Designing',
  },
  {
    slug: 'sql-05-inner-left-join',
    module: 'Module 2 · Relating Tables (JOINs)',
    moduleNum: 2,
    lessonNum: 5,
    title: 'INNER JOIN vs. LEFT JOIN (Live Interactive Matcher)',
    duration: '18 min',
    summary: 'Watch real rows match, vanish, or fill with NULL live — the single most asked SQL interview topic.',
    concepts: [
      {
        heading: 'INNER vs. LEFT in one crystal rule',
        body: 'An **`INNER JOIN`** returns **only matching pairs** (if a student has no course, they disappear!). A **`LEFT JOIN`** keeps **100% of rows from the left table** and fills missing right-table columns with **`NULL`**.',
      },
      {
        heading: 'Always alias tables cleanly',
        body: 'Give short clear aliases (`students s`, `courses c`) and prefix every column (`s.name`, `c.title`) so SQL never complains about ambiguous `id` columns.',
      },
    ],
    glossaryIds: ['join', 'primary-key', 'null', 'sql'],
    codeTitle: 'join_demo.sql — compare INNER and LEFT live below',
    codeXRay: [
      { code: 'SELECT s.name, c.title', explain: 'Prefixes columns with aliases so zero ambiguity.', state: 'clean select' },
      { code: 'FROM students s', explain: '`students` is the LEFT table.', state: '4 rows in left' },
      { code: 'LEFT JOIN courses c', explain: 'Preserves Maya even though her course_id is NULL!', state: 'keeps unmatched' },
      { code: '  ON s.course_id = c.id;', explain: 'Pairs rows wherever keys match.', state: '4 rows out' },
    ],
    expectedOutput: 'Asha | Python Mastery\nRohan | SQL & Databases\nMaya | NULL\nKabir | Python Mastery',
    showJoinVisualizer: true,
    tryIt: {
      task: 'Find ONLY students who have **NOT** enrolled in any course using `LEFT JOIN` + `WHERE c.id IS NULL` (the anti-join pattern!).',
      starter: 'SELECT s.name\nFROM students s\nLEFT JOIN courses c ON s.course_id = c.id\nWHERE ___;',
      solution: 'SELECT s.name\nFROM students s\nLEFT JOIN courses c ON s.course_id = c.id\nWHERE c.id IS NULL;',
      note: 'This exact anti-join finds inactive users, unpaid invoices, and missing data in FDE audits daily!',
    },
    quiz: [
      {
        q: 'Maya has `course_id = NULL`. Does she appear in `students s INNER JOIN courses c ON s.course_id = c.id`?',
        options: ['Yes, with NULL title', 'No — INNER JOIN drops unmatched rows', 'Causes a syntax error'],
        correct: 1,
        explanation: 'Switch to `LEFT JOIN` whenever unmatched left-side rows must remain visible.',
      },
    ],
    bugs: [
      { error: 'WHERE c.active = 1 accidentally turned my LEFT JOIN into an INNER JOIN!', cause: 'Filtering on a right-table column inside `WHERE` discards the `NULL` rows!', fix: 'Move right-table filter into the `ON` clause: `ON s.course_id = c.id AND c.active = 1`.' },
    ],
    cs50sqlTag: 'CS50SQL Week 1 · JOINs',
  },
  {
    slug: 'sql-06-right-full-cross-self',
    module: 'Module 2 · Relating Tables (JOINs)',
    moduleNum: 2,
    lessonNum: 6,
    title: 'RIGHT, FULL OUTER, CROSS & SELF JOINs',
    duration: '16 min',
    summary: 'Complete the full JOIN family — including joining a table to itself for employee-manager trees.',
    concepts: [
      {
        heading: 'RIGHT, FULL OUTER & CROSS',
        body: '**`RIGHT JOIN`** preserves every row from the right table. **`FULL OUTER JOIN`** keeps all rows from *both* tables. **`CROSS JOIN`** pairs every row with every other row (watch out for row-count explosions: 1,000 × 1,000 = 1,000,000 rows!).',
      },
      {
        heading: 'What is a SELF JOIN?',
        body: 'Joining a table to **itself** using two different aliases — e.g., `employees e LEFT JOIN employees m ON e.manager_id = m.id` to display every employee alongside their manager’s name!',
      },
      {
        heading: 'Worked Lab: The Silent JOIN Fan-Out Trap ($100 → $200!)',
        body: 'Suppose `orders` has 1 row `(order_id=1, total=100)` and `payments` has 2 partial rows `(order_id=1, amt=60)` and `(order_id=1, amt=40)`. Joining directly **duplicates** order #1 into 2 rows — so `SUM(o.total)` silently reports **`200`** instead of **`100`**! **Exact Fix:** Pre-aggregate the child table inside a CTE *first* (`WITH pay AS (SELECT order_id, SUM(amt) AS paid FROM payments GROUP BY order_id)`), **then** `LEFT JOIN` to `orders`. Always compare `SUM(total)` before and after every JOIN!',
      },
    ],
    glossaryIds: ['join', 'null', 'sql'],
    codeTitle: 'self_join.sql — employee & manager names',
    codeXRay: [
      { code: 'SELECT e.name AS employee, m.name AS manager', explain: 'Pulls two human names out of one `employees` table.', state: 'self alias' },
      { code: 'FROM employees e', explain: 'First copy represents the employee.', state: 'copy 1 = e' },
      { code: 'LEFT JOIN employees m', explain: 'LEFT keeps the CEO too (whose manager_id is NULL).', state: 'copy 2 = m' },
      { code: '  ON e.manager_id = m.id;', explain: 'Matches each person’s manager_id back to another row’s id.', state: 'org tree built' },
    ],
    expectedOutput: 'employee | manager\n---------+--------\nAsha     | NULL (CEO)\nRohan    | Asha',
    showJoinVisualizer: true,
    tryIt: {
      task: 'Switch the live visualizer above to `FULL OUTER` and verify both `Maya | NULL` AND `NULL | Rust Systems` appear.',
      starter: 'SELECT s.name, c.title\nFROM students s\nFULL OUTER JOIN courses c ON s.course_id = c.id;',
      solution: 'SELECT s.name, c.title\nFROM students s\nFULL OUTER JOIN courses c ON s.course_id = c.id;',
      note: 'Remember older SQLite versions lacked RIGHT/FULL OUTER — modern SQLite 3.39+ and PostgreSQL support all of them!',
    },
    quiz: [
      {
        q: 'Which JOIN pairs every row of a 50-row table with every row of a 20-row table (1,000 rows total)?',
        options: ['INNER JOIN', 'CROSS JOIN', 'SELF JOIN'],
        correct: 1,
        explanation: 'CROSS JOIN creates a Cartesian product (`50 × 20 = 1,000`).',
      },
    ],
    bugs: [
      { error: 'Database hangs after forgetting `ON` clause', cause: 'Accidental Cartesian explosion (CROSS JOIN).', fix: 'Always verify row counts and specify explicit `ON` join keys.' },
    ],
    cs50sqlTag: 'CS50SQL Week 1 · Advanced JOINs',
  },

  // MODULE 3: SUMMARIES & ANALYTICS
  {
    slug: 'sql-07-group-by-having',
    module: 'Module 3 · Summaries & Analytics',
    moduleNum: 3,
    lessonNum: 7,
    title: 'COUNT, SUM, AVG, GROUP BY & HAVING',
    duration: '15 min',
    summary: 'Turn raw rows into executive KPIs — and learn why HAVING filters groups while WHERE filters rows.',
    concepts: [
      {
        heading: 'Aggregates collapse rows into summaries',
        body: 'Functions like `COUNT(*)`, `SUM(amount)`, `AVG(score)`, `MIN()`, and `MAX()` summarize groups. `GROUP BY course_id` buckets rows per course before summarizing.',
      },
      {
        heading: 'WHERE vs. HAVING',
        body: '`WHERE` filters **individual rows BEFORE grouping**. `HAVING` filters **grouped summaries AFTER grouping** (e.g., `HAVING COUNT(*) >= 10`).',
      },
    ],
    glossaryIds: ['sql', 'null'],
    codeTitle: 'enrollment_stats.sql — grouped metrics',
    codeXRay: [
      { code: 'SELECT c.title, COUNT(s.id) AS total_students', explain: 'COUNT(s.id) skips NULLs so empty courses honestly show 0!', state: 'safe count' },
      { code: 'FROM courses c', explain: 'Start with courses so even 0-student courses show up.', state: 'all courses' },
      { code: 'LEFT JOIN students s ON s.course_id = c.id', explain: 'Keeps empty courses like Rust Systems.', state: 'preserved' },
      { code: 'GROUP BY c.id, c.title', explain: 'Creates 1 bucket per course.', state: 'grouped' },
      { code: 'HAVING COUNT(s.id) >= 1;', explain: 'Filters groups having at least 1 student.', state: 'post-group filter' },
    ],
    expectedOutput: 'title           | total_students\n----------------+---------------\nPython Mastery  | 2\nSQL & Databases | 1',
    tryIt: {
      task: 'Find the average `amount` per `region`, keeping only regions where `SUM(amount) > 1000`.',
      starter: 'SELECT region, AVG(amount)\nFROM sales\nGROUP BY ___\nHAVING ___;',
      solution: 'SELECT region, AVG(amount)\nFROM sales\nGROUP BY region\nHAVING SUM(amount) > 1000;',
      note: 'Using `COUNT(s.id)` instead of `COUNT(*)` after a LEFT JOIN avoids counting a NULL row as `1`!',
    },
    quiz: [
      {
        q: 'You want to keep only cities that have more than 50 users (`COUNT(*) > 50`). Which keyword do you use?',
        options: ['WHERE COUNT(*) > 50', 'HAVING COUNT(*) > 50', 'ORDER BY COUNT(*)'],
        correct: 1,
        explanation: 'Aggregates are calculated during `GROUP BY`, so filtering them requires `HAVING`.',
      },
    ],
    bugs: [
      { error: 'column must appear in the GROUP BY clause', cause: 'Selected a non-aggregated column missing from `GROUP BY`.', fix: 'Add that column to `GROUP BY` or wrap it in an aggregate function.' },
    ],
    cs50sqlTag: 'CS50SQL Week 1 · Aggregating',
  },
  {
    slug: 'sql-08-subqueries-ctes',
    module: 'Module 3 · Summaries & Analytics',
    moduleNum: 3,
    lessonNum: 8,
    title: 'Subqueries & CTEs (WITH) — Readable Multi-Step SQL',
    duration: '16 min',
    summary: 'Break monster 100-line SQL queries into crisp, readable named steps using CTEs.',
    concepts: [
      {
        heading: 'Think in pipelines, not nested spaghetti',
        body: 'A **CTE (Common Table Expression)** uses `WITH step_name AS (...)` to name an intermediate result right at the top of your query — far cleaner to read, review, and debug than deeply nested subqueries!',
      },
      {
        heading: 'Solving the JOIN + SUM double-counting bug',
        body: 'If you sum orders inside a CTE **first** per user, then `LEFT JOIN` to `users`, you mathematically guarantee zero duplicate row inflation.',
      },
    ],
    glossaryIds: ['sql', 'join'],
    codeTitle: 'spend_summary.sql — clean 2-step CTE',
    codeXRay: [
      { code: 'WITH user_totals AS (', explain: 'Step 1: name a temporary clean result.', state: 'CTE defined' },
      { code: '  SELECT user_id, SUM(amount) AS total_spent', explain: 'Aggregates orders down to 1 row per user first!', state: '1 row / user' },
      { code: '  FROM orders GROUP BY user_id', explain: 'Prevents duplicate multiplication when joining later.', state: 'grouped safely' },
      { code: ')', explain: 'End of CTE definition.', state: 'ready to use' },
      { code: 'SELECT u.name, COALESCE(t.total_spent, 0) AS spent', explain: 'COALESCE replaces NULL with 0 for zero-order users.', state: 'clean zero' },
      { code: 'FROM users u LEFT JOIN user_totals t ON u.id = t.user_id;', explain: 'Clean readable final report!', state: 'accurate totals' },
    ],
    expectedOutput: 'name  | spent\n------+------\nAsha  | 450\nMaya  | 0',
    tryIt: {
      task: 'Replace `NULL` average scores with `0` using `COALESCE(score, 0)`.',
      starter: 'SELECT name, ___(score, 0) AS clean_score FROM students;',
      solution: 'SELECT name, COALESCE(score, 0) AS clean_score FROM students;',
      note: '`COALESCE(a, b, c)` returns the very first non-NULL value in order!',
    },
    quiz: [
      {
        q: 'What is the main advantage of a `WITH` CTE over a deeply nested subquery?',
        options: ['It reads top-to-bottom like clean steps and prevents messy debugging', 'It disables foreign keys', 'It replaces PostgreSQL'],
        correct: 0,
        explanation: 'Readable SQL reduces production analytics bugs massively.',
      },
    ],
    bugs: [
      { error: 'Comma error between multiple CTEs', cause: 'Repeated `WITH` twice instead of separating CTEs with a comma.', fix: 'Write `WITH a AS (...), b AS (...) SELECT ...`.' },
    ],
    cs50sqlTag: 'CS50SQL Week 4 · Views & CTEs',
  },
  {
    slug: 'sql-09-window-functions',
    module: 'Module 3 · Summaries & Analytics',
    moduleNum: 3,
    lessonNum: 9,
    title: 'Window Functions: ROW_NUMBER, RANK, LAG & LEAD',
    duration: '18 min',
    summary: 'Compute rankings, running totals, and month-over-month deltas WITHOUT collapsing your rows.',
    concepts: [
      {
        heading: 'GROUP BY vs. Window Functions',
        body: '`GROUP BY` collapses 100 rows down into 5 group rows. A **Window Function** (`OVER (...)`) keeps **all 100 rows intact** while attaching rankings, running sums, or the previous row’s value right beside each row!',
      },
      {
        heading: 'Top-1 per group (classic interview question)',
        body: 'Combine `ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) AS rn` inside a CTE, then filter `WHERE rn = 1`!',
      },
      {
        heading: 'Cream from SQLBolt & PostgreSQL Docs: actual execution order',
        body: 'SQL does **NOT** run from top to bottom! The engine actually runs: **1. `FROM / JOIN`** → **2. `WHERE`** → **3. `GROUP BY`** → **4. `HAVING`** → **5. Window Functions (`OVER`)** → **6. `SELECT` (aliases!)** → **7. `DISTINCT`** → **8. `ORDER BY`** → **9. `LIMIT`**. That single mental model instantly explains why `WHERE` can never see a `SELECT` alias or a window function!',
      },
    ],
    glossaryIds: ['sql'],
    codeTitle: 'rankings.sql — rank scores inside each track',
    codeXRay: [
      { code: 'SELECT name, track, score,', explain: 'Keeps every learner row visible!', state: 'no collapse' },
      { code: '  RANK() OVER (', explain: 'Starts window ranking calculation.', state: 'window open' },
      { code: '    PARTITION BY track', explain: 'Restarts rank numbering inside each separate track.', state: 'per-track' },
      { code: '    ORDER BY score DESC', explain: 'Highest score inside each track gets Rank 1.', state: 'sorted DESC' },
      { code: '  ) AS track_rank', explain: 'Names the new calculated column.', state: 'rank attached' },
      { code: 'FROM submissions;', explain: 'Source table.', state: 'all rows kept' },
    ],
    expectedOutput: 'name  | track  | score | track_rank\n------+--------+-------+-----------\nAsha  | Python | 95    | 1\nKabir | Python | 88    | 2',
    tryIt: {
      task: 'Use `LAG(revenue) OVER (ORDER BY month)` to compare each month’s revenue to the previous month.',
      starter: 'SELECT month, revenue, ___(revenue) OVER (ORDER BY month) AS prev_month FROM monthly_sales;',
      solution: 'SELECT month, revenue, LAG(revenue) OVER (ORDER BY month) AS prev_month FROM monthly_sales;',
      note: '`LAG` looks backward 1 row; `LEAD` looks forward 1 row!',
    },
    quiz: [
      {
        q: 'Which clause restarts a window ranking back at `1` for each department or category?',
        options: ['GROUP BY dept', 'PARTITION BY dept', 'RESET dept'],
        correct: 1,
        explanation: '`PARTITION BY` splits the window without collapsing rows.',
      },
    ],
    bugs: [
      { error: 'Cannot use window function directly inside WHERE', cause: 'SQL runs `WHERE` before window functions.', fix: 'Wrap the window query in a CTE first, then filter `WHERE rn = 1` outside.' },
    ],
    cs50sqlTag: 'Analytics & FDE SQL Mastery',
  },

  // MODULE 4: REAL-WORLD DATABASE CRAFT
  {
    slug: 'sql-10-crud-transactions',
    module: 'Module 4 · Real-World Database Craft',
    moduleNum: 4,
    lessonNum: 10,
    title: 'INSERT, UPDATE, DELETE & Safe Transactions (ACID)',
    duration: '15 min',
    summary: 'Modify data without disasters — wrap multi-step updates in atomic BEGIN/COMMIT/ROLLBACK transactions.',
    concepts: [
      {
        heading: 'The golden safety habit before UPDATE / DELETE',
        body: 'ALWAYS run a `SELECT` with the exact same `WHERE` clause first! Forgetting `WHERE` on `DELETE FROM users;` wipes the entire table in 1 millisecond.',
      },
      {
        heading: 'Why bank transfers need Transactions',
        body: 'A **Transaction** (`BEGIN ... COMMIT`) guarantees **all-or-nothing** execution: subtracting ₹500 from Account A and adding ₹500 to Account B either *both* succeed, or *both* roll back cleanly (`ROLLBACK`) if power fails midway.',
      },
    ],
    glossaryIds: ['sql', 'database'],
    codeTitle: 'transfer.sql — atomic all-or-nothing update',
    codeXRay: [
      { code: 'BEGIN TRANSACTION;', explain: 'Starts an isolated atomic batch.', state: 'pending' },
      { code: 'UPDATE accounts SET balance = balance - 500 WHERE id = 1;', explain: 'Debits Account 1 (still reversible until COMMIT).', state: 'staged -500' },
      { code: 'UPDATE accounts SET balance = balance + 500 WHERE id = 2;', explain: 'Credits Account 2 inside the exact same transaction.', state: 'staged +500' },
      { code: 'COMMIT;', explain: 'Saves BOTH updates permanently together (or run ROLLBACK to undo).', state: 'ACID safe ✓' },
    ],
    expectedOutput: 'Transaction committed atomically: zero lost money.',
    tryIt: {
      task: 'Practice writing a safe preview `SELECT` before deleting expired sessions (`expires_at < CURRENT_TIMESTAMP`).',
      starter: 'SELECT COUNT(*) FROM sessions WHERE ___;\n-- Once verified:\n-- DELETE FROM sessions WHERE ___;',
      solution: 'SELECT COUNT(*) FROM sessions WHERE expires_at < CURRENT_TIMESTAMP;\n-- DELETE FROM sessions WHERE expires_at < CURRENT_TIMESTAMP;',
      note: 'Checking exact row count first has saved thousands of engineers from accidental prod wipes!',
    },
    quiz: [
      {
        q: 'If the server crashes halfway between subtracting money from A and adding money to B inside a transaction, what happens?',
        options: ['Money vanishes forever', 'The database automatically rolls back the whole transaction', 'Account B gets double'],
        correct: 1,
        explanation: 'Atomicity (the **A** in ACID) guarantees all-or-nothing integrity.',
      },
    ],
    bugs: [
      { error: 'Updated EVERY row in the table!', cause: 'Executed `UPDATE users SET role = ...` without a `WHERE` clause.', fix: 'Always preview with `SELECT` + wrap risky manual edits inside `BEGIN` / verify / `COMMIT`.' },
    ],
    cs50sqlTag: 'CS50SQL Week 3 · Writing & Transactions',
  },
  {
    slug: 'sql-11-indexes-performance',
    module: 'Module 4 · Real-World Database Craft',
    moduleNum: 4,
    lessonNum: 11,
    title: 'Indexes & EXPLAIN — Turning 5-Second Queries Into 2 ms',
    duration: '15 min',
    summary: 'See why full table scans crawl and how a B-Tree index acts like a textbook’s back-of-book index.',
    concepts: [
      {
        heading: 'How an Index works',
        body: 'Without an index, finding `email = "asha@site.com"` among 1,000,000 rows reads ALL 1,000,000 rows (`O(n)`). An **index** builds a sorted B-Tree lookup pointing straight to the matching row (`O(log n)` — ~20 hops instead of 1,000,000!).',
      },
      {
        heading: 'The write tradeoff',
        body: 'Indexes make `SELECT` blazing fast, but slow down `INSERT/UPDATE` slightly and take disk space — so index columns frequently used in `WHERE`, `JOIN ON`, and `ORDER BY` (especially Foreign Keys!).',
      },
    ],
    glossaryIds: ['sql', 'database'],
    codeTitle: 'index.sql — measure before & after with EXPLAIN',
    codeXRay: [
      { code: 'EXPLAIN QUERY PLAN SELECT * FROM users WHERE email = \'a@b.com\';', explain: 'Before index: reveals slow `SCAN users` across every row.', state: 'slow scan' },
      { code: 'CREATE INDEX idx_users_email ON users(email);', explain: 'Builds a sorted B-Tree index on `email`.', state: 'index created' },
      { code: 'EXPLAIN QUERY PLAN SELECT * FROM users WHERE email = \'a@b.com\';', explain: 'After index: switches to fast `SEARCH users USING INDEX`!', state: '2 ms lookup ✓' },
    ],
    expectedOutput: 'SEARCH users USING INDEX idx_users_email (email=?)',
    tryIt: {
      task: 'Write the SQL statement to add an index named `idx_orders_user_id` on `orders(user_id)`.',
      starter: 'CREATE INDEX ___ ON ___;',
      solution: 'CREATE INDEX idx_orders_user_id ON orders(user_id);',
      note: 'PostgreSQL does NOT auto-index foreign key columns — always index FK columns used in frequent JOINs!',
    },
    quiz: [
      {
        q: 'Why shouldn’t you put a separate index on EVERY single column of a write-heavy table?',
        options: ['SQL forbids more than 2 indexes', 'Each index uses extra storage and must be updated on every INSERT/UPDATE/DELETE', 'Indexes make SELECT slower'],
        correct: 1,
        explanation: 'Index strategically based on actual `EXPLAIN` query plans.',
      },
    ],
    bugs: [
      { error: 'Index ignored during query (`WHERE LOWER(email) = ...`)', cause: 'Wrapping an indexed column in a function hides it from a plain index.', fix: 'Normalize data on insert or create an expression index on `LOWER(email)`.' },
    ],
    cs50sqlTag: 'CS50SQL Week 5 · Optimizing & Scaling',
  },
  {
    slug: 'sql-12-security-sql-in-apps',
    module: 'Module 4 · Real-World Database Craft',
    moduleNum: 4,
    lessonNum: 12,
    title: 'Parameterized SQL, SQL Injection Defense & SQLite vs. Postgres vs. Redis',
    duration: '16 min',
    summary: 'Connect SQL safely inside Python/Node backends, eliminate SQLi forever, and pick the right database.',
    concepts: [
      {
        heading: 'Parameterize every user input',
        body: 'Never build SQL using Python f-strings (`f"... WHERE email = \'{email}\'"`)! One malicious quote triggers **SQL Injection**. Use `?` (SQLite) or `$1` (PostgreSQL) placeholders so user text is strictly treated as harmless data.',
      },
      {
        heading: 'Choosing the right database in real projects',
        body: '**SQLite** — tiny local apps, prototypes, embedded tools (zero server needed!). **PostgreSQL** — default production choice for SaaS, enterprise, FDE & `pgvector` AI search! **Redis** — ultra-fast in-memory cache & queues. **MongoDB** — flexible schema-less JSON documents.',
      },
    ],
    glossaryIds: ['sql', 'sql-injection', 'database', 'api', 'rbac'],
    codeTitle: 'safe_query.py — production-safe Python + SQLite',
    codeXRay: [
      { code: 'import sqlite3', explain: 'Built directly into Python — zero install needed!', state: 'stdlib' },
      { code: 'conn = sqlite3.connect("school.db")', explain: 'Opens/creates a local SQLite database file.', state: 'connected' },
      { code: 'email = input("Email: ").strip().lower()', explain: 'Untrusted input — treat as potentially hostile.', state: 'untrusted' },
      { code: 'row = conn.execute(', explain: 'Calls parameterized query API safely.', state: 'safe call' },
      { code: '    "SELECT id, name FROM users WHERE email = ?",', explain: '`?` keeps SQL structure locked away from user text.', state: 'SQLi impossible' },
      { code: '    (email,)', explain: '1-item tuple — notice the trailing comma!', state: 'data bound' },
      { code: ').fetchone()', explain: 'Fetches at most 1 matching record (never selects password_hash blindly).', state: '1 row or None' },
    ],
    expectedOutput: "(1, 'Asha')",
    tryIt: {
      task: 'Spot why `(email)` without a comma fails in Python `execute()`, while `(email,)` succeeds.',
      starter: 'params = (email___)',
      solution: 'params = (email,)  # trailing comma makes it a 1-element tuple!',
      note: 'Congratulations — you just completed the entire 12-lesson SQL & Databases core aligned to Harvard CS50SQL!',
    },
    quiz: [
      {
        q: 'Which database is the #1 default production choice for multi-user web apps AND `pgvector` RAG search?',
        options: ['CSV files on Desktop', 'PostgreSQL', 'Browser cookies'],
        correct: 1,
        explanation: 'PostgreSQL combines rock-solid ACID transactions, rich SQL, JSONB, and `pgvector` embeddings in one trusted system.',
      },
    ],
    bugs: [
      { error: 'sqlite3.ProgrammingError: parameters are of unsupported type', cause: 'Passed `(email)` instead of 1-tuple `(email,)`.', fix: 'Add the trailing comma: `(email,)`.' },
    ],
    cs50sqlTag: 'CS50SQL Week 6 · Scaling & App Security',
  },
];
