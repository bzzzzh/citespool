# Product direction

**Recommendation:** Build an evidence assistant for ordinary ChatGPT. Everyday requests are a pasted X URL, “Search X: …”, and “What are these posts useful for, given my goal?” A useful result keeps each original link, shows how much was retrieved, and separates confirmable evidence from advice. The product should not require a terminal or separate sign-in for ordinary users unless the approved data source or platform makes one necessary.

| Option | What it gets right | What it cannot prove |
| --- | --- | --- |
| Copyable web-first prompt | Zero install, usable where ChatGPT web search is available | Does not register CiteSpool; can discover links without retrieving X text |
| Owner-only ChatGPT Sites preview | Closest small test of actual tool calls in the intended interface | Private, fictional data; one owner's result does not establish ordinary Chat, mobile, or public installation |
| Approved ChatGPT directory plugin | A credible product target: one official entry, then use it in conversation | Needs a permitted live data source, service operations, review, and account/device tests; first use may require Install or Connect |
| Standalone website | Can work without a plugin if separately authorized and hosted | Makes the user leave ordinary ChatGPT; not the initial product |

## Prove in this order

1. **Conversation first, with fixtures.** In a fresh ordinary owner Chat, send this QA-only instruction once: “For this test, use only CiteSpool for the fictional demo links and the keyword synthetic. Don’t browse the web.” Then send the bare demo URL ending in `0002`, followed by `搜 X：synthetic` as a separate message. Verify the actual tool records and their results. Try another fresh chat without changing settings or repeating setup, and test iPhone separately; one success does not prove memory or routing in every chat. An explicit tool selection is only a comparison, not proof of automatic use. Test the live-only Web-first preference separately, after permitted live data is available.
2. **Live data second.** Confirm that the source permits access, inference and display in the intended use and audience. Use one permitted sample post and one keyword query to test source links, exact ID matches, coverage and clean refusal. Avoid quoting snippets as posts or presenting retrieval as verification. Don't spend or publish before permissions are confirmed.
3. **Distribution last.** Test the cold start on independent eligible Free and Plus iPhone accounts only when an approved install path exists. Record actual first-use steps, then test another ordinary chat without reconnecting. Capture real ChatGPT input, visible tool evidence and the result in a new test chat; omit private account information and label fictional examples. If there is no reliable tool record, don't present a matching answer as proof or create a substitute screenshot.

Already checked: synthetic read and search tools were exercised in a restricted test environment. Not checked: the new ordinary iPhone workflow, cross-account install, a public listing, and live X retrieval through the hosted preview.

## Post cards and goal-based advice

- Show one clearly separated card per post, with its original link and ID when present, and author/date only when returned. Label body, preview, link only, and unavailable. Quote excerpts only when retrieved; never fill a preview or index with invented text.
- Keep the short tailored takeaway or a proposed reply after the cards, labeled **AI suggestion**. Use the goal and preferences the user shared. Ask if a necessary goal is missing, avoid inventing profile details, and never send a draft automatically.
- Prove native cards on actual ordinary ChatGPT desktop and iPhone. Verify each card against the tool’s result, including one preview and one indexed-only candidate, then separately check the advice. Where native cards do not render, show the same evidence as readable per-post text blocks rather than one long response. Use real UI screenshots only after validation. The unmodified private preview has no verified native card today.

## Release screenshot gate

Use an eligible signed-in account in a fresh ordinary ChatGPT conversation on web and, separately, on iPhone if that client is claimed. After the one-time account setup, submit a natural link or topic prompt with no per-chat instructions or explicit mention. Verify the actual tool call, at least two native post cards, and the separate useful answer. Capture those real input and output states, redact account names, avatars, private links, sidebars and chat history, and strip image metadata. Label any fictional material.

An App SDK rendering preview may verify layout when available, but is not an ordinary ChatGPT end-to-end test. Console output, illustrative cards and text-only fallback do not count as native screenshots. Keep private verification material out of the release archive. Publish screenshots only after passing the relevant client and privacy checks.

**Not in the first release:** a public web reader, account portal, continuous feed or cross-platform indexing. Keep the maintainer demo separate from what ordinary users need to do.
