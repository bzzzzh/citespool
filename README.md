# CiteSpool

[简体中文](docs/quickstart.zh-CN.md)

CiteSpool is an independent tool for reading public X posts and searching for them from a ChatGPT conversation. It keeps the original post link and distinguishes a full post, a preview, and a search result. It is not a general website reader.

## ChatGPT availability

The repository contains X reading and search code with CLI and MCP entry points. Public installation in ordinary ChatGPT has not been verified. Pasting the repository URL, saying “CiteSpool,” or pasting a README prompt does not currently install or deploy it. A GitHub repository is not an installed ChatGPT tool.

## What to ask once the tool is available

- “Read this public X post and explain what the author claims: <X post URL>.”
- “Find public X posts about running AI models on Windows. Link the relevant posts.”
- “Read the relevant X posts and tell me which parts are the authors’ claims and which parts are your own assessment.”

Search uses a web index restricted to public X post results. It is not X-native, real-time, or exhaustive. A candidate link or preview is not the full post. If the tool cannot retrieve the body, it should say so rather than infer it from the snippet.

CiteSpool is not an official X tool. Deployments should use only sources authorized for the intended use. The [MIT license](LICENSE) covers the code, not third-party content. See [security and third-party content](SECURITY.md).
