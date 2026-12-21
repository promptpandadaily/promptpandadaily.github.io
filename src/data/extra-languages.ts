import type { CodeXRayLine, BugEntry } from './curriculum';

export interface ExtraLangGuide {
  id: 'c' | 'cpp' | 'java' | 'csharp' | 'go' | 'rust';
  name: string;
  tagline: string;
  compileCmd: string;
  sandboxUrl: string;
  whyLearn: string;
  basics: { heading: string; text: string }[];
  codeXRay: CodeXRayLine[];
  bugs: BugEntry[];
  bestFreeCourse: { label: string; url: string };
}

export const EXTRA_LANG_GUIDES: ExtraLangGuide[] = [
  {
    id: 'c',
    name: 'C',
    tagline: 'See raw RAM, pointers & how operating systems actually work (Harvard CS50x).',
    compileCmd: 'gcc main.c -o main && ./main',
    sandboxUrl: 'https://www.programiz.com/c-programming/online-compiler/',
    whyLearn: 'C removes all training wheels. Even if you ship Python daily, learning basic C reveals what variables, strings, stacks, heaps, and security buffer overflows really look like inside computer memory.',
    basics: [
      { heading: 'Variables & Types', text: 'Every variable must declare its exact type first: `int age = 30;`, `float price = 9.5;`, `char grade = \'A\';`. Always end statements with `;`.' },
      { heading: 'Loops & Decisions', text: 'Uses `{}` curly braces instead of Python indentation: `for (int i = 0; i < 3; i++) { printf("%d\\n", i); }`.' },
      { heading: 'Compiled Language', text: 'You run `gcc` once to translate human C code into a super-fast binary file, then execute that binary.' },
    ],
    codeXRay: [
      { code: '#include <stdio.h>', explain: 'Imports standard input/output so `printf()` exists.', state: 'header loaded' },
      { code: 'int main(void) {', explain: 'Every C program starts running strictly inside `main()`.', state: 'entry point' },
      { code: '    int sum = 0;', explain: 'Declares an integer box initialized to 0 (uninitialized C vars hold random garbage!).', state: 'sum = 0' },
      { code: '    for (int i = 1; i <= 3; i++) { sum += i; }', explain: 'Starts at 1, stops after 3, adds 1+2+3 = 6.', state: 'sum = 6' },
      { code: '    printf("Sum: %d\\n", sum);', explain: '`%d` is a placeholder printing an integer cleanly.', state: 'prints Sum: 6' },
      { code: '    return 0;', explain: 'Tells the OS the program finished with zero errors.', state: 'exit OK' },
      { code: '}', explain: 'Closes `main()`.', state: 'done' },
    ],
    bugs: [
      { error: 'Segmentation fault (core dumped)', cause: 'Dereferenced invalid/NULL memory or went past array end.', fix: 'Compile with `-g -fsanitize=address` to see the exact failing line.' },
      { error: 'error: expected \';\' before \'return\'', cause: 'Missing semicolon on the line above.', fix: 'Check the line directly BEFORE the reported line number.' },
    ],
    bestFreeCourse: { label: 'Harvard CS50x (Free)', url: 'https://cs50.harvard.edu/x/' },
  },
  {
    id: 'cpp',
    name: 'C++',
    tagline: 'Blazing-fast engines, games, robotics, competitive DSA & llama.cpp inference.',
    compileCmd: 'g++ main.cpp -o main && ./main',
    sandboxUrl: 'https://www.programiz.com/cpp-programming/online-compiler/',
    whyLearn: 'Builds on C by adding classes, safe containers (`std::vector`, `std::unordered_map`), and templates — powering browsers, Unreal Engine, and local LLM inference engines.',
    basics: [
      { heading: 'Modern Containers > Raw Arrays', text: 'Prefer `std::vector<int>` and `std::string` instead of raw C pointers when starting out — safer and cleaner.' },
      { heading: 'Printing & Input', text: '`std::cout << "Hi\\n";` prints out; `std::cin >> x;` reads input.' },
      { heading: 'Fast O(1) Lookups', text: '`std::unordered_map` is the C++ twin of Python dictionaries.' },
    ],
    codeXRay: [
      { code: '#include <iostream>', explain: 'Gives access to `std::cout` for printing.', state: 'stream ready' },
      { code: '#include <vector>', explain: 'Brings in dynamic growable arrays (`std::vector`).', state: 'vector ready' },
      { code: 'int main() {', explain: 'Program entry point.', state: 'starts' },
      { code: '    std::vector<int> nums = {10, 20, 30};', explain: 'Stores 3 integers safely.', state: '3 elements' },
      { code: '    for (int n : nums) std::cout << n << " ";', explain: 'Clean range-based loop (just like Python `for n in nums`)!', state: 'prints 10 20 30' },
      { code: '    return 0;', explain: 'Clean exit code 0.', state: 'exit OK' },
      { code: '}', explain: 'Closes `main()`.', state: 'done' },
    ],
    bugs: [
      { error: 'undefined reference to `func()`', cause: 'Declared function in header without compiling its implementation `.cpp`.', fix: 'Pass all `.cpp` files to `g++ file1.cpp file2.cpp -o app`.' },
    ],
    bestFreeCourse: { label: 'LearnCpp.com (Free)', url: 'https://www.learncpp.com/' },
  },
  {
    id: 'java',
    name: 'Java',
    tagline: 'Enterprise backends, banking systems, Android & legacy integrations (big FDE bonus!).',
    compileCmd: 'javac Main.java && java Main',
    sandboxUrl: 'https://www.programiz.com/java-programming/online-compiler/',
    whyLearn: 'Millions of banks, hospitals, and enterprise backends run Java. Being able to read Java services, debug `NullPointerException`, and wire clean APIs around them is a huge enterprise career edge.',
    basics: [
      { heading: 'Everything Lives Inside a Class', text: 'Unlike Python scripts, Java wraps code inside `public class Main { ... }` — and the filename MUST match (`Main.java`).' },
      { heading: 'Static Types + Garbage Collection', text: 'You declare types (`String`, `int`, `ArrayList<String>`), and Java’s JVM automatically frees unused memory.' },
      { heading: 'Write Once, Run Anywhere', text: '`javac` compiles to bytecode `.class`, which runs identically on Windows, Mac, and Linux via the JVM.' },
    ],
    codeXRay: [
      { code: 'public class Main {', explain: 'Matches filename `Main.java` exactly (case-sensitive!).', state: 'class opened' },
      { code: '    public static void main(String[] args) {', explain: 'Exact signature the JVM looks for to launch the app.', state: 'entry point' },
      { code: '        String name = "Panda";', explain: 'Java uses double quotes & capital `String`.', state: 'name = "Panda"' },
      { code: '        if (name != null) {', explain: 'Classic guard preventing `NullPointerException`!', state: 'null-safe' },
      { code: '            System.out.println("Hi " + name);', explain: 'Prints text with a newline.', state: 'prints Hi Panda' },
      { code: '        }', explain: 'Closes if block.', state: 'done' },
      { code: '    }', explain: 'Closes main().', state: 'done' },
      { code: '}', explain: 'Closes class Main.', state: 'exit OK' },
    ],
    bugs: [
      { error: 'NullPointerException', cause: 'Called a method on a variable that holds `null`.', fix: 'Check `if (x != null)` before using it, or initialize objects clearly.' },
      { error: 'class Main is public, should be declared in a file named Main.java', cause: 'Filename does not match the `public class` name.', fix: 'Rename file to match exact spelling and capitalization.' },
    ],
    bestFreeCourse: { label: 'University of Helsinki MOOC.fi Java (Free)', url: 'https://java-programming.mooc.fi/' },
  },
  {
    id: 'csharp',
    name: 'C# (.NET)',
    tagline: 'Enterprise web apps, Windows desktop tools, Unity games & Microsoft’s free certified track.',
    compileCmd: 'dotnet new console -o App && cd App && dotnet run',
    sandboxUrl: 'https://dotnetfiddle.net/',
    whyLearn: 'C# blends clean modern syntax with huge enterprise demand, Unity game development, and a completely free official Microsoft + freeCodeCamp certification.',
    basics: [
      { heading: 'Strongly Typed & Clean', text: '`string name = "Panda";`, `int count = 3;`, and modern top-level statements skip boilerplate class wrappers.' },
      { heading: 'LINQ Queries Built In', text: 'Query lists and databases right inside C# syntax — feels wonderfully close to SQL.' },
      { heading: 'Free Official Certificate', text: 'Complete freeCodeCamp’s Foundational C# with Microsoft track to earn a verifiable co-branded certificate.' },
    ],
    codeXRay: [
      { code: 'string name = "Panda";', explain: 'Declares a strongly typed text string.', state: 'name = "Panda"' },
      { code: 'int[] scores = { 80, 95, 100 };', explain: 'Fixed array of 3 integers.', state: '3 scores' },
      { code: 'foreach (int s in scores) {', explain: 'Loops safely through every item — just like Python `for s in scores`!', state: 'iterates' },
      { code: '    Console.WriteLine($"Score: {s}");', explain: '`$"..."` interpolates variables cleanly (like Python f-strings!).', state: 'prints scores' },
      { code: '}', explain: 'Closes loop.', state: 'done' },
    ],
    bugs: [
      { error: 'CS0103: The name does not exist in the current context', cause: 'Typo in variable/method name or missing `using System;` import.', fix: 'Check exact capitalization (`Console.WriteLine`, not `console.writeline`).' },
    ],
    bestFreeCourse: { label: 'freeCodeCamp Foundational C# (Free Cert)', url: 'https://www.freecodecamp.org/learn/foundational-c-sharp-with-microsoft/' },
  },
  {
    id: 'go',
    name: 'Go (Golang)',
    tagline: 'Simple, fast cloud APIs powering Docker, Kubernetes, Terraform & modern DevOps.',
    compileCmd: 'go run main.go',
    sandboxUrl: 'https://go.dev/play/',
    whyLearn: 'Go feels almost as readable as Python while compiling into tiny, ultra-fast standalone binaries with built-in concurrency (`goroutines`).',
    basics: [
      { heading: 'Tiny Language, Zero Bloat', text: 'Only ~25 keywords! `name := "Gyan"` infers the type automatically inside functions.' },
      { heading: 'One Loop Keyword Only', text: 'Go has NO `while` keyword — `for` handles counting loops, collection loops, and while-style conditions.' },
      { heading: 'Explicit Errors', text: 'Functions return `(value, err)` so errors are handled visibly right where they happen instead of surprising you later.' },
    ],
    codeXRay: [
      { code: 'package main', explain: 'Marks this file as a runnable executable program.', state: 'main pkg' },
      { code: 'import "fmt"', explain: 'Imports Go’s formatting/printing package.', state: 'fmt loaded' },
      { code: 'func main() {', explain: 'Program entry point.', state: 'starts' },
      { code: '    for i := 0; i < 3; i++ {', explain: '`:=` declares and infers `i` as int inside the loop.', state: 'i = 0,1,2' },
      { code: '        fmt.Println("Step", i)', explain: 'Prints Step 0, Step 1, Step 2.', state: 'printed' },
      { code: '    }', explain: 'Closes loop.', state: 'done' },
      { code: '}', explain: 'Closes main.', state: 'exit OK' },
    ],
    bugs: [
      { error: 'declared and not used / imported and not used', cause: 'Go strictly refuses to compile unused variables or imports.', fix: 'Use the variable, remove it, or assign to blank identifier `_`.' },
    ],
    bestFreeCourse: { label: 'A Tour of Go (Official & Free)', url: 'https://go.dev/tour/' },
  },
  {
    id: 'rust',
    name: 'Rust',
    tagline: 'C-level speed with compile-time memory safety — loved for modern CLI & security tools.',
    compileCmd: 'rustc main.rs && ./main',
    sandboxUrl: 'https://play.rust-lang.org/',
    whyLearn: 'Eliminates whole classes of memory-corruption CVEs (use-after-free, buffer overflows) BEFORE your code ever runs, using its famous Ownership & Borrowing system.',
    basics: [
      { heading: 'Immutable by Default', text: '`let x = 5;` cannot be accidentally overwritten! Write `let mut x = 5;` only when you explicitly want mutation.' },
      { heading: 'Ownership (1 Sentence)', text: 'Every value has exactly one owner; when the owner leaves scope, Rust frees memory automatically with zero garbage collector pause.' },
      { heading: 'Friendly Compiler Errors', text: 'Rust’s compiler literally prints arrows showing the exact line and suggests the exact fix.' },
    ],
    codeXRay: [
      { code: 'fn main() {', explain: 'Entry point (`fn` defines a function).', state: 'starts' },
      { code: '    let mut total = 0;', explain: '`mut` explicitly allows updating `total`.', state: 'total = 0' },
      { code: '    for i in 1..=3 {', explain: '`..=` is inclusive range: 1, 2, AND 3!', state: 'i = 1,2,3' },
      { code: '        total += i;', explain: 'Adds each number cleanly.', state: 'total = 6' },
      { code: '    }', explain: 'Closes loop.', state: 'done' },
      { code: '    println!("Total: {}", total);', explain: '`!` marks a macro (`println!` formats safely at compile time).', state: 'prints Total: 6' },
      { code: '}', explain: 'Closes main.', state: 'exit OK' },
    ],
    bugs: [
      { error: 'cannot assign twice to immutable variable', cause: 'Forgot `mut` when declaring a variable you modify later.', fix: 'Change `let x = 0;` to `let mut x = 0;`.' },
    ],
    bestFreeCourse: { label: 'The Rust Programming Language Book (Free)', url: 'https://doc.rust-lang.org/book/' },
  },
];
