# CiteSpool

[简体中文](docs/quickstart.zh-CN.md)

Read public X posts or find posts on a topic without leaving ChatGPT.

**Copy this whole block into ChatGPT Work on the web (a chat with Sites tools):**

```text
First, check that this ChatGPT Work conversation can create and privately deploy a Site with official Sites tools. If not, stop and tell me to paste this same prompt into a ChatGPT Work conversation on the web with those tools. Do not claim setup is complete.

Use the repository’s main branch and the README Setup details to create or reuse my owner-only CiteSpool Personal Site and deploy it privately if needed. Then help me connect it to ChatGPT: show the native Install or Connect card if I need it, or give me the exact menu path if the card isn’t available. Skip test suites, MCP probes, and sample reads or searches. Only tell me what to click, whether it’s already connected, or what blocked setup.

Repository: https://github.com/bzzzzh/citespool
```

**First time only:** On the **CiteSpool Personal** card, tap **Connect**. If you see **Install** first, tap it, then tap **Connect** if prompted. Already connected? Skip this step. No card? Open [ChatGPT Plugins](https://chatgpt.com/plugins) → **Personal → Created by you** and select **CiteSpool Personal**.

**Try it in a regular ChatGPT chat.** Paste a public X post link and ask “What does this post say?” Or ask “Find public X posts about Artemis II.” You don’t have to type `@`. If ChatGPT doesn’t use CiteSpool automatically, choose **CiteSpool Personal** from **+**.

<details>
<summary>Setup details (for ChatGPT Work)</summary>

Use only this repo’s main branch. On fresh setup, pass the `title` and `description` from [site-metadata.json](.openai/site-metadata.json) to the official Sites creation tool. Reuse an existing owner-only Site rather than replacing it; if its deployed runtime and settings are already current, skip redeployment.

For a new deployment, set `SITES_PROJECT_ID` to the actual private Site ID and run `npm run package:sites` (requires `tar`). Use the resulting `dist/sites-deploy.tar` with the official Sites workflow and enable MCP. Set `CITESPOOL_PRIVATE_FX_READ=1` only for the owner-only deployment. If the official workflow helper isn’t available, sync the same source to the private Site repository, build from its exact HEAD, and submit that commit and archive through the official private deployment action. Never make the Site public or replace a different plugin.

Use the resulting private instance’s native Install or Connect card when available. Otherwise point the owner to [ChatGPT Plugins](https://chatgpt.com/plugins) → **Personal → Created by you → CiteSpool Personal**. Don’t treat a deployed Site as a connected plugin.

</details>
