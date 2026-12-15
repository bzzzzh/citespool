# CiteSpool

[English](../README.md)

CiteSpool 是一个独立工具，目标是在 ChatGPT 对话中读取和搜索公开 X 帖子。结果保留原帖链接，并区分全文、预览和搜索结果。它不是通用网页阅读器。

## 用法示例

新开一个 ChatGPT 对话，先从 **+** 或 **@** 选中 **CiteSpool Personal**。把占位文字换成公开 X 原帖链接。

```text
@CiteSpool Personal 读这条公开 X 帖，只显示正文和原帖链接：<粘贴 X 帖子链接>
@CiteSpool Personal 搜索「Artemis II 月球任务」，列出 3 条相关 X 帖链接。
@CiteSpool Personal 搜索「OpenAI Codex 更新」，读取最相关的 2 条帖子，逐条给正文和原帖链接；读不到正文就直说。
```

需要工具回执或其他诊断信息时，单独问即可。

## 从 GitHub 开始：复制到 ChatGPT Work 的提示词

> 项目来源只用 **https://github.com/bzzzzh/citespool**。请在这个 Work 对话中，用官方 Sites 构建和托管工具，从当前 main 创建或复用我的 **仅所有者可见** CiteSpool Personal MCP。按仓库的 Sites Worker 入口运行 `npm test` 和 `npm run build:sites`，用 `.openai/hosting.json` 配置和 `POST /mcp`。不要公开发布，不要替换我以前的工具，不买 X API，也不要用网页搜索代替。确认 Sites 权限仅所有者可见后，在这个私人后端设置环境变量 `CITESPOOL_PRIVATE_FX_READ=1`；公开部署不要设置。核实 `citespool_health` 显示 `fxembed_public_post`，以及 `read_x_post` 工具已出现。如果你能调用工具，自己用一条公开 X 链接验收，报告实际覆盖和回执，不要让我重复跑诊断。然后告诉我是否需要在网页新对话点 Install 或 Connect。若当前对话没有 Sites 托管工具，或某一步失败，就说明确切卡点并停下，不要编造 URL、插件或回执。

这个提示词可以让具备对应工具的 Work 对话替你完成配置；提示词本身不会安装。已经有私有插件条目时，直接用下面的步骤，不要重复创建。

## 在网页 ChatGPT 使用私人插件

1. 打开 [ChatGPT Plugins](https://chatgpt.com/plugins) → **Personal（个人）→ Created by you（由你创建）**，找到私有的 **CiteSpool Personal**。若显示 **Install（安装）** 或 **Connect（连接）**，点击即可。还没看到条目？先运行上面的 GitHub 提示词，再回到这一步。
2. 新开普通 ChatGPT 对话。**Work** 仅用于上面的首次部署。在 **+** 或 **@** 里选 **CiteSpool Personal**。直接发一条公开 X 原帖链接，或说你想搜什么帖子。不必再跑合成样本或健康检查。

私人读帖工具通过 [FxEmbed 公开接口](https://docs.fxembed.com/api/introduction/)按链接读取单帖，不需要 X API 密钥。匹配到帖子时，默认只显示正文和原帖链接；如果只有节选，会简短注明。不是每条都能读，来源报错会停止，不换其他来源。读到帖子不等于内容已经核实。

### 可选：用 Plugin Creator 打包已注册连接

项目链接：`https://github.com/bzzzzh/citespool`。仅粘贴这个链接或提示词，不会自动部署、注册或安装。上面的 Sites 私有部署本身会生成插件，不需要 Creator。只有在你另有可连接的远程 MCP、已按[官方个人插件步骤](https://developers.openai.com/plugins/quickstart)完成注册、拿到 `plugin_asdk_app_...` ID 后，才用下面的提示词做可选的[打包步骤](https://developers.openai.com/plugins/build/plugins#package-with-plugin-creator)。

> @plugin-creator 以 https://github.com/bzzzzh/citespool 为项目参考，使用我已经注册的 MCP 连接 `<用我的 plugin_asdk_app_ID 替换这里>`，打包一个只做 X 的私人插件。把候选链接、正文和节选明确分开。若没有注册 ID，就停下来告诉我卡在注册；不要用网页搜索替代插件，不要替我安装或公开发布。

## 怎么看搜索结果

关键词搜索使用网页索引，只返回公开 X 帖的候选链接；不是 X 站内实时搜索，结果可能不全。候选链接或预览不等于正文。拿不到正文时，应明确说明，不能把搜索摘要当成原文。

CiteSpool 不是 X 官方工具。部署时只应使用获准用于相应用途的来源。[MIT 许可证](../LICENSE)仅覆盖代码，不授予第三方内容使用权。详见[安全与第三方内容](../SECURITY.md)。
