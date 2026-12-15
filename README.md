# CiteSpool

[简体中文](docs/quickstart.zh-CN.md)

CiteSpool is an independent tool for reading public X posts and searching for them from a ChatGPT conversation. It keeps the original post link and distinguishes a full post, a preview, and a search result. It is not a general website reader.

## Examples

In a new ChatGPT chat, select **CiteSpool Personal** from **+** or **@** first. Replace the placeholder with a public X post URL.

```text
@CiteSpool Personal Read this X post. Show only the post and its original link: <paste an X post link>
@CiteSpool Personal Find three public X posts about the Artemis II Moon mission.
@CiteSpool Personal Search X for “OpenAI Codex updates,” then read the two most relevant posts. Show each post and its original link; say if the text is unavailable.
```

For receipts or other diagnostic details, ask explicitly.

## Copy into ChatGPT Work to prepare the private plugin from GitHub

> Use **https://github.com/bzzzzh/citespool** as the only project source. In this Work chat, use the official Sites build and hosting tools to create or reuse my **private, owner-only** CiteSpool Personal MCP backend from the current main commit. Follow the repository's Sites Worker build (`npm test`, `npm run build:sites`, `.openai/hosting.json`, `POST /mcp`). Do not make it public, replace any old plugin, use a paid X API, or substitute web search. Confirm owner-only access before setting the Sites backend environment `CITESPOOL_PRIVATE_FX_READ=1` for this personal deployment; do not set it for a public deployment. Verify `citespool_health` reports `fxembed_public_post` and `read_x_post` appears. Verify one direct public-post lookup yourself if tool access allows; report its coverage and receipt, never invent one. Then tell me how to Install or Connect in a new browser chat if needed. If you cannot use the Sites hosting tools, or a step fails, name that step and stop; do not fabricate a URL, plugin, or receipt.

The prompt can instruct a Work assistant with the right tools to do the setup for you; it is not itself an installer. The result depends on the tools that conversation can access. If the private plugin is already ready, use the steps below instead of creating another one.

## Use the personal plugin

1. Open [ChatGPT Plugins](https://chatgpt.com/plugins) on the web. Under **Personal → Created by you**, find the private **CiteSpool Personal** plugin created by a Sites deployment of this repository. Select **Install** or **Connect** only if prompted. If no listing appears, run the GitHub prompt above first, then return to step 1.
2. Start a new ordinary ChatGPT chat. Work is only needed for the initial setup above. Pick **CiteSpool Personal** with **+** or **@**. Paste a public X post URL to read the post, or ask for relevant X posts by keyword. No fixture or health check is required during everyday use.

Reads use the [FxEmbed public post API](https://docs.fxembed.com/api/introduction/) for one post at a time, without an X API key. On a matching response, the tool returns the post text and its original X link by default, with a brief caveat if the text may be incomplete. Some posts are unavailable or return only an excerpt. The private deployment stops rather than switching sources on a provider error. Results are not independently fact-checked.

### Optional: package an existing connection with Plugin Creator

Repository URL: `https://github.com/bzzzzh/citespool`. A URL or prompt alone is not an installer. A Work assistant with the Sites tools can use the prompt above to perform the actual deployment. The Sites route already creates a private plugin; no Creator step is needed. For an independently hosted, reachable, compatible MCP server, the [official personal setup](https://developers.openai.com/plugins/quickstart) provides **Add custom MCP server → Create as a plugin**. [Plugin Creator](https://developers.openai.com/plugins/build/plugins#package-with-plugin-creator) is optional after registration for packaging skills; it needs the registered MCP ID, not just the repo URL.

> @plugin-creator Use https://github.com/bzzzzh/citespool as the project source reference. Package a personal X-only plugin using my already registered MCP connection `<plugin_asdk_app_ID>`. Keep search candidates separate from provider-returned post text. If I have not supplied a registered MCP ID, stop and tell me that registration is required. Do not use normal web search in place of the plugin, install anything on my behalf, or publish it.

Maintainers can run `npm test` and `npm run build:sites` (Node 22+). The resulting `dist/` is a Sites Worker artifact, not a public plugin ZIP or an anonymously accessible remote MCP. Keep access private and use the official Sites workflow to publish it for your account.

## What search results mean

Search uses a web index restricted to public X post results. It is not X-native, real-time, or exhaustive. A candidate link or preview is not the full post. If the tool cannot retrieve the body, it should say so rather than infer it from the snippet.

CiteSpool is not an official X tool. Deployments should use only sources authorized for the intended use. The [MIT license](LICENSE) covers the code, not third-party content. See [security and third-party content](SECURITY.md).
