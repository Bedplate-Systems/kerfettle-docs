# Kerfettle documentation

The guides describe Kerfettle 0.1.8, from a first program through C and C++ integration. Read the [documentation site](https://bedplate-systems.github.io/kerfettle-docs/) or browse the [MDX source](src/content/docs).

Install Node.js 24 and run `npm ci` followed by `npm run dev`. Run `npm run check` for TypeScript and Astro checks, then `npm run build` to produce the static site. GitHub Actions builds pull requests and publishes pushes to `main` to GitHub Pages.

Starlight renders the MDX guides and provides search. The landing page uses a React and TypeScript component to switch between and copy three real code examples. The examples describe native code and can be run with the local toolchain. The code-block grammar comes from the [VS Code extension](https://github.com/Bedplate-Systems/kerfettle-vscode/blob/bdf155f/syntaxes/kerfettle.tmLanguage.json). Keep that copy aligned when syntax changes. The Kerfettle mark comes from the [Bedplate Systems brand assets](https://github.com/Bedplate-Systems/.github/tree/main/assets/kerfettle).

The [compiler repository](https://github.com/Bedplate-Systems/kerfettle) owns the language specification and ABI. Keep the guides consistent with both. See [AGENTS.md](AGENTS.md) for the documentation workflow.

[Apache License 2.0](LICENSE).
