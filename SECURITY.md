# Privacy, source permissions and reporting

CiteSpool is independent. It is not affiliated with or endorsed by X, FxEmbed, Parallel or OpenAI. The [MIT license](LICENSE) covers this repository’s code. Source access, permission to use content for AI analysis, and permission to redistribute content must be assessed separately.

## Source permissions

- The repository’s default examples run offline. Online development adapters are opt-in. Before enabling a source for a deployment, review its access terms and the content rights for the intended use. A provider’s ability to return a public post does not establish permission to process or distribute that post.
- The read path is designed for public links. It does not log in to X, access private posts, or work around access controls. It stops on denial, rate limiting or redirects. Lookups have bounded requests, results and timeouts. Do not use it for bulk harvesting, a public post relay or a replicated post collection.
- Keyword lookup returns indexed candidates, not post text or fact-checks. The Sites personal reader is off by default and must be explicitly enabled only for an owner-private deployment. The separate exact-post experimental adapter still requires its own time-limited grant.

## Data and retention

For online requests, FxEmbed receives the post ID, the separate opt-in CLI adapter may send the canonical public URL to X oEmbed after a temporary provider failure (the personal Sites reader does not fall back), and Parallel receives the search terms. CiteSpool does not send credentials or the full conversation to those services. Do not enter sensitive information in links or search terms.

The repository code does not persist retrieved post bodies. Providers and ChatGPT have their own data policies and settings; this is not a promise of zero retention, a training opt-out, or deletion by those services. For information retained by ChatGPT, use [ChatGPT’s data controls](https://help.openai.com/en/articles/7730893-data-controls-faq).

## Rights and reporting

See the [X terms](https://x.com/en/tos), [X developer policy](https://docs.x.com/developer-terms/policy), [FxEmbed API documentation](https://docs.fxembed.com/api/introduction/), and [Parallel terms](https://parallel.ai/customer-terms).

Report security, privacy or content-rights concerns through the deployment maintainer’s private channel. Include the canonical link or affected feature and a short description. Do not post credentials, chat screenshots or full third-party text in issues. Set up a working private reporting route before distributing a deployment.
