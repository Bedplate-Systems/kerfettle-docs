# Documentation workflow

- Read the matching compiler, extension or integration change and its tests before editing a guide. Verify against the version being documented.
- Update the affected MDX when a feature or fix changes syntax, CLI commands, installation, diagnostics, ABI, platform support, observable behavior or limitations. Prepare the docs commit as part of the same task and link it to the implementation change. Update the published guide as soon as the behavior is available.
- Put the shortest working path first. Move detailed rules into the reference. Explain new terms on first use and link to the authoritative specification. Prefer one maintained example per workflow. State prerequisites, expected output and relevant limitations.
- Execute changed commands and examples against the documented release. Run `npm ci` and `npm run build`. Check navigation when moving pages. Confirm deployment when publishing.
- Preserve existing work. Use small reviewed commits and avoid destructive Git operations or force pushes.
