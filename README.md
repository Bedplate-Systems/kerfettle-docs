# Kerfettle documentation

The guides describe Kerfettle 0.1.12, from a first program through C and C++ integration. Read the [documentation site](https://bedplate-systems.github.io/kerfettle-docs/) or browse the [MDX source](src/content/docs).

Install Node.js 24 and run `npm ci` followed by `npm run dev`. Run `npm run check` for TypeScript and Astro checks, then `npm run build` to produce the static site. GitHub Actions builds pull requests and publishes pushes to `main` to GitHub Pages.

Starlight renders the MDX guides and provides search. The landing page uses a React and TypeScript component to switch between and copy three real code examples. The examples describe native code and can be run with the local toolchain. The code-block grammar comes from the [VS Code extension](https://github.com/Bedplate-Systems/kerfettle-vscode/blob/59e25cb6563076cb08594efec9bceb1a711a91ca/syntaxes/kerfettle.tmLanguage.json). Keep that copy aligned when syntax changes. The Kerfettle mark comes from the [Bedplate Systems brand assets](https://github.com/Bedplate-Systems/.github/tree/main/assets/kerfettle).

## Browser playground

The playground runs the same WebAssembly checker bridge as the VS Code extension. It fetches the compiled checker from this site and checks examples and generates LLVM IR inside a Web Worker. It does not send source to a server. Update the version shown in the playground and the pinned bridge revision together when updating the compiler.

To test the playground locally, install Rust with Cargo and run these commands from the documentation repository root.

```sh
git clone https://github.com/Bedplate-Systems/kerfettle-vscode.git .checker-source
git -C .checker-source switch --detach 59e25cb6563076cb08594efec9bceb1a711a91ca
rustup target add wasm32-unknown-unknown
cargo build --manifest-path .checker-source/checker/Cargo.toml --target wasm32-unknown-unknown --release --locked
cp .checker-source/checker/target/wasm32-unknown-unknown/release/kerfettle_editor_checker.wasm public/checker-0.1.12.wasm
npm test
npm run dev
```

Open the playground from the home page and run **Check code** or **Show LLVM IR**. On Windows PowerShell, `cp` is an alias for `Copy-Item`. GitHub Actions rebuilds and tests the checker on each publish.

The [compiler repository](https://github.com/Bedplate-Systems/kerfettle) owns the language specification and ABI. Keep the guides consistent with both. See [AGENTS.md](AGENTS.md) for the documentation workflow.

[Apache License 2.0](LICENSE).
