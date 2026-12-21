import type { CodeXRayLine, BugEntry, QuizQuestion } from './curriculum';

export interface PythonLesson {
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
  tryIt: {
    task: string;
    starter: string;
    solution: string;
    note: string;
  };
  quiz: QuizQuestion[];
  bugs: BugEntry[];
  cs50pTag: string;
}

export const PYTHON_LESSONS: PythonLesson[] = [
  // MODULE 1: BASICS
  {
    slug: 'py-01-hello-print',
    module: 'Module 1 · Python First Steps',
    moduleNum: 1,
    lessonNum: 1,
    title: 'Your First Program: print(), Comments & Errors',
    duration: '12 min',
    summary: 'Write real Python from line 1, understand how the interpreter reads top to bottom, and read errors calmly.',
    concepts: [
      {
        heading: 'How Python reads your file',
        body: 'When you run `python3 hello.py` inside a **terminal**, the Python **interpreter** reads your file from **Line 1 downward**, executing one instruction at a time. Lines starting with `#` are **comments** — notes for humans that Python completely ignores.',
      },
      {
        heading: 'What print() actually does',
        body: '`print()` is a built-in **function** that displays text or numbers on your terminal screen. Anything wrapped in quotes (`"..."` or `\'...\'`) is a **string** (literal text). Forgetting quotes makes Python think it is a **variable** name.',
      },
    ],
    glossaryIds: ['terminal', 'shell', 'interpreter', 'string', 'function'],
    codeTitle: 'hello.py — click any line to inspect it',
    codeXRay: [
      { code: '# My very first Python file', explain: 'A comment: ignored by Python, written for future-you and teammates.', state: 'skipped' },
      { code: 'print("Hello, Prompt Panda!")', explain: 'Calls print() with a string inside double quotes and displays it.', state: 'prints text' },
      { code: 'print(2 + 3)', explain: 'No quotes! Python calculates the math FIRST (5), then prints 5.', state: 'prints 5' },
      { code: 'print("2 + 3 =", 2 + 3)', explain: 'Commas let print() show multiple items separated by a space.', state: 'prints 2 + 3 = 5' },
    ],
    expectedOutput: 'Hello, Prompt Panda!\n5\n2 + 3 = 5',
    tryIt: {
      task: 'Print your name on line 1, your city on line 2, and the number of days in 4 weeks (`4 * 7`) on line 3.',
      starter: '# Edit and run locally or trace mentally:\nprint("My name is ___")\nprint("City: ___")\nprint(___)',
      solution: 'print("My name is Gyan")\nprint("City: Patna")\nprint("Days in 4 weeks:", 4 * 7)',
      note: 'Notice math happens outside quotes, text stays inside quotes.',
    },
    quiz: [
      {
        q: 'What does `print("2 + 3")` display?',
        options: ['5', '2 + 3', 'SyntaxError'],
        correct: 1,
        explanation: 'Because `"2 + 3"` is wrapped in quotes, Python treats it as literal text (a string), NOT math.',
      },
      {
        q: 'Which symbol starts a single-line human comment in Python?',
        options: ['//', '#', '<!--'],
        correct: 1,
        explanation: '`#` starts a comment in Python (`//` is used in JS/C/Java).',
      },
    ],
    bugs: [
      { error: 'SyntaxError: unterminated string literal', cause: 'Opened a quote `"` or `\'` and forgot to close it.', fix: 'Match both quotes identically: `"hello"` or `\'hello\'`.' },
      { error: 'NameError: name \'Hello\' is not defined', cause: 'Wrote `print(Hello)` without quotes.', fix: 'Wrap plain text in quotes: `print("Hello")`.' },
    ],
    cs50pTag: 'CS50P Week 0 · Functions & Variables',
  },
  {
    slug: 'py-02-variables-types',
    module: 'Module 1 · Python First Steps',
    moduleNum: 1,
    lessonNum: 2,
    title: 'Variables, Data Types & Memory Boxes',
    duration: '15 min',
    summary: 'Store text, whole numbers, decimals, and True/False switches cleanly — and inspect types with type().',
    concepts: [
      {
        heading: 'The 4 everyday building-block types',
        body: 'Almost every Python program starts with 4 types: **`str`** (text), **`int`** (whole numbers like `30`), **`float`** (decimals like `98.6`), and **`bool`** (`True` or `False`). You can inspect any **variable** anytime using `type(box)`.',
      },
      {
        heading: 'The "=" sign is assignment, NOT algebra',
        body: '`score = 10` means "put 10 inside the box labeled `score`." On the next line, `score = score + 5` reads the old value (`10`), adds `5`, and stores `15` back in the same box.',
      },
    ],
    glossaryIds: ['variable', 'string', 'integer', 'boolean'],
    codeTitle: 'profile.py — tracking a learner profile in memory',
    codeXRay: [
      { code: 'name = "Asha"          # str', explain: 'Creates a string box named `name`.', state: 'name = "Asha"' },
      { code: 'age = 24               # int', explain: 'Stores a whole number integer.', state: 'age = 24' },
      { code: 'hours_per_day = 1.5    # float', explain: 'Decimals automatically become float.', state: 'hours_per_day = 1.5' },
      { code: 'is_enrolled = True     # bool', explain: 'Capital T required! Lowercase `true` errors in Python.', state: 'is_enrolled = True' },
      { code: 'hours_per_day = hours_per_day + 0.5', explain: 'Updates the existing box using its previous value.', state: 'hours_per_day = 2.0' },
      { code: 'print(f"{name} studies {hours_per_day}h/day", type(age))', explain: 'An f-string injects variables smoothly inside text; type(age) prints <class \'int\'>.', state: 'output printed' },
    ],
    expectedOutput: "Asha studies 2.0h/day <class 'int'>",
    tryIt: {
      task: 'Create variables for `course`, `lessons_total = 12`, `lessons_done = 3`, compute `remaining`, and print it with an f-string.',
      starter: 'course = "Python Mastery"\nlessons_total = 12\nlessons_done = 3\nremaining = ___\nprint(f"___")',
      solution: 'course = "Python Mastery"\nlessons_total = 12\nlessons_done = 3\nremaining = lessons_total - lessons_done\nprint(f"{course}: {remaining} lessons left")',
      note: 'Subtracting two integers gives an integer; f-strings format it into readable English cleanly.',
    },
    quiz: [
      {
        q: 'What is `type(10 / 2)` in Python 3?',
        options: ["<class 'int'>", "<class 'float'>", "<class 'str'>"],
        correct: 1,
        explanation: 'Single slash `/` division always produces a float (`5.0`). Use `//` for integer division (`5`).',
      },
      {
        q: 'Which variable name follows clean Python style?',
        options: ['User Name', 'user_name', '2nd_user'],
        correct: 1,
        explanation: 'Variable names cannot contain spaces or start with digits. Python convention uses `snake_case`.',
      },
    ],
    bugs: [
      { error: "NameError: name 'true' is not defined", cause: 'Used JavaScript lowercase `true` instead of Python `True`.', fix: 'Always capitalize `True`, `False`, and `None`.' },
      { error: 'Forgot the `f` before f-string', cause: '`print("Hi {name}")` literally prints `{name}`.', fix: 'Put `f` right before the opening quote: `print(f"Hi {name}")`.' },
    ],
    cs50pTag: 'CS50P Week 0 · Variables & Types',
  },
  {
    slug: 'py-03-input-casting',
    module: 'Module 1 · Python First Steps',
    moduleNum: 1,
    lessonNum: 3,
    title: 'User Input, String Methods & Type Casting',
    duration: '15 min',
    summary: 'Accept keyboard input safely, clean messy spaces with .strip(), and convert text numbers cleanly.',
    concepts: [
      {
        heading: 'The #1 input() trap',
        body: '`input("...")` **always returns a `str` (string)** — even when the user types `30`! Trying `"30" + 1` crashes with `TypeError`. Fix it with **type casting**: wrap it in `int(...)` or `float(...)`.',
      },
      {
        heading: 'Cleaning real-world messy text',
        body: 'Users accidentally type extra spaces or random caps (`"  gYaN "`). Chain string methods like `.strip().title()` or `.lower()` immediately when reading input — a real FDE habit!',
      },
    ],
    glossaryIds: ['type-casting', 'string', 'integer', 'variable'],
    codeTitle: 'age_calc.py — safe input cleaning & casting',
    codeXRay: [
      { code: 'raw_name = input("Your name: ").strip().title()', explain: 'Removes outer spaces (.strip) and capitalizes neatly (.title).', state: 'raw_name = "Gyan"' },
      { code: 'raw_age = input("Your age: ").strip()', explain: 'Still a string (e.g. "30") — not ready for math yet!', state: 'raw_age = "30" (str)' },
      { code: 'age = int(raw_age)', explain: 'Casts text digits into a real integer so addition works.', state: 'age = 30 (int)' },
      { code: 'print(f"{raw_name}, next year you will be {age + 1}.")', explain: 'Combines cleaned name + integer math cleanly.', state: 'printed result' },
    ],
    expectedOutput: 'Gyan, next year you will be 31.',
    tryIt: {
      task: 'Ask for a price (decimal allowed!) and quantity (whole number), then print the total rounded to 2 decimals using `round(total, 2)`.',
      starter: 'price = ___(input("Price: "))\nqty = ___(input("Quantity: "))\ntotal = price * qty\nprint(f"Total: {round(total, 2)}")',
      solution: 'price = float(input("Price: "))\nqty = int(input("Quantity: "))\ntotal = price * qty\nprint(f"Total: {round(total, 2)}")',
      note: 'Use `float()` for prices/decimals and `int()` for whole counts.',
    },
    quiz: [
      {
        q: 'If a user types `5` into `x = input("Num: ")`, what does `x * 3` produce?',
        options: ['15', '"555"', 'SyntaxError'],
        correct: 1,
        explanation: 'Multiplying a string `"5"` by `3` repeats the text three times: `"555"`! Cast with `int(x)` first.',
      },
    ],
    bugs: [
      { error: "ValueError: invalid literal for int() with base 10: '30.5'", cause: 'Passed a decimal string directly to `int()`.', fix: 'Use `float(raw)` for decimals (or `int(float(raw))`).' },
      { error: "TypeError: can only concatenate str (not 'int') to str", cause: 'Used `+` to glue a string and an integer together.', fix: 'Use an f-string `f"Score: {score}"` instead of `+`.' },
    ],
    cs50pTag: 'CS50P Week 0 · Strings & Casting',
  },

  // MODULE 2: LOGIC & LOOPS
  {
    slug: 'py-04-conditionals',
    module: 'Module 2 · Decisions & Loops',
    moduleNum: 2,
    lessonNum: 4,
    title: 'Booleans, Comparisons & if / elif / else',
    duration: '15 min',
    summary: 'Teach programs to make smart decisions using ==, !=, >=, and, or, not, and clean 4-space indentation.',
    concepts: [
      {
        heading: 'Comparisons return True or False',
        body: 'Operators like `==` (equal), `!=` (not equal), `>`, `<`, `>=`, `<=` always produce a **Boolean** (`True` or `False`). Combine them clearly with `and` (both must be True), `or` (either works), and `not` (flips it).',
      },
      {
        heading: 'Why indentation matters in Python',
        body: 'After every `if`, `elif`, or `else` line ending in `:`, indent the body by **4 spaces**. Python uses **indentation** (not `{}`) to know which lines belong inside the branch.',
      },
    ],
    glossaryIds: ['boolean', 'conditional', 'indentation'],
    codeTitle: 'grade.py — clean ordered branching',
    codeXRay: [
      { code: 'score = 78', explain: 'Test value stored in memory.', state: 'score = 78' },
      { code: 'if score >= 90:', explain: '78 >= 90 is False — Python skips this branch.', state: 'skipped' },
      { code: '    print("Grade A")', explain: 'Only runs when score is 90 or above.', state: 'skipped' },
      { code: 'elif score >= 75:', explain: '78 >= 75 is True! Python enters here and skips all remaining branches.', state: 'matched!' },
      { code: '    print("Grade B")', explain: 'Prints Grade B because it is indented under the matched elif.', state: 'prints Grade B' },
      { code: 'else:', explain: 'Catch-all fallback when no earlier condition matched.', state: 'skipped' },
      { code: '    print("Keep practicing")', explain: 'Fallback message.', state: 'skipped' },
    ],
    expectedOutput: 'Grade B',
    tryIt: {
      task: 'Write an `if/elif/else` check for `temp`: above 35 → `"Very hot"`, 20 to 35 → `"Comfortable"`, below 20 → `"Cool"`.',
      starter: 'temp = 24\nif temp > 35:\n    ...\n',
      solution: 'temp = 24\nif temp > 35:\n    print("Very hot")\nelif temp >= 20:\n    print("Comfortable")\nelse:\n    print("Cool")',
      note: 'Order matters: check highest threshold first when stepping downward.',
    },
    quiz: [
      {
        q: 'Which operator asks "are these two values equal?" in Python?',
        options: ['=', '==', '==='],
        correct: 1,
        explanation: '`=` assigns a value to a variable; `==` compares two values (Python does not use `===`).',
      },
    ],
    bugs: [
      { error: 'SyntaxError: invalid syntax on `if x = 5:`', cause: 'Used single `=` instead of double `==`.', fix: 'Change to `if x == 5:`.' },
      { error: 'IndentationError after `if`', cause: 'Forgot 4 spaces on the line below `:`.', fix: 'Indent the body consistently with 4 spaces.' },
    ],
    cs50pTag: 'CS50P Week 1 · Conditionals',
  },
  {
    slug: 'py-05-for-loops',
    module: 'Module 2 · Decisions & Loops',
    moduleNum: 2,
    lessonNum: 5,
    title: 'for Loops, range() & Accumulating Totals',
    duration: '15 min',
    summary: 'Automate repetitive tasks cleanly with for loops, range(start, stop, step), and running totals.',
    concepts: [
      {
        heading: 'Stop copy-pasting code',
        body: 'A **`for` loop** visits every element of a sequence (a **list**, a **string**, or `range(...)`) one at a time. Remember the golden rule of `range(start, stop)`: **`stop` is NOT included!** `range(5)` gives `0, 1, 2, 3, 4`.',
      },
      {
        heading: 'The Accumulator Pattern',
        body: 'To compute a sum or count across items, create a tracker variable **before** the loop (`total = 0`), update it **inside** the loop (`total += x`), and read the final answer **after** the loop un-indents.',
      },
    ],
    glossaryIds: ['loop', 'list', 'indentation', 'variable'],
    codeTitle: 'sum_scores.py — accumulator pattern',
    codeXRay: [
      { code: 'scores = [10, 20, 30]', explain: 'A list of 3 integers we want to total.', state: '3 items' },
      { code: 'total = 0', explain: 'Accumulator starts at 0 BEFORE the loop (not inside!).', state: 'total = 0' },
      { code: 'for s in scores:', explain: 'Takes 10, then 20, then 30 into `s`.', state: 's = 10 → 20 → 30' },
      { code: '    total += s', explain: 'Shorthand for `total = total + s`.', state: '10 → 30 → 60' },
      { code: 'print("Total:", total)', explain: 'Un-indented! Runs ONCE after all 3 items are summed.', state: 'prints Total: 60' },
    ],
    expectedOutput: 'Total: 60',
    tryIt: {
      task: 'Print the multiplication table of 5 from `5 x 1 = 5` up to `5 x 10 = 50` using `range(1, 11)`.',
      starter: 'for i in range(1, ___):\n    print(f"5 x {i} = {5 * i}")',
      solution: 'for i in range(1, 11):\n    print(f"5 x {i} = {5 * i}")',
      note: 'Because `stop` is excluded, `range(1, 11)` stops cleanly at `10`.',
    },
    quiz: [
      {
        q: 'Which numbers does `range(1, 4)` produce?',
        options: ['1, 2, 3, 4', '1, 2, 3', '0, 1, 2, 3'],
        correct: 1,
        explanation: 'Start is inclusive (`1`), stop is exclusive (`4`), producing `1, 2, 3`.',
      },
    ],
    bugs: [
      { error: 'Total only equals the LAST item in the list', cause: 'You accidentally put `total = 0` *inside* the loop, wiping it every turn.', fix: 'Move `total = 0` right above the `for` line.' },
      { error: 'Loop stops 1 number early (off-by-one bug)', cause: '`range(1, 10)` ends at 9.', fix: 'Use `range(1, 11)` to include 10.' },
    ],
    cs50pTag: 'CS50P Week 2 · Loops',
  },
  {
    slug: 'py-06-while-loops',
    module: 'Module 2 · Decisions & Loops',
    moduleNum: 2,
    lessonNum: 6,
    title: 'while Loops, break, continue & Safe Exit Guards',
    duration: '14 min',
    summary: 'Repeat until a condition is met — great for retry prompts, menus, and polling — without infinite freezes.',
    concepts: [
      {
        heading: 'When to pick while instead of for',
        body: 'Use **`while`** when you don’t know in advance how many tries something will take — like asking a user until they type a valid password, or retrying a flaky API up to 3 times.',
      },
      {
        heading: 'Controlling loops cleanly',
        body: '`break` exits the loop immediately. `continue` skips the rest of the current turn and jumps back to the top condition. Always include a **counter/exit guard** so a `while` loop never spins forever.',
      },
    ],
    glossaryIds: ['loop', 'boolean', 'conditional'],
    codeTitle: 'retry.py — bounded retry loop',
    codeXRay: [
      { code: 'attempts = 0', explain: 'Tracks how many tries have been used.', state: 'attempts = 0' },
      { code: 'while attempts < 3:', explain: 'Hard cap of 3 attempts prevents infinite hangs.', state: 'max 3 tries' },
      { code: '    attempts += 1', explain: 'Crucial! Advances the state toward stopping.', state: '1 → 2 → 3' },
      { code: '    print(f"Try #{attempts}")', explain: 'Logs each attempt clearly.', state: 'logged' },
      { code: '    if attempts == 2:', explain: 'Simulated success on try #2.', state: 'succeeded!' },
      { code: '        print("Connected!"); break', explain: '`break` stops immediately — try #3 never runs.', state: 'loop exited' },
    ],
    expectedOutput: 'Try #1\nTry #2\nConnected!',
    tryIt: {
      task: 'Write a countdown from `5` down to `1` using `while`, printing `"Liftoff!"` after the loop ends.',
      starter: 'n = 5\nwhile n > 0:\n    print(n)\n    ___\nprint("Liftoff!")',
      solution: 'n = 5\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Liftoff!")',
      note: 'Press `Ctrl + C` in your terminal if you ever accidentally trigger an infinite loop!',
    },
    quiz: [
      {
        q: 'Which keyword skips the remaining lines in the current loop turn and jumps to the next turn?',
        options: ['stop', 'continue', 'break'],
        correct: 1,
        explanation: '`continue` moves to the next iteration; `break` exits the entire loop.',
      },
    ],
    bugs: [
      { error: 'Terminal freezes printing the same line forever', cause: 'Infinite loop — forgot `attempts += 1` or `n -= 1`.', fix: 'Press `Ctrl + C` to abort, then make sure the loop condition changes every turn.' },
    ],
    cs50pTag: 'CS50P Week 2 · Control Loops',
  },

  // MODULE 3: DATA STRUCTURES
  {
    slug: 'py-07-lists-slicing',
    module: 'Module 3 · Real Data Structures',
    moduleNum: 3,
    lessonNum: 7,
    title: 'Lists, Zero-Based Indexing & Slicing',
    duration: '16 min',
    summary: 'Store ordered collections, slice chunks cleanly, and mutate lists safely without IndexError.',
    concepts: [
      {
        heading: 'Counting starts at 0',
        body: 'In a Python **list**, the first element is at index `[0]`, the second at `[1]`, and the very last is always at `[-1]`. Slices use `list[start:stop]`, grabbing everything from `start` up to (but NOT including) `stop`.',
      },
      {
        heading: 'Everyday list methods',
        body: '`.append(x)` adds to the end · `.pop()` removes & returns the last item · `len(items)` counts items · `sorted(items)` returns a new sorted copy without scrambling the original!',
      },
      {
        heading: 'Cream from Think Python 3: the aliasing trap (`b = a`)',
        body: 'Writing `b = a` on a list does **NOT** make a copy — both names point to the exact same box in memory! Changing `b.append(99)` secretly changes `a` too. Whenever you want an independent copy, write `b = a.copy()` (or `b = a[:]`).',
      },
    ],
    glossaryIds: ['list', 'loop', 'variable'],
    codeTitle: 'tasks.py — adding, slicing & indexing',
    codeXRay: [
      { code: 'tasks = ["setup", "python", "sql"]', explain: 'Ordered list at indices 0, 1, 2.', state: 'len = 3' },
      { code: 'tasks.append("cyber")', explain: 'Adds a 4th item at index 3 in place.', state: 'len = 4' },
      { code: 'print(tasks[0], "->", tasks[-1])', explain: 'First item (`setup`) and last item (`cyber`).', state: 'setup -> cyber' },
      { code: 'print(tasks[1:3])', explain: 'Slice grabs index 1 and 2 (stops before 3).', state: "['python', 'sql']" },
      { code: 'print(len(tasks))', explain: 'Returns exact item count (`4`).', state: 'prints 4' },
    ],
    expectedOutput: "setup -> cyber\n['python', 'sql']\n4",
    tryIt: {
      task: 'Create a list of 5 numbers, replace the 2nd item (index 1) with `99`, and print the last 2 items using slicing `nums[-2:]`.',
      starter: 'nums = [10, 20, 30, 40, 50]\nnums[___] = 99\nprint(nums[___])',
      solution: 'nums = [10, 20, 30, 40, 50]\nnums[1] = 99\nprint(nums[-2:])',
      note: 'Lists are mutable (changeable), so assigning `nums[1] = 99` edits the list directly.',
    },
    quiz: [
      {
        q: 'Given `colors = ["red", "green", "blue"]`, what happens if you access `colors[3]`?',
        options: ['Returns "blue"', 'Returns None', 'Raises IndexError: list index out of range'],
        correct: 2,
        explanation: 'Valid indices for length 3 are `0`, `1`, and `2` — index `3` does not exist!',
      },
    ],
    bugs: [
      { error: 'IndexError: list index out of range', cause: 'Tried to access index equal to `len(list)` or higher.', fix: 'Remember last index is always `len(list) - 1` (or `list[-1]`).' },
      { error: '`my_list = my_list.sort()` turned my list into `None`!', cause: '`.sort()` modifies in place and returns `None`.', fix: 'Call `my_list.sort()` on its own line OR use `my_list = sorted(my_list)`.' },
    ],
    cs50pTag: 'CS50P Week 2 · Lists',
  },
  {
    slug: 'py-08-dicts-tuples-sets',
    module: 'Module 3 · Real Data Structures',
    moduleNum: 3,
    lessonNum: 8,
    title: 'Dictionaries, Tuples & Sets (Instant O(1) Lookups)',
    duration: '18 min',
    summary: 'Model real-world records cleanly with key-value dicts, protect fixed pairs with tuples, and deduplicate with sets.',
    concepts: [
      {
        heading: 'Dicts mirror real JSON & API data',
        body: 'A **dictionary** maps unique keys to values (`{"name": "Maya", "role": "FDE"}`). Nearly every REST API and AI response arrives as nested dicts and lists — so fluency here unlocks web, SQL, and LLM engineering at once.',
      },
      {
        heading: 'Tuple vs. Set in 1 sentence',
        body: 'Use a **tuple** `()` when items belong together and must NOT change (e.g., `(latitude, longitude)`). Use a **set** `{}` to strip duplicates and check `x in seen` in constant `O(1)` time.',
      },
    ],
    glossaryIds: ['dictionary', 'tuple', 'json', 'list'],
    codeTitle: 'students.py — safe dict lookup & set dedup',
    codeXRay: [
      { code: 'student = {"name": "Maya", "track": "SQL"}', explain: 'Key-value dictionary describing one record.', state: '2 keys' },
      { code: 'city = student.get("city", "Unknown")', explain: 'Safe lookup: returns "Unknown" instead of crashing with KeyError!', state: 'city = "Unknown"' },
      { code: 'tags = ["ai", "python", "ai", "sql"]', explain: 'Raw list with duplicate `"ai"`.', state: '4 items' },
      { code: 'unique = set(tags)', explain: 'Strips duplicates instantly.', state: "{'ai', 'python', 'sql'}" },
      { code: 'for k, v in student.items(): print(f"{k}: {v}")', explain: 'Loops cleanly over both key and value together.', state: 'prints pairs' },
    ],
    expectedOutput: 'name: Maya\ntrack: SQL',
    tryIt: {
      task: 'Count how many times each word appears in `["sql", "py", "sql", "ai"]` using a dict and `.get(word, 0) + 1`.',
      starter: 'words = ["sql", "py", "sql", "ai"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, ___) + 1\nprint(counts)',
      solution: 'words = ["sql", "py", "sql", "ai"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)',
      note: 'This 3-line frequency-counter pattern shows up in logs, NLP, analytics, and coding interviews everywhere!',
    },
    quiz: [
      {
        q: 'Why is `student.get("phone", "N/A")` safer than `student["phone"]`?',
        options: ['It runs faster on GPUs', 'It returns a fallback instead of crashing with KeyError when the key is missing', 'It saves memory automatically'],
        correct: 1,
        explanation: 'Real API/CSV rows often omit optional keys — `.get()` prevents unexpected crashes.',
      },
    ],
    bugs: [
      { error: "KeyError: 'email'", cause: 'Accessed a dictionary key that does not exist in that record.', fix: 'Use `.get("email", "")` or check `if "email" in user:` first.' },
    ],
    cs50pTag: 'CS50P Week 2 · Dictionaries',
  },
  {
    slug: 'py-09-comprehensions',
    module: 'Module 3 · Real Data Structures',
    moduleNum: 3,
    lessonNum: 9,
    title: 'List & Dict Comprehensions (Clean Pythonic Data)',
    duration: '12 min',
    summary: 'Transform and filter data in one crystal-clear line — without sacrificing readability.',
    concepts: [
      {
        heading: 'From 4 lines to 1 clear expression',
        body: 'Pattern: `[expression for item in items if condition]`. Read it aloud from left to right: "give me `score * 2` for each `score` in `scores` if `score >= 50`."',
      },
      {
        heading: 'Readability rule',
        body: 'Comprehensions shine for short transformations. If a line gets longer than ~80 characters or nests 3 loops deep, switch back to a normal `for` loop — clean code beats clever code!',
      },
    ],
    glossaryIds: ['list', 'loop', 'dictionary'],
    codeTitle: 'clean_data.py — filter & transform cleanly',
    codeXRay: [
      { code: 'raw = ["  alice ", "", "BOB", " charlie  "]', explain: 'Messy user strings with blanks and bad casing.', state: '4 raw items' },
      { code: 'cleaned = [name.strip().title() for name in raw if name.strip()]', explain: 'Skips blank strings (`if name.strip()`), trims spaces, and Title-Cases each real name.', state: "['Alice', 'Bob', 'Charlie']" },
      { code: 'squares = {n: n * n for n in range(1, 5)}', explain: 'Dict comprehension maps each number to its square.', state: '{1: 1, 2: 4, 3: 9, 4: 16}' },
      { code: 'print(cleaned, squares)', explain: 'Prints both clean structures in one go.', state: 'printed' },
    ],
    expectedOutput: "['Alice', 'Bob', 'Charlie'] {1: 1, 2: 4, 3: 9, 4: 16}",
    tryIt: {
      task: 'Use a list comprehension to keep only even numbers from `[1, 2, 3, 4, 5, 6]` using `n % 2 == 0`.',
      starter: 'nums = [1, 2, 3, 4, 5, 6]\nevens = [n for n in nums if ___]\nprint(evens)',
      solution: 'nums = [1, 2, 3, 4, 5, 6]\nevens = [n for n in nums if n % 2 == 0]\nprint(evens)',
      note: '`%` (modulo) gives the remainder after division — even numbers always have remainder `0`.',
    },
    quiz: [
      {
        q: 'What does `[x * 2 for x in [1, 2, 3]]` evaluate to?',
        options: ['[2, 4, 6]', '[1, 2, 3, 1, 2, 3]', '6'],
        correct: 0,
        explanation: 'It builds a new list by multiplying each element by 2.',
      },
    ],
    bugs: [
      { error: 'SyntaxError putting `else` at the end of a comprehension', cause: 'Filter-only `if` goes at the end; `if/else` transform goes BEFORE `for`.', fix: 'Write `[a if cond else b for x in items]`.' },
    ],
    cs50pTag: 'CS50P · Pythonic Idioms',
  },

  // MODULE 4: BUILDING REAL SOFTWARE
  {
    slug: 'py-10-functions-scope',
    module: 'Module 4 · Building Real Code',
    moduleNum: 4,
    lessonNum: 10,
    title: 'Functions, Parameters, Scope & return (Live Tracer)',
    duration: '18 min',
    summary: 'Break large problems into tiny, testable, reusable functions — with an interactive step-by-step memory tracer.',
    concepts: [
      {
        heading: 'Why real engineers write small functions',
        body: 'Each **function** should do **one clear job**, accept typed inputs (parameters), and **`return`** a value instead of only calling `print()`. Variables inside live in local **scope** so functions never accidentally overwrite each other.',
      },
      {
        heading: 'Default parameters & type hints',
        body: 'Writing `def count_passed(scores: list[int], cutoff: int = 50) -> int:` documents exact expectations for humans, editors, and automated checkers.',
      },
      {
        heading: 'Worked Lab: print() vs. return (Why Your Variable Became None!)',
        body: 'Think of **`print()`** as writing a number on a **shop window** (humans see it, nobody can grab it). Think of **`return`** as handing the **receipt into your pocket** so the next line can use it! Broken: `def add(a, b): print(a + b)` → `x = add(2, 3)` sets `x` to **`None`**, so `x * 10` crashes! Fixed: `def add(a, b): return a + b` → `x = add(2, 3)` sets `x = 5`, so `x * 10` gives **`50`**! Rule: **compute with `return`, display with `print()` at the edge.**',
      },
    ],
    glossaryIds: ['function', 'return', 'scope', 'list', 'boolean'],
    codeTitle: 'pass_counter.py — trace every step below!',
    codeXRay: [
      { code: 'def count_passed(scores: list[int], cutoff: int = 50) -> int:', explain: 'Signature declares list[int] input, default cutoff=50, int return.', state: 'defined' },
      { code: '    passed = 0', explain: 'Local variable created fresh on every call.', state: 'passed = 0' },
      { code: '    for score in scores:', explain: 'Checks every score in order.', state: 'looping' },
      { code: '        if score >= cutoff:', explain: 'Inclusive check (>=) so exact 50 passes.', state: 'checked' },
      { code: '            passed += 1', explain: 'Increments local counter.', state: '+1' },
      { code: '    return passed', explain: 'Hands integer back so caller can print, save, or test it!', state: 'returns int' },
    ],
    expectedOutput: '3',
    tryIt: {
      task: 'Write `is_strong_password(pw: str) -> bool` returning `True` only when length >= 8 AND it contains at least one digit (`any(c.isdigit() for c in pw)`).',
      starter: 'def is_strong_password(pw: str) -> bool:\n    return len(pw) >= ___ and any(c.isdigit() for c in pw)',
      solution: 'def is_strong_password(pw: str) -> bool:\n    return len(pw) >= 8 and any(c.isdigit() for c in pw)',
      note: 'Combine Python basics with a real Cybersecurity check!',
    },
    quiz: [
      {
        q: 'What does a Python function return if it has NO `return` statement?',
        options: ['0', '""', 'None'],
        correct: 2,
        explanation: 'Every Python function without an explicit `return` evaluates to `None`.',
      },
    ],
    bugs: [
      { error: "TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'", cause: 'Tried to do math on a function that printed instead of returning.', fix: 'Replace `print(result)` inside the function with `return result`.' },
    ],
    cs50pTag: 'CS50P Week 0 & 5 · Functions & Tests',
  },
  {
    slug: 'py-11-files-errors-json',
    module: 'Module 4 · Building Real Code',
    moduleNum: 4,
    lessonNum: 11,
    title: 'Files (CSV/JSON) & Defensive Error Handling (try/except)',
    duration: '18 min',
    summary: 'Read and write real JSON/CSV files safely with `with open(...)` and handle crashes gracefully.',
    concepts: [
      {
        heading: 'Always use `with open(...)`',
        body: 'The `with` context manager guarantees the file closes automatically — even if an error crashes halfway through reading. Pass `encoding="utf-8"` so international characters never corrupt on Windows.',
      },
      {
        heading: 'Catch specific errors, never hide everything',
        body: 'Use `try / except FileNotFoundError:` or `except ValueError:` to recover gracefully and show a helpful human message. Avoid bare `except:` which hides real bugs silently!',
      },
    ],
    glossaryIds: ['json', 'dictionary', 'variable', 'venv'],
    codeTitle: 'safe_config.py — read JSON without crashing',
    codeXRay: [
      { code: 'import json', explain: 'Built-in standard library module for reading/writing JSON.', state: 'imported' },
      { code: 'from pathlib import Path', explain: 'Modern cross-OS file paths (works cleanly on Windows, Mac & Linux).', state: 'cross-OS ready' },
      { code: 'def load_settings(path: str) -> dict:', explain: 'Returns a dict even if the config file does not exist yet.', state: 'defined' },
      { code: '    try:', explain: 'Wraps risky disk I/O that could fail if file is missing or corrupt.', state: 'guarded' },
      { code: '        with Path(path).open("r", encoding="utf-8") as f:', explain: 'Opens safely with UTF-8 and auto-closes afterward.', state: 'file open' },
      { code: '            return json.load(f)', explain: 'Parses JSON file text directly into a Python dict/list.', state: 'dict returned' },
      { code: '    except (FileNotFoundError, json.JSONDecodeError):', explain: 'Handles missing or broken JSON gracefully.', state: 'safe fallback' },
      { code: '        return {"theme": "light"}', explain: 'Returns sensible default settings so the app keeps working.', state: 'default returned' },
    ],
    expectedOutput: "{'theme': 'light'}",
    tryIt: {
      task: 'Write a dict `{"name": "Panda", "lesson": 11}` to `progress.json` using `json.dump(data, f, indent=2)`.',
      starter: 'import json\ndata = {"name": "Panda", "lesson": 11}\nwith open("progress.json", "w", encoding="utf-8") as f:\n    ___',
      solution: 'import json\ndata = {"name": "Panda", "lesson": 11}\nwith open("progress.json", "w", encoding="utf-8") as f:\n    json.dump(data, f, indent=2)',
      note: '`indent=2` makes saved JSON clean and human-readable!',
    },
    quiz: [
      {
        q: 'Why is `with open(...)` preferred over plain `open(...)`?',
        options: ['Files download faster', 'It guarantees the file is closed automatically even if an exception occurs', 'It encrypts the file'],
        correct: 1,
        explanation: 'Unclosed file handles leak OS resources and can corrupt buffered writes.',
      },
    ],
    bugs: [
      { error: 'FileNotFoundError: No such file or directory', cause: 'Terminal working folder (`pwd`) does not match the folder containing the file.', fix: 'Run `pwd` + `ls`, or build paths relative to `Path(__file__).parent`.' },
    ],
    cs50pTag: 'CS50P Week 3 & 6 · Exceptions & File I/O',
  },
  {
    slug: 'py-12-oop-pytest-apis',
    module: 'Module 4 · Building Real Code',
    moduleNum: 4,
    lessonNum: 12,
    title: 'OOP Classes, pytest & Calling Your First Live API',
    duration: '20 min',
    summary: 'Bridge straight from beginner Python to production engineering: objects, automated tests, and JSON APIs.',
    concepts: [
      {
        heading: 'Bundling state + behavior with a Class',
        body: 'When a dictionary grows messy, a **`class`** groups data (`self.title`, `self.done`) with its actions (`mark_done()`) cleanly inside one reusable blueprint.',
      },
      {
        heading: 'Testing with pytest + real API calls',
        body: 'Write tiny `test_...()` functions using `assert` and run `pytest` in your **terminal** — instant green checkmarks prove your code works! Then call any **API** using `requests.get(url, timeout=10).json()` (always set a `timeout`!).',
      },
    ],
    glossaryIds: ['oop', 'api', 'json', 'venv', 'terminal'],
    codeTitle: 'tracker.py — tiny class + automated test',
    codeXRay: [
      { code: 'class LessonProgress:', explain: 'Blueprint representing one learner’s lesson state.', state: 'class ready' },
      { code: '    def __init__(self, title: str):', explain: 'Constructor called automatically when creating an instance.', state: 'initializer' },
      { code: '        self.title = title; self.done = False', explain: 'Stores per-object attributes cleanly.', state: 'done = False' },
      { code: '    def complete(self) -> None:', explain: 'Method flipping this lesson’s status.', state: 'method defined' },
      { code: '        self.done = True', explain: 'Updates only THIS lesson object.', state: 'done = True' },
      { code: 'def test_complete():', explain: 'pytest automatically discovers and runs every `test_*` function!', state: 'test ready' },
      { code: '    item = LessonProgress("SQL JOINs"); item.complete()', explain: 'Creates object and exercises its behavior.', state: 'arranged & acted' },
      { code: '    assert item.done is True', explain: 'Automated proof — turns red instantly if logic breaks later.', state: 'PASS ✓' },
    ],
    expectedOutput: '1 passed in 0.01s',
    tryIt: {
      task: 'After activating a `venv`, install `pytest` and `requests`, save `tracker.py`, and run `pytest tracker.py` in your terminal.',
      starter: 'pip install pytest requests\npytest tracker.py',
      solution: 'python -m pip install pytest requests\npython -m pytest tracker.py',
      note: 'Using `python -m pytest` guarantees you invoke the exact Python inside your active venv!',
    },
    quiz: [
      {
        q: 'Why should every `requests.get(url, ...)` call in production include `timeout=10`?',
        options: ['It increases download speed 10×', 'Without a timeout, a slow/dead remote API can hang your program forever', 'JSON fails to parse without it'],
        correct: 1,
        explanation: 'Network failures happen constantly — explicit timeouts keep backend services responsive.',
      },
    ],
    bugs: [
      { error: "TypeError: complete() takes 0 positional arguments but 1 was given", cause: 'Forgot `self` as the first parameter of a class method.', fix: 'Define `def complete(self):`.' },
    ],
    cs50pTag: 'CS50P Week 4, 5 & 8 · Libraries, pytest & OOP',
  },
];

export const PYTHON_MODULES = [
  { num: 1, title: 'Module 1 · Python First Steps', range: 'Lessons 1–3' },
  { num: 2, title: 'Module 2 · Decisions & Loops', range: 'Lessons 4–6' },
  { num: 3, title: 'Module 3 · Real Data Structures', range: 'Lessons 7–9' },
  { num: 4, title: 'Module 4 · Building Real Code', range: 'Lessons 10–12' },
];
