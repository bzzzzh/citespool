# CiteSpool private account-guidance template

This source template bundles a skill, not a service. It contains no hosted endpoint, registered connection, or secrets; it neither installs a plugin nor exposes new tools. The skill uses only tools that the active host already makes available and authorizes. Ordinary Chat and iPhone selection after one account-level setup still need real product validation; this layout does not prove activation.

The Agent Plugins package root is here: `plugin.json` plus `skills/citespool-research/SKILL.md`. The standard layout discovers `skills/` at the root. [Official packaging guide](https://developers.openai.com/plugins/build/plugins) · [Build skills](https://developers.openai.com/plugins/build/skills).

Only after separate approval and provider/visibility review:

- For a private registered connection, use the official plugin-creator workflow or an official registered-app export if available. Reference the genuine binding file as documented, only in a temporary owner-authorized package. Do not guess its internal format, commit private connection details, or use an app reference for a public submission.
- For an approved portable remote tool, add the documented server declaration to the release package. Do not add an example endpoint as if it were live or put owner credentials in the package. Listing review, publishing, and repository visibility are different decisions. See [the official submission guide](https://developers.openai.com/plugins/deploy/submission).

Maintainer check from the repository root: `node --test prototypes/account-plugin/test/package-layout.test.mjs`. This checks local files only. It does not start, connect, install, publish or configure anything. End users run no command.
