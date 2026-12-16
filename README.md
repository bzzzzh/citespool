# CiteSpool

[简体中文](docs/quickstart.zh-CN.md)

**Read and find public X posts without leaving ChatGPT.** Skip the extra tabs and copying entire posts. Paste a link or ask for a topic to get the point and a link back to the original. You can ask follow-up questions, summarize, or compare posts right in the same chat.

## See an example

**You send:** “Read this X post: https://x.com/NASA/status/2039473910987534599”

**You get (example summary):**
> **NASA · April 1, 2026**  
> NASA announced that the four-person Artemis II mission had lifted off from Kennedy Space Center on its trip around the Moon. [Original post](https://x.com/NASA/status/2039473910987534599)

## Get started in three steps

1. **Check whether it’s connected.** Open [ChatGPT Plugins](https://chatgpt.com/plugins) on the web, select **Personal → Created by you**, and look for **CiteSpool Personal**. If you see **Install** or **Connect**, select it.
2. **Don’t see it yet?** Follow [First-time private setup](#first-time-private-setup) below once, then return to step 1.
3. **Open a regular ChatGPT chat.** Paste a public X post link or ask for posts on a topic. No need to @mention the app each time. If it isn’t selected, or you want to make sure CiteSpool is used, choose **CiteSpool Personal** with **+** or **@**.

## Copy a prompt

- **Read a post:** `Read this X post: <link>. Give me the key point and the original link.`
- **Find posts:** `Find three public X posts about the Artemis II Moon mission.`
- **Find, read, and compare:** `Find two public X posts about Artemis II. Read them and compare what they say.`
- **A public post won’t open:** `Use CiteSpool to read this public X post: <link>. Show the available text and original link. If you only get an excerpt or can’t read it, say so.`

## First-time private setup

A GitHub link doesn’t install anything. If your ChatGPT Work conversation has the Sites tools, expand the prompt below and paste it into Work. It asks the assistant to create or reuse a private instance for your account. Only the owner can use that instance. Once setup is complete, return to step 1; you don’t need Work for everyday use.

<details>
<summary>Show the Work setup prompt</summary>

> Use **https://github.com/bzzzzh/citespool** as the only project source. In this Work chat, use the official Sites build and hosting tools to create or reuse my **private, owner-only** CiteSpool Personal MCP backend from the current main commit. Follow the repository's Sites Worker build (`npm test`, `npm run build:sites`, `.openai/hosting.json`, `POST /mcp`). Do not make it public, replace any old plugin, use a paid X API, or substitute web search. Confirm owner-only access before setting the Sites backend environment `CITESPOOL_PRIVATE_FX_READ=1` for this personal deployment; do not set it for a public deployment. Verify `citespool_health` reports `fxembed_public_post` and `read_x_post` appears. Verify one direct public-post lookup yourself if tool access allows; report its coverage and receipt, never invent one. Then tell me how to Install or Connect in a new browser chat if needed. If you cannot use the Sites hosting tools, or a step fails, name that step and stop; do not fabricate a URL, plugin, or receipt.

</details>

<details>
<summary>What can CiteSpool read or find?</summary>

Search uses a web index restricted to public X post results. It is not X-native, real-time, or exhaustive. A candidate link or preview is not the full post. If the tool cannot retrieve the body, it should say so rather than infer it from the snippet.

CiteSpool is not an official X tool. Deployments should use only sources authorized for the intended use. The [MIT license](LICENSE) covers the code, not third-party content. See [security and third-party content](SECURITY.md).

</details>

<details>
<summary>Optional: for maintainers and Plugin Creator</summary>

Repository URL: `https://github.com/bzzzzh/citespool`. A URL or prompt alone is not an installer. A Work assistant with the Sites tools can use the prompt above to perform the actual deployment. The Sites route already creates a private plugin; no Creator step is needed. For an independently hosted, reachable, compatible MCP server, the [official personal setup](https://developers.openai.com/plugins/quickstart) provides **Add custom MCP server → Create as a plugin**. [Plugin Creator](https://developers.openai.com/plugins/build/plugins#package-with-plugin-creator) is optional after registration for packaging skills; it needs the registered MCP ID, not just the repo URL.

> @plugin-creator Use https://github.com/bzzzzh/citespool as the project source reference. Package a personal X-only plugin using my already registered MCP connection `<plugin_asdk_app_ID>`. Keep search candidates separate from provider-returned post text. If I have not supplied a registered MCP ID, stop and tell me that registration is required. Do not use normal web search in place of the plugin, install anything on my behalf, or publish it.

Maintainers can run `npm test` and `npm run build:sites` (Node 22+). The resulting `dist/` is a Sites Worker artifact, not a public plugin ZIP or an anonymously accessible remote MCP. Keep access private and use the official Sites workflow to publish it for your account.

</details>
