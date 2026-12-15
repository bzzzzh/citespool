# CiteSpool

[English](../README.md)

CiteSpool 是一个独立工具，目标是在 ChatGPT 对话中读取和搜索公开 X 帖子。结果保留原帖链接，并区分全文、预览和搜索结果。它不是通用网页阅读器。

## 在网页 ChatGPT 测试私人插件

1. 打开 [ChatGPT Plugins](https://chatgpt.com/plugins) → **Personal（个人）→ Created by you（由你创建）**，找到私有的 **CiteSpool Personal**。若显示 **Install（安装）** 或 **Connect（连接）**，点击即可。没看到条目先停下来：GitHub 仓库地址不是插件入口，必须先有本项目的私有部署。
2. 打开一个普通新对话。如果看到 **Chat** 和 **Work** 两个选项，选 **Work**。然后从 **+** 或 **@** 选 **CiteSpool Personal**，复制：「请实际调用 CiteSpool Personal 的 `citespool_health`，给我工具返回的版本和回执编号。不要用网页搜索或编造回执。」
3. 再发：「请调用 `read_x_test_fixture`，链接是 `https://x.com/fixture/status/2130000000000000001`。样本说的是什么？附上工具回执，并标注它是合成样本。」预期内容是 **citing evidence（引用证据）**。通过只说明插件确实被调用，不代表读到了 X 的真实帖子。
4. 测真实索引：「请用 `search_x_posts` 搜 ‘OpenAI Codex Windows’，最多给 3 条公开 X 候选帖链接，附上回执。没有结果或报错就照实说，不要用网页搜索替代。」

这一版的私人插件能搜索真实 X 候选链接，并提供合成样本读取。它暂时不返回任意真实 X 原帖正文。先用网页端测，不保证手机端可用。

### 从 GitHub 开始：复制到 ChatGPT Work 的提示词

> 项目来源只用 **https://github.com/bzzzzh/citespool**。请在这个 Work 对话中，用官方 Sites 构建和托管工具，从当前 main 创建或复用我的 **仅所有者可见** CiteSpool Personal MCP。按仓库的 Sites Worker 入口运行 `npm test` 和 `npm run build:sites`，用 `.openai/hosting.json` 配置和 `POST /mcp`。不要公开发布，不要替换我以前的工具，不买 X API，也不要用网页搜索代替。请核实部署成功、Sites 生成了私人插件、三个 MCP 工具可见；如果能调用，给我一个真实的 `citespool_health` 回执。然后告诉我是否需要在网页新对话点 Install 或 Connect。若当前对话没有 Sites 托管工具，或某一步失败，就说明确切卡点并停下，不要编造 URL、插件或回执。

这个提示词可以让具备对应工具的 Work 对话替你完成配置；提示词本身不会安装。已经有私有插件条目时，直接用上面的步骤测试，不要重复创建。

### 可选：用 Plugin Creator 打包已注册连接

项目链接：`https://github.com/bzzzzh/citespool`。仅粘贴这个链接或提示词，不会自动部署、注册或安装。上面的 Sites 私有部署本身会生成插件，不需要 Creator。只有在你另有可连接的远程 MCP、已按[官方个人插件步骤](https://developers.openai.com/plugins/quickstart)完成注册、拿到 `plugin_asdk_app_...` ID 后，才用下面的提示词做可选的[打包步骤](https://developers.openai.com/plugins/build/plugins#package-with-plugin-creator)。

> @plugin-creator 以 https://github.com/bzzzzh/citespool 为项目参考，使用我已经注册的 MCP 连接 `<用我的 plugin_asdk_app_ID 替换这里>`，打包一个只做 X 的私人插件。把候选链接、正文和合成样本明确分开。若没有注册 ID，就停下来告诉我卡在注册；不要用网页搜索替代插件，不要替我安装或公开发布。

## 怎么看搜索结果

关键词搜索使用网页索引，只返回公开 X 帖的候选链接；不是 X 站内实时搜索，结果可能不全。候选链接或预览不等于正文。拿不到正文时，应明确说明，不能把搜索摘要当成原文。

CiteSpool 不是 X 官方工具。部署时只应使用获准用于相应用途的来源。[MIT 许可证](../LICENSE)仅覆盖代码，不授予第三方内容使用权。详见[安全与第三方内容](../SECURITY.md)。
