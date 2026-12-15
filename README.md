# CiteSpool

Public X posts, with sources and completeness labels. CiteSpool keeps search-index candidates, retrieved text, primary-ID matching, and claim verification separate.

## Quick start (Node.js 22+)

From the source checkout, run:

```sh
npm test
node bin/citespool.js read https://x.com/fixture/status/2130000000000000001
node bin/citespool.js search synthetic
node bin/citespool.js gather synthetic --limit 2
node bin/citespool.js batch https://x.com/fixture/status/2130000000000000001 https://x.com/fixture/status/2130000000000000002
```

The default uses synthetic offline fixtures: no accounts, server, or npm dependencies. Do not use fixture URLs online.

## Optional online mode

Where you have permission, add `--online` before the CLI subcommand and replace the fixture with a permitted public status URL or public keywords. Your process contacts fixed public providers directly. CiteSpool does not load an API key or automatically switch to a paid service. Parallel discovery is not real-time, exhaustive, or original text. Upstream access and limits are not guaranteed. See [SECURITY.md](SECURITY.md).

## Evidence and clients

`identity:matched` means the primary ID matched, not that claims or authorship were independently verified. `fact_check:not_checked` is explicit. Full means a provider returned a post body, not replies, attachments, or a thread. A successful empty search is distinct from an error. Batch retains input order and deduplicates reads by ID.

For a local MCP client, use command `node` with argument `/absolute/path/to/src/mcp.js` (stdio, offline). Add the separate argument `--online` only if authorized. Neither local MCP nor Bohan's existing private plugin establishes cross-account installation, public hosted MCP, or ordinary ChatGPT iPhone compatibility for CiteSpool.
