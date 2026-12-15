# CiteSpool

**Read and check public X posts from an everyday ChatGPT conversation, without scrolling the X feed.**

> **Planned experience, not live yet.** CiteSpool is a private technical preview. There is no ChatGPT install link today. Pasting this GitHub URL into ChatGPT will not add the tool, and we have not verified CiteSpool in ordinary iPhone Chat on Free or Plus.

## How it should work

1. **Open ChatGPT.** Once CiteSpool is approved and available in the ChatGPT Plugins Directory, open its official listing and select **Install** once. Connect if ChatGPT asks. A GitHub account or a terminal should not be part of the end-user flow.
2. **Start a regular conversation.** Paste a public X post link or ask what you want to look up. If ChatGPT does not choose CiteSpool automatically, select the installed tool explicitly where the chat interface supports it.
3. **Read the result.** Each result should link to its source and say whether CiteSpool retrieved the **post body**, a **preview**, an **indexed link only**, or **nothing**. An ID match means it found the requested post, not that the claim is true.

### Things you could ask

- “Read this X post: [paste a public X link]. What does it actually say, and did you get the full post or just a preview?”
- “Find public X posts about [topic]. Give me the original links and mark any that you found in search but could not read.”
- “Compare these two X posts: [link 1] and [link 2]. What does each post claim, and what do I still need to verify?”

### What you would get back

For the second question, imagine a roundup with two different kinds of evidence. This is an **illustration with synthetic examples**, not a live ChatGPT card or X result.

> **Result 1 · Post body found**  
> The returned text says the feature starts rolling out Monday. The post ID matches the source link. The date has not been independently verified.
>
> **Result 2 · Link only**  
> Search found another source link, but CiteSpool did not retrieve the text. Do not quote it as evidence for the rollout date.

That helps when checking a launch rumor, gathering sources for a tech roundup, or comparing posts that cite different dates. You can decide what is safe to quote before reading an AI summary.

## What works today

The evidence tools can read a supplied link, discover search candidates, collect per-post results, and compare a batch. The default demo uses synthetic fixtures and runs entirely offline. The real-source adapters are experimental; live-source performance, other-account installation, automatic selection without `@`, and the iPhone experience are not verified.

To make the flow above possible, the project needs permitted upstream data access, a hosted tool, OpenAI directory approval, and independent Free and Plus mobile checks. The [official plugin flow](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt) explains installation and account permissions. We will add a real directory link here only once it exists and works. See [security and privacy](SECURITY.md), [technical audit](AUDIT.md), and [roadmap](ROADMAP.md).

## Maintainer preview

The image below is **selected output from two real offline CLI runs, reformatted to make it easier to read**. It is not an iPhone screenshot and does not show real posts. Search returned two unverified links with no body. The next command returned one full and one partial synthetic result. It did not fact-check either one.

![Selected fields from actual offline CLI output: two indexed links with no text, then one full synthetic result and one partial preview, with matching post IDs and no fact check.](docs/images/offline-evidence-demo.png)

<details>
<summary>Reproduce the offline demo and test the source</summary>

From the source checkout with Node.js 22 or newer (no npm install or server needed):

```sh
node bin/citespool.js search synthetic
node bin/citespool.js gather synthetic --limit 2
npm test
```

The CLI also offers `read` and `batch`. A compatible local MCP client can launch `node /absolute/path/to/src/mcp.js` as a local stdio server. These are developer entry points, not steps for installing CiteSpool in ChatGPT. Do not submit fixture URLs to online providers.

For permitted live testing, online mode must be explicitly enabled. It uses FxEmbed for post bodies, X oEmbed for previews after retryable failures, and Parallel for indexed links. Explicit denials and rate limits stop fallback; an in-flight gather request may still finish. Providers may log public inputs. An indexed link is not retrieved text, a post body does not include the whole thread, and an ID match is not a fact check. See [security and privacy](SECURITY.md).

</details>
