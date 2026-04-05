# Orchestrate | The Flow - Project Specifications

This document (`AGENTS.md`) contains the technical specifications, architecture, and project details to provide context for future AI Agents or developers assisting in the continuous development of the application.

## 1. General Description
**Orchestrate | The Flow** is a productivity, task management, and visual dashboard web application. It combines a rich, interactive, and modern interface with potential Artificial Intelligence capabilities using the Google Gemini API via Google AI Studio.

## 2. Technology Stack
The project uses modern frontend ecosystem tools heavily featuring React:
- **Core / Framework:** React 19 and Node.js for certain utilities.
- **Language:** TypeScript (Strict typing enabled).
- **Build Tool (Bundler):** Vite.
- **Styling:** Tailwind CSS v4, complemented with utilities for handling conditional classes such as `clsx` and `tailwind-merge`.
- **Iconography:** `lucide-react`.
- **Animations and Dynamic UI:** `motion` (Framer Motion).
- **AI Integration:** `@google/genai` package for consuming the Gemini SDK (Requires `GEMINI_API_KEY` environment variable).
- **Fonts:** Manrope (For headers or emphasized weight) and Inter (For the main body text).

## 3. Key Directory Structure
The project has the typical structure of a Vite + React project:

```text
/
├── .env.example        # Environment variables template (e.g., GEMINI_API_KEY)
├── package.json        # Dependencies and scripts
├── README.md           # Basic starter instructions for AI Studio app
├── vite.config.ts      # Vite bundler configuration
├── index.html          # HTML entry point (defines fonts)
└── src/
    ├── App.tsx         # Root component that handles the main Layout and navigation/views.
    ├── main.tsx        # React DOM injection.
    ├── index.css       # Global configuration and Tailwind CSS directives.
    ├── components/     # Visual and logical UI components.
    │   ├── Sidebar.tsx     # Side navigation bar.
    │   ├── TopNav.tsx      # Top toolbar.
    │   ├── Dashboard.tsx   # Main view; user summary.
    │   ├── Calendar.tsx    # Calendar and dates view.
    │   └── TaskDetail.tsx  # Deep view for tasks and execution.
    └── lib/
        └── utils.ts    # Auxiliary utility functions (typically twMerge).
```

## 4. UI Architecture
The application is a Single Page Application (SPA), where the `App.tsx` component manages the active view state manually (`dashboard`, `calendar`, `tasks`) without requiring a complex external routing library like `react-router-dom` at this time.
- Layout based on Flexbox containers.
- Responsive mode support: a general layout that pushes the main content upwards on medium screens using `md:ml-64` (reserving space for the `Sidebar`).
- CSS variables or custom Tailwind classes (`bg-background`, `text-on-background`) suggest deep customization for themes or dark mode.

## 5. Development Scripts
To run everyday operations in the project (from the console):
- **`npm run dev`**: Starts the Vite server on port `3000` accessible from host (`0.0.0.0`).
- **`npm run build`**: Packages the project for production deployment into the `dist` folder.
- **`npm run preview`**: Verifies locally that everything visually transpiled in the build is correct.
- **`npm run lint`**: Runs the TypeScript type checker (`tsc --noEmit`).

## 6. Guidelines and Rules for Code Agents
Any assistant or AI Agent is expected to incorporate the following conventions when modifying this repository:
1. **Language Policy**: ALL code, variables, functions, comments, commits, and documentation MUST BE WRITTEN IN ENGLISH. This is a strict rule to maintain consistency across the project.
2. **Strict Styling**: All styling must obligatorily come from Tailwind CSS, unless an inline style is indispensable for dynamic animations with Framer Motion or runtime calculations.
3. **CSS Utilities**: For assembling conditional CSS classes, it is mandatory to use the combined proxy function of `clsx` and `twMerge` (provided from `src/lib/utils.ts`).
4. **Animations**: Use micro-animations to provide the interface with a **"Premium"**, smooth, and refined character.
5. **Semantics**: TypeScript code must avoid `any` types, rely extensively on implicit typing, and provide precise interface declarations.
6. **Environment**: Avoid committing API keys or `.env.local` files (this file should already be considered in `.gitignore`).
