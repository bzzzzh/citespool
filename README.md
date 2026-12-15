# CiteSpool

[简体中文快速上手](docs/quickstart.zh-CN.md)

Paste an X link or ask what people are saying about a topic. Get the original links and see what ChatGPT actually found: the post body, only a preview, or just an indexed link.

## Why CiteSpool

ChatGPT web search can find indexed public X posts and third-party previews. For a less-indexed public post, it may find only a link or no text at all. Even a popular post can show up as a snippet, not the original body.

When the original post and permitted public web lookup aren’t enough, the intended CiteSpool workflow tries another authorized source if available. It keeps the source link, checks the post ID when the source supplies one, and reports **body**, **preview**, **link only**, or **unavailable**. That tells you what you can actually quote. It doesn’t promise to recover a post, retrieve private or removed content, or verify a claim just because the ID matched.

## Once a public listing is available

**Not available to install today.** This GitHub repository is private, and CiteSpool has no public listing in the ChatGPT Plugins Directory. Even a public GitHub link would share the project, not add the plugin to your account.

When an official CiteSpool listing is linked here, copy this into ChatGPT and replace the bracketed text:

> Help me add the official CiteSpool plugin from this GitHub README: [paste the public README URL]. Show me its verified ChatGPT install card or directory link if my account can use it. If I need to tap Install or Connect, show me that step and wait. If the listing or access is missing, stop and tell me. Don’t download or run code, deploy anything, or create a different plugin. Tell me it’s installed only when ChatGPT confirms it.

ChatGPT may suggest the official plugin in the conversation. [Install or connect in ChatGPT](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt) only when the respective button appears. This is setup help, not automatic installation from GitHub.

## Use the web-first prompt now, with or without the plugin

Copy this into the conversation you want to reuse:

> In this chat, when I paste a public X link or say “Search X,” try the original post and public web search first. If you still can’t read the post or find relevant originals, use CiteSpool only if it’s available here and supports live X. Give me the original links and label each one: post body, preview, link only, or unavailable. Don’t turn a search snippet into a quote. If I ask whether a claim is true, check it separately against a primary source and link it. Say what you couldn’t confirm. 

Then, in the same chat, send just one line:

- **Read:** paste the X link.
- **Search:** `Search X: local model releases`.
- **Compare:** `Compare these two posts: [link 1] [link 2]`.

With CiteSpool already available, `CiteSpool: [link or topic]` also makes your request explicit.

For new chats, optionally add the preference to [Custom Instructions](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions), or ask ChatGPT to remember it if [Memory](https://help.openai.com/en/articles/8590148-memory-in-chatgpt) is available and on. You can always paste it again. A saved preference doesn’t install a plugin, guarantee it will run, or make a private post public.

## Add CiteSpool when it’s offered

- **Private preview:** The owner could use it in Ping without manually adding it there. If the preview is offered in your own ChatGPT account, open its plugin card and choose **Install** or **Connect** only if shown. Use it for the fictional demo below, not live X.
- **Public use:** There is no public CiteSpool listing today. In the meantime you can use the prompt with [ChatGPT web search](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt), rather than adding anything. That workflow uses Web Search, not CiteSpool. See [how ChatGPT plugin access works](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt).

## How it works

The standalone prototype uses Parallel to find candidate links and FxEmbed to look up a known post when available. Those prototype integrations have not been cleared for a public CiteSpool plugin. The private ChatGPT preview uses fictional examples and does not call either service.

## See the difference

- **Check a launch rumor.** Open the original post first. If only the link is available, say so and check the date separately against official release notes.
- **Collect links for a tech roundup.** Separate posts you can read from links that only appeared in search results.
- **Compare two posts.** Read what each one actually says. Matching a post ID helps identify the right source; it does not verify a claim.

### One-message private demo

In a ChatGPT conversation where your private preview is available, send:

> Use CiteSpool to read this demo post: https://x.com/fixture/status/2130000000000000002. Then search for synthetic, up to two matches. Don’t search the web. Tell me what CiteSpool returned, or say if you couldn’t use it.

**What came back in the owner’s Ping chat** (text recap of real tool calls using fictional data, not a screenshot or live X result):

> Read `…0002`: **preview only**.  
> Search `synthetic`: **2 indexed candidates**, no post text.

A fresh ordinary Chat, automatic use across chats, other accounts, and real X retrieval through this preview are not verified.

[Product direction](docs/product-direction.md) · [Project notes](docs/maintainer-preview.md)
