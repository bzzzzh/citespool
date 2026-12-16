# CiteSpool

[简体中文](docs/quickstart.zh-CN.md)

Read public X posts or find posts on a topic without leaving ChatGPT.

**Copy this whole block into ChatGPT Work on the web (a chat with Sites tools):**

```text
First, check that this ChatGPT Work conversation can create and privately deploy a Site with official Sites tools. If not, stop and tell me to paste this same prompt into a ChatGPT Work conversation on the web with those tools. Do not claim setup is complete.

If the tools are available, use the main branch of the repository below and follow the README Setup details to create or reuse CiteSpool Personal, deploy it privately and verify it in one pass. When creating a new Site, use the name and description in .openai/site-metadata.json and allow access only to me. Then tell me how to start using it. Tell me what to click only if ChatGPT requires a manual connection.

Repository: https://github.com/bzzzzh/citespool
```

**Then use it in a regular ChatGPT chat.** Paste a public X post link or ask “Find public X posts about Artemis II.” No need to @mention it each time. If it isn’t selected, choose **CiteSpool Personal** with **+**.

<details>
<summary>Setup details (for ChatGPT Work)</summary>

Use only this repo’s main branch. On fresh setup, read [site-metadata.json](.openai/site-metadata.json) and pass its `title` and `description` verbatim to the official Sites `create_site` tool. This file supplies creation inputs; it is not a hosting manifest. After publishing privately, check that the resulting plugin card shows the same description if the card is accessible. Report an unverified card as such. Reuse an existing Site rather than recreating it just to change the description. Run `npm test` and `npm run build:sites`; follow `.openai/hosting.json` and use `POST /mcp`. After confirming owner-only access, set `CITESPOOL_PRIVATE_FX_READ=1` in the private deployment. Verify that `citespool_health` reports `fxembed_public_post` and `read_x_post` is listed. Try a real public post if the tool is available. Never publish publicly, replace another plugin, use a paid X API, or substitute web search for verification. If needed, tell the owner to open [ChatGPT Plugins](https://chatgpt.com/plugins) → **Personal → Created by you** and select **Install** or **Connect** if prompted. Don’t invent a successful setup.

</details>
