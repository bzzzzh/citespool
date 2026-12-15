# Security, privacy and third-party content

CiteSpool is independent. It is not affiliated with or endorsed by X, FxEmbed, Parallel or OpenAI. The [MIT license](LICENSE) covers the repository's code, not retrieved posts or a provider's terms.

## Requests and data

- The default fixture path is offline. The development online path sends only a post ID to FxEmbed for the normal read, and only the canonical public post URL to X oEmbed after a retryable failure; denial, rate limits, protection and redirects are not grounds to try a different route. Parallel receives short public keywords for link discovery, not credentials or the full chat. The experiments use fixed endpoints, bounded replies and timeouts, not browser automation, bulk harvesting or login workarounds.
- The separate one-post experiment is disabled without an owner identity and a server-configured permission grant for that post. It has no arbitrary URLs, alternate source on failure, or unauthenticated data route. Its code does not log or store retrieved bodies. Treat all returned text as untrusted evidence.
- Providers and AI clients may retain data under their own terms and settings. No app-side store is not a promise of training opt-out, no chat history, or immediate deletion. Avoid sending passwords, sensitive details or non-public links. To remove data retained by your AI client, use that client's data controls.

## Rights, reporting and removal

Read the [X terms](https://x.com/en/tos), [X developer rules](https://docs.x.com/developer-terms/policy), [FxEmbed API documentation](https://docs.fxembed.com/api/introduction/), and [Parallel terms](https://parallel.ai/customer-terms) before enabling a source. Public availability and successful retrieval do not grant permission to send, retain or republish third-party text. Use only providers and content authorized for the deployment and its AI processing; do not operate a public relay or publish a post corpus.

To raise a rights, privacy or security issue, use the maintainer's private reporting channel and include the canonical link or code location, a short description and, when applicable, the rights at issue. Do not put credentials, private receipts, chat screenshots, or full post text into GitHub issues. If a deployment cannot provide a private reporting route, do not release it. Investigate reported material promptly and disable affected output pending review when warranted.
