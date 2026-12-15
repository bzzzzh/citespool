# CiteSpool

[简体中文](docs/quickstart.zh-CN.md)

CiteSpool is an independent tool for reading public X posts and searching for them from a ChatGPT conversation. It keeps the original post link and distinguishes a full post, a preview, and a search result. It is not a general website reader.

## Copy into ChatGPT Work to prepare the private plugin from GitHub

> Use **https://github.com/bzzzzh/citespool** as the only project source. In this Work chat, use the official Sites build and hosting tools to create or reuse my **private, owner-only** CiteSpool Personal MCP backend from the current main commit. Follow the repository's Sites Worker build (`npm test`, `npm run build:sites`, `.openai/hosting.json`, `POST /mcp`). Do not make it public, replace any old plugin, use a paid X API, or substitute web search. Verify deployment, the private site-generated plugin entry, the three MCP tools, and a `citespool_health` receipt if tools allow. Then tell me how to Install or Connect in a new browser chat if needed. If you cannot use the Sites hosting tools, or a step fails, name that step and stop; do not fabricate a URL, plugin, or receipt.

The prompt can instruct a Work assistant with the right tools to do the setup for you; it is not itself an installer. The result depends on the tools that conversation can access. If the private plugin is already ready, use the web test above instead of creating another one.

## Try the personal plugin

1. Open [ChatGPT Plugins](https://chatgpt.com/plugins) on the web. Under **Personal → Created by you**, find the private **CiteSpool Personal** plugin created by a Sites deployment of this repository. Select **Install** or **Connect** only if prompted. If no listing appears, run the GitHub prompt above first, then return to step 1.
2. Start a new ordinary chat. If ChatGPT shows separate **Chat** and **Work** modes, select **Work**. Then select **CiteSpool Personal** with **+** or **@**, and paste: “Use CiteSpool Personal and call `citespool_health`. Return the version and receipt ID from the actual tool result. Do not use web search or invent a receipt.”
3. Then paste: “Use `read_x_test_fixture` with `https://x.com/fixture/status/2130000000000000001`. What is the sample about? Include its receipt ID and label it synthetic.” The answer should say **citing evidence**. This tests real tool invocation, not reading a live X post.
4. Try a real indexed search: “Use `search_x_posts` to find up to three public X post links for OpenAI Codex Windows. Give the receipt and label these as candidates, not verified post bodies.” No links or an error is possible; don't substitute web search when checking the plugin.

The personal backend exposes indexed search and synthetic read only. It does not return arbitrary real X post bodies. If you can run the CLI or stdio MCP locally, that alone does not establish that ordinary ChatGPT can use them.

### Optional: package an existing connection with Plugin Creator

Repository URL: `https://github.com/bzzzzh/citespool`. A URL or prompt alone is not an installer. A Work assistant with the Sites tools can use the prompt above to perform the actual deployment. The Sites route already creates a private plugin; no Creator step is needed. For an independently hosted, reachable, compatible MCP server, the [official personal setup](https://developers.openai.com/plugins/quickstart) provides **Add custom MCP server → Create as a plugin**. [Plugin Creator](https://developers.openai.com/plugins/build/plugins#package-with-plugin-creator) is optional after registration for packaging skills; it needs the registered MCP ID, not just the repo URL.

> @plugin-creator Use https://github.com/bzzzzh/citespool as the project source reference. Package a personal X-only plugin using my already registered MCP connection `<plugin_asdk_app_ID>`. Keep search candidates separate from full or synthetic post text. If I have not supplied a registered MCP ID, stop and tell me that registration is required. Do not use normal web search in place of the plugin, install anything on my behalf, or publish it.

Maintainers can run `npm test` and `npm run build:sites` (Node 22+). The resulting `dist/` is a Sites Worker artifact, not a public plugin ZIP or an anonymously accessible remote MCP. Keep access private and use the official Sites workflow to publish it for your account.

## What search results mean

Search uses a web index restricted to public X post results. It is not X-native, real-time, or exhaustive. A candidate link or preview is not the full post. If the tool cannot retrieve the body, it should say so rather than infer it from the snippet.

CiteSpool is not an official X tool. Deployments should use only sources authorized for the intended use. The [MIT license](LICENSE) covers the code, not third-party content. See [security and third-party content](SECURITY.md).
