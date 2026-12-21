export interface TerminalCommand {
  id: string;
  group: 'Identify & System' | 'Navigate Folders' | 'Files & Content' | 'Python, Node & Git' | 'Networking & Cyber';
  name: string;
  meaning: string;
  windows: string;
  unix: string;
  example: string;
  watchOut?: string;
}

export const TERMINAL_GROUPS: TerminalCommand['group'][] = [
  'Identify & System',
  'Navigate Folders',
  'Files & Content',
  'Python, Node & Git',
  'Networking & Cyber',
];

export const TERMINAL_COMMANDS: TerminalCommand[] = [
  // Identify & System
  {
    id: 'which-shell',
    group: 'Identify & System',
    name: 'Which shell am I using?',
    meaning: 'Checks whether your terminal is running PowerShell, cmd, Zsh, or Bash — the #1 thing to know before pasting commands.',
    windows: '$PSVersionTable.PSVersion',
    unix: 'echo $SHELL && ps -p $$ -o comm=',
    example: 'echo $SHELL   # /bin/zsh or /bin/bash',
    watchOut: 'In old Windows cmd.exe, `$PSVersionTable` says "not recognized" — that proves you are NOT in PowerShell.',
  },
  {
    id: 'whoami',
    group: 'Identify & System',
    name: 'whoami',
    meaning: 'Prints the exact username your terminal is acting as right now (vital for permissions & security).',
    windows: 'whoami',
    unix: 'whoami',
    example: 'whoami   # e.g. gyanp or root',
    watchOut: 'Avoid running everyday tutorials as `root` or Administrator unless required.',
  },
  {
    id: 'show-path',
    group: 'Identify & System',
    name: 'Inspect PATH',
    meaning: 'Lists every folder your OS searches when you type a command like `python` or `git`.',
    windows: '($env:PATH) -split ";"',
    unix: 'echo $PATH | tr ":" "\\n"',
    example: 'echo $PATH | tr ":" "\\n"',
  },
  {
    id: 'where-cmd',
    group: 'Identify & System',
    name: 'which / where.exe',
    meaning: 'Reveals the exact file path of a program your terminal executes when you type its name.',
    windows: 'where.exe python',
    unix: 'which python3',
    example: 'which python3   # confirms whether you are using venv or global Python',
  },
  {
    id: 'clear',
    group: 'Identify & System',
    name: 'clear',
    meaning: 'Wipes messy text off the terminal screen (does NOT delete any files or undo commands).',
    windows: 'clear   # or Ctrl + L',
    unix: 'clear   # or Ctrl + L',
    example: 'clear',
  },

  // Navigate Folders
  {
    id: 'pwd',
    group: 'Navigate Folders',
    name: 'pwd',
    meaning: 'Print Working Directory — tells you the exact folder you are standing inside right now.',
    windows: 'pwd',
    unix: 'pwd',
    example: 'pwd   # /Users/alex/dev/prompt-panda',
  },
  {
    id: 'ls',
    group: 'Navigate Folders',
    name: 'ls / dir',
    meaning: 'Lists all files and subfolders inside the current directory.',
    windows: 'ls   # alias for Get-ChildItem (use -Force to show hidden files)',
    unix: 'ls -la   # -l details, -a shows hidden dotfiles like .env and .git',
    example: 'ls -la',
  },
  {
    id: 'cd',
    group: 'Navigate Folders',
    name: 'cd',
    meaning: 'Change Directory — move into a subfolder (`cd apps`) or go up one level (`cd ..`).',
    windows: 'cd folder-name   # cd .. goes up; cd ~ goes home',
    unix: 'cd folder-name   # cd .. goes up; cd ~ goes home',
    example: 'cd projects && cd ..',
    watchOut: 'Wrap folder names containing spaces in quotes: `cd "My Projects"`.',
  },
  {
    id: 'mkdir',
    group: 'Navigate Folders',
    name: 'mkdir',
    meaning: 'Creates a brand-new folder.',
    windows: 'mkdir my-first-app',
    unix: 'mkdir -p my-first-app/src',
    example: 'mkdir python-practice && cd python-practice',
  },

  // Files & Content
  {
    id: 'create-file',
    group: 'Files & Content',
    name: 'Create empty file',
    meaning: 'Creates a blank file right from the terminal without opening Explorer/Finder.',
    windows: 'New-Item app.py -ItemType File',
    unix: 'touch app.py',
    example: 'touch hello.py',
  },
  {
    id: 'cat',
    group: 'Files & Content',
    name: 'cat / Get-Content',
    meaning: 'Prints a file’s contents quickly inside the terminal.',
    windows: 'Get-Content app.py',
    unix: 'cat app.py',
    example: 'cat app.py',
  },
  {
    id: 'cp-mv',
    group: 'Files & Content',
    name: 'cp / mv',
    meaning: '`cp` copies a file; `mv` moves OR renames a file.',
    windows: 'cp a.py b.py   # mv old.py new.py',
    unix: 'cp a.py b.py   # mv old.py new.py',
    example: 'mv draft.py main.py',
  },
  {
    id: 'grep',
    group: 'Files & Content',
    name: 'grep / Select-String',
    meaning: 'Searches inside files for a word or error message — a massive Computer Doctor superpower for huge logs!',
    windows: 'Select-String -Path app.log -Pattern "ERROR"',
    unix: 'grep -rn "ERROR" app.log',
    example: 'grep -i "error" server.log',
  },
  {
    id: 'rm',
    group: 'Files & Content',
    name: 'rm (Careful!)',
    meaning: 'Deletes files permanently (usually skips the Recycle Bin / Trash!).',
    windows: 'Remove-Item temp.txt',
    unix: 'rm temp.txt',
    example: 'rm old-note.txt',
    watchOut: 'NEVER copy-paste destructive `rm -rf` commands on folders you have not double-checked with `pwd` and `ls` first!',
  },

  // Python, Node & Git
  {
    id: 'python-run',
    group: 'Python, Node & Git',
    name: 'python / python3',
    meaning: 'Checks Python version or executes a `.py` file right in the terminal.',
    windows: 'python --version\npython app.py',
    unix: 'python3 --version\npython3 app.py',
    example: 'python3 hello.py',
  },
  {
    id: 'venv-cmd',
    group: 'Python, Node & Git',
    name: 'Create & activate venv',
    meaning: 'Creates an isolated Python environment inside `.venv/` so project libraries never clash.',
    windows: 'python -m venv .venv\n.venv\\Scripts\\Activate.ps1',
    unix: 'python3 -m venv .venv\nsource .venv/bin/activate',
    example: 'python -m pip install pytest',
  },
  {
    id: 'node-npm',
    group: 'Python, Node & Git',
    name: 'node / npm',
    meaning: 'Runs JavaScript files or installs/builds web projects.',
    windows: 'node -v && npm run build',
    unix: 'node -v && npm run build',
    example: 'npm install && npm run dev',
  },
  {
    id: 'git-core',
    group: 'Python, Node & Git',
    name: 'git status / add / commit / push',
    meaning: 'Your core daily Git loop: inspect changes → stage → save snapshot → upload to GitHub.',
    windows: 'git status\ngit add .\ngit commit -m "Add lesson 1"\ngit push',
    unix: 'git status\ngit add .\ngit commit -m "Add lesson 1"\ngit push',
    example: 'git log --oneline -5',
  },

  // Networking & Cyber
  {
    id: 'ping',
    group: 'Networking & Cyber',
    name: 'ping',
    meaning: 'Tests if another server is reachable and measures round-trip delay in milliseconds.',
    windows: 'ping -n 4 github.com',
    unix: 'ping -c 4 github.com',
    example: 'ping -c 4 1.1.1.1',
  },
  {
    id: 'curl',
    group: 'Networking & Cyber',
    name: 'curl',
    meaning: 'Sends real HTTP/API requests straight from the terminal and shows headers or JSON.',
    windows: 'curl.exe -I https://github.com',
    unix: 'curl -I https://github.com',
    example: 'curl https://api.github.com/zen',
  },
  {
    id: 'nslookup',
    group: 'Networking & Cyber',
    name: 'nslookup',
    meaning: 'Queries DNS to reveal the IP address behind any domain name.',
    windows: 'nslookup github.com',
    unix: 'nslookup github.com',
    example: 'nslookup example.com',
  },
  {
    id: 'ports',
    group: 'Networking & Cyber',
    name: 'Check open ports',
    meaning: 'Shows which programs are listening on local ports (essential when fixing `EADDRINUSE`!).',
    windows: 'netstat -ano | findstr :3000',
    unix: 'lsof -i :3000   # or ss -tulpn',
    example: 'lsof -i :4321',
  },
];
