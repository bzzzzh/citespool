# CiteSpool

[简体中文](docs/quickstart.zh-CN.md)

**Look up public X posts in ChatGPT, like a normal conversation.** Once CiteSpool is connected, paste a link or ask for posts on a topic. No need to manually @mention the app every time.

- **Read without leaving the chat.** Paste a link instead of copying the entire post.
- **Search, read, and follow up in the same chat.** Ask for related posts, a summary, or how two posts compare.
- **Keep the source in view.** Get the post content and original link, without a technical report. If only an excerpt is available, CiteSpool can say so.

## Try it in an ordinary ChatGPT chat

```text
Read this X post: <paste a public X post link>
Find three public X posts about the Artemis II Moon mission.
Find two posts about OpenAI Codex updates, read them, and compare what they say.
```

**A public X post you can't open?** Copy this prompt, with no manual @mention:

> Use CiteSpool to read this X post: <link>. Show the available post text and original link. If you can only get an excerpt or can’t retrieve the post, say so.

## Copy into ChatGPT Work to prepare the private plugin from GitHub

> Use **https://github.com/bzzzzh/citespool** as the only project source. In this Work chat, use the official Sites build and hosting tools to create or reuse my **private, owner-only** CiteSpool Personal MCP backend from the current main commit. Follow the repository's Sites Worker build (`npm test`, `npm run build:sites`, `.openai/hosting.json`, `POST /mcp`). Do not make it public, replace any old plugin, use a paid X API, or substitute web search. Confirm owner-only access before setting the Sites backend environment `CITESPOOL_PRIVATE_FX_READ=1` for this personal deployment; do not set it for a public deployment. Verify `citespool_health` reports `fxembed_public_post` and `read_x_post` appears. Verify one direct public-post lookup yourself if tool access allows; report its coverage and receipt, never invent one. Then tell me how to Install or Connect in a new browser chat if needed. If you cannot use the Sites hosting tools, or a step fails, name that step and stop; do not fabricate a URL, plugin, or receipt.

The prompt can instruct a Work assistant with the right tools to do the setup for you; it is not itself an installer. This personal deployment is only for its owner. The result depends on which tools your conversation can access. If the private plugin is already ready, use the steps below instead of creating another one.

## Use the personal plugin

1. Open [ChatGPT Plugins](https://chatgpt.com/plugins) on the web. Under **Personal → Created by you**, find the private **CiteSpool Personal** plugin created by a Sites deployment of this repository. Select **Install** or **Connect** only if prompted. If no listing appears, run the GitHub prompt above first, then return to step 1.
2. Start a new ordinary ChatGPT chat. Work is only needed for the initial setup above. Paste a public X post URL or ask for relevant posts by keyword. If the chat does not select CiteSpool, or you want to make sure it's used, pick **CiteSpool Personal** with **+** or **@**.

Reads use the [FxEmbed public post API](https://docs.fxembed.com/api/introduction/) for one post at a time, without an X API key. On a matching response, the tool returns the post text and its original X link by default, with a brief caveat if the text may be incomplete. Some posts are unavailable or return only an excerpt. The private deployment stops rather than switching sources on a provider error. Results are not independently fact-checked.

### Optional: package an existing connection with Plugin Creator

Repository URL: `https://github.com/bzzzzh/citespool`. A URL or prompt alone is not an installer. A Work assistant with the Sites tools can use the prompt above to perform the actual deployment. The Sites route already creates a private plugin; no Creator step is needed. For an independently hosted, reachable, compatible MCP server, the [official personal setup](https://developers.openai.com/plugins/quickstart) provides **Add custom MCP server → Create as a plugin**. [Plugin Creator](https://developers.openai.com/plugins/build/plugins#package-with-plugin-creator) is optional after registration for packaging skills; it needs the registered MCP ID, not just the repo URL.

> @plugin-creator Use https://github.com/bzzzzh/citespool as the project source reference. Package a personal X-only plugin using my already registered MCP connection `<plugin_asdk_app_ID>`. Keep search candidates separate from provider-returned post text. If I have not supplied a registered MCP ID, stop and tell me that registration is required. Do not use normal web search in place of the plugin, install anything on my behalf, or publish it.

Maintainers can run `npm test` and `npm run build:sites` (Node 22+). The resulting `dist/` is a Sites Worker artifact, not a public plugin ZIP or an anonymously accessible remote MCP. Keep access private and use the official Sites workflow to publish it for your account.

## What search results mean

Search uses a web index restricted to public X post results. It is not X-native, real-time, or exhaustive. A candidate link or preview is not the full post. If the tool cannot retrieve the body, it should say so rather than infer it from the snippet.

CiteSpool is not an official X tool. Deployments should use only sources authorized for the intended use. The [MIT license](LICENSE) covers the code, not third-party content. See [security and third-party content](SECURITY.md).
