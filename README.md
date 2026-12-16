# CiteSpool

[简体中文](docs/quickstart.zh-CN.md)

Read public X posts or find posts on a topic without leaving ChatGPT.

**Copy this whole block into ChatGPT Work on the web (a chat with Sites tools):**

```text
First, check that this ChatGPT Work conversation can create and privately deploy a Site with official Sites tools. If not, stop and tell me to paste this same prompt into a ChatGPT Work conversation on the web with those tools. Do not claim setup is complete.

If the tools are available, use the main branch of the repository below and follow the README Setup details to create or reuse CiteSpool Personal, deploy it privately and verify it in one pass. When creating a new Site, use the name and description in .openai/site-metadata.json and allow access only to me. After deployment, check whether CiteSpool Personal is connected to ChatGPT. If I still need to connect it, show the native Install or Connect card for this private instance in this chat, if available. Otherwise, give me the exact menu path. Don’t report it as ready to use until the connection is confirmed.

Repository: https://github.com/bzzzzh/citespool
```

**First time only:** On the **CiteSpool Personal** card, tap **Connect**. If you see **Install** first, tap it, then tap **Connect** if prompted. Already connected? Skip this step. No card? Open [ChatGPT Plugins](https://chatgpt.com/plugins) → **Personal → Created by you** and select **CiteSpool Personal**.

**Try it in a regular ChatGPT chat.** Paste a public X post link and ask “What does this post say?” Or ask “Find public X posts about Artemis II.” You don’t have to type `@`. If ChatGPT doesn’t use CiteSpool automatically, choose **CiteSpool Personal** from **+**.

<details>
<summary>Setup details (for ChatGPT Work)</summary>

Use only this repo’s main branch. On fresh setup, read [site-metadata.json](.openai/site-metadata.json) and pass its `title` and `description` verbatim to the official Sites `create_site` tool. This file supplies creation inputs; it is not a hosting manifest. After publishing privately, check that the resulting plugin card shows the same description if the card is accessible. Report an unverified card as such. Reuse an existing Site rather than recreating it just to change the description. Run `npm test`, then run `npm run package:sites` with `SITES_PROJECT_ID` set to the private Site’s actual ID. Use the generated archive for official deployment and `POST /mcp` for verification. After confirming owner-only access, set `CITESPOOL_PRIVATE_FX_READ=1` in the private deployment. Verify that `citespool_health` reports `fxembed_public_post` and `read_x_post` is listed. Try a real public post if the tool is available. Never publish publicly, replace another plugin, use a paid X API, or substitute web search for verification. If needed, tell the owner to open [ChatGPT Plugins](https://chatgpt.com/plugins) → **Personal → Created by you** and select **Install** or **Connect** if prompted. Don’t invent a successful setup.

</details>

<details>
<summary>Maintainer: repeatable package and acceptance checks</summary>

Run `SITES_PROJECT_ID='<existing private Site ID>' npm run verify:sites` for an offline check of the build, local MCP health and tool list. Run `SITES_PROJECT_ID='<existing private Site ID>' npm run package:sites` to create `dist/sites-deploy.tar` (requires `tar`). The package contains exactly `.openai/hosting.json` and `dist/server/index.js` at the archive root. A local pass does not establish deployment or provider access.

If the official workflow helper is unavailable, sync the same source to the existing private Site repository, build from its exact HEAD, and use the official private deployment action with that SHA and archive. If runtime source, configuration, and required settings are unchanged, verify the existing deployment instead. Do not rebuild merely to change an existing Site description.

After private deployment, confirm owner-only access and MCP availability, then independently invoke online health, read, and search through the authorized app with a permitted public sample. In a fresh ordinary ChatGPT chat, separately confirm that CiteSpool is connected and handles a request. Mark any inaccessible layer unverified. Never put sign-in credentials in the archive, source, or test output.

</details>
