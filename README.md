# CiteSpool

[简体中文](docs/quickstart.zh-CN.md)

Read public X posts or find posts on a topic without leaving ChatGPT.

**Copy this whole block into ChatGPT Work on the web (a chat with Sites tools):**

```text
https://github.com/bzzzzh/citespool
Set up CiteSpool Personal for me from this repo’s main branch. Use the official Sites tools to create or reuse a private, owner-only instance. Follow this README’s Setup details, verify it works, and tell me what to click only if I need to connect it. If anything blocks setup, tell me what and stop.
```

**Then use it in a regular ChatGPT chat.** Paste a public X post link or ask “Find public X posts about Artemis II.” No need to @mention it each time. If it isn’t selected, choose **CiteSpool Personal** with **+**.

<details>
<summary>Setup details (for ChatGPT Work)</summary>

Use only this repo’s main branch. Run `npm test` and `npm run build:sites`; follow `.openai/hosting.json` and use `POST /mcp`. After confirming owner-only access, set `CITESPOOL_PRIVATE_FX_READ=1` in the private deployment. Verify that `citespool_health` reports `fxembed_public_post` and `read_x_post` is listed. Try a real public post if the tool is available. Never publish publicly, replace another plugin, use a paid X API, or substitute web search for verification. If needed, tell the owner to open [ChatGPT Plugins](https://chatgpt.com/plugins) → **Personal → Created by you** and select **Install** or **Connect** if prompted. Don’t invent a successful setup.

</details>
