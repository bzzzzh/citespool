# Maintainer preview

The homepage is for people who want to ask in ChatGPT. This document is for development and evidence review. The private preview has no live-source or public-account acceptance yet. A GitHub link is not an installation mechanism; a real Chat answer must be tied to an actual registered tool invocation. See [the official ChatGPT plugin flow](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt) and [the Sites owner setup](https://help.openai.com/en/articles/20001547-hosting-a-plugin-with-chatgpt-sites).

## Evidence model

**Full / partial / unknown / none** labels how much text was retrieved. Search candidates are only `indexed`; a candidate is not original text. `identity: matched` means the requested primary ID matched. It does not authenticate the author or check a claim. No body contains the full thread, attachments, or replies by default.

## Reproduce the original offline demo

From the source checkout with Node.js 22 or newer (no npm install or server needed):

```sh
node bin/citespool.js search synthetic
node bin/citespool.js gather synthetic --limit 2
npm test
```

![Selected fields from actual offline CLI output: two index candidates, followed by one full and one partial synthetic result. No claims were checked.](images/offline-evidence-demo.png)

This figure is selected output from two real, offline CLI runs, reformatted for readability. It is not a ChatGPT screen, iPhone screenshot, or live X result. No actual post was requested.

The CLI also offers `read` and `batch`. A compatible local MCP client can launch `node /absolute/path/to/src/mcp.js` as a local stdio server. These are developer entry points, not ChatGPT end-user steps. Do not submit fixture URLs to online providers.

For permitted live testing of the standalone project, online mode must be explicitly enabled. It uses FxEmbed for post bodies, X oEmbed previews after retryable failures, and Parallel indexed links. Explicit denials and rate limits stop fallback; an in-flight gather request may still finish. Providers may log requests. See [security and privacy](../SECURITY.md), [existing Reader audit](../AUDIT.md), and [roadmap](../ROADMAP.md).

## Release checks

Confirm permitted data access and cross-account distribution before attempting a public directory submission. Record install and permissions separately from each repeated ordinary Chat call. Verify Free and Plus iPhone compatibility independently. No provider key, private Site ID, authenticated owner data, or real user transcripts belong in the source or screenshots.
