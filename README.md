# Experimental Linter Setup on Next.js

This is a modern Next.js application built with TypeScript, Tailwind CSS, and a robust development workflow designed to catch errors before they reach production.

## 🚀 Getting Started

This project uses **[Bun](https://bun.sh)** as the package manager for high-performance dependency management and script execution.

### Prerequisites

- **Bun** (v1.2+ recommended) installed on your machine.
- **Visual Studio Code** (highly recommended for the integrated workflow).

### Installation

```bash
bun install

```

### Development Server

```bash
bun dev

```

Open [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) with your browser to see the result.

---

## 🛠 Development Workflow

We use a "Quality Pipeline" that automates code standards from the moment you save a file to the moment you commit code.

### 1. Linting & Formatting

- **ESLint (v9+)**: Uses the modern "Flat Config" system for faster, more explicit static analysis.
- **Prettier**: Handles code aesthetics. It includes the `prettier-plugin-tailwindcss` to automatically sort Tailwind classes by importance (layout → spacing → colors).
- **Editor Automation**: VS Code is configured to **Auto-Fix** lint errors, **Organize Imports**, and **Format** code every time you save.

### 2. Git Hooks (Husky)

Strict hooks are in place to ensure the repository remains stable:

- **`pre-commit`**:

1. Runs `lint-staged` (only lints/formats files you changed).
2. Runs a **full production build** (`bun run build`). If the build fails, the commit is blocked.

- **`commit-msg`**: Validates your message against Conventional Commits.
- **`post-merge`**: Automatically runs `bun install` after you pull or merge code to ensure your local `node_modules` match the remote.

### 3. Commit Guidelines

We follow the **Conventional Commits** specification: `type(scope): description`.

**Common Types:**

- `feat`: A new feature
- `fix`: A bug fix
- `chore`: Maintenance (updating dependencies, configs, etc.)
- `docs`: Documentation changes

**Our Balanced Rules:**

- **Header Length**: Up to **200 characters** (standard is 72).
- **Case Sensitivity**: Allowed (e.g., `feat: Update ESLint` is valid).
- **Punctuation**: Ending subjects with a period is allowed.

---

## 💻 VS Code Integration

This project is optimized for VS Code. Upon opening, you will be prompted to install:

- **ESLint & Prettier**: For real-time feedback.
- **Tailwind Fold**: To keep JSX readable by hiding long class strings.
- **Console Ninja**: To see console output inline without switching to the browser.
- **Dracula Theme**: For a consistent, high-contrast visual environment.

---

## 🏗 Scripts

| Script       | Action                                                 |
| ------------ | ------------------------------------------------------ |
| `bun dev`    | Starts development server with Turbopack.              |
| `bun build`  | Compiles an optimized production build.                |
| `bun lint`   | Manually runs ESLint across all files.                 |
| `bun format` | Manually runs Prettier to fix formatting project-wide. |

---

## 🆘 Troubleshooting

**Hooks aren't running?**
If you don't see the build starting when you commit, run:

```bash
bun run prepare

```

**Prettier isn't formatting on save?**

1. Ensure the **Prettier** extension is installed.
2. If prompted by VS Code, allow the **ESLint** extension to use the `eslint.config.mjs` file.
3. Check the **Output** tab in VS Code and select "Prettier" from the dropdown to see error logs.
