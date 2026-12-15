# CiteSpool

[English](../README.md)

**像平时聊天一样，在 ChatGPT 里查 X 帖。** 连接 CiteSpool 后，直接贴公开原帖链接，或用自然语言说你想找什么。不用每次手动 @。

- **贴链接就能读。** 不用来回切换网页，也不用复制整篇正文。
- **搜到之后接着问。** 在同一对话里找相关帖、读正文、总结，或者比较几条帖子的说法。
- **结果简洁、可回看。** 默认只呈现帖子内容和原帖链接，不附技术报告；只有节选时会说明。

## 在普通 ChatGPT 对话里试试

```text
读一下这条 X 帖：<粘贴公开原帖链接>
找三条关于 Artemis II 绕月任务的公开 X 帖。
找两条关于 OpenAI Codex 更新的 X 帖，读完后比较它们分别说了什么。
```

**遇到打不开的公开 X 帖？** 复制下面这句，不用手动 @：

> 用 CiteSpool 读一下这条 X 帖：<链接>。只给我能读到的正文和原帖链接；如果只有节选或读不到，就直接说明。

## 从 GitHub 开始：复制到 ChatGPT Work 的提示词

> 项目来源只用 **https://github.com/bzzzzh/citespool**。请在这个 Work 对话中，用官方 Sites 构建和托管工具，从当前 main 创建或复用我的 **仅所有者可见** CiteSpool Personal MCP。按仓库的 Sites Worker 入口运行 `npm test` 和 `npm run build:sites`，用 `.openai/hosting.json` 配置和 `POST /mcp`。不要公开发布，不要替换我以前的工具，不买 X API，也不要用网页搜索代替。确认 Sites 权限仅所有者可见后，在这个私人后端设置环境变量 `CITESPOOL_PRIVATE_FX_READ=1`；公开部署不要设置。核实 `citespool_health` 显示 `fxembed_public_post`，以及 `read_x_post` 工具已出现。如果你能调用工具，自己用一条公开 X 链接验收，报告实际覆盖和回执，不要让我重复跑诊断。然后告诉我是否需要在网页新对话点 Install 或 Connect。若当前对话没有 Sites 托管工具，或某一步失败，就说明确切卡点并停下，不要编造 URL、插件或回执。

这个提示词可以让具备对应工具的 Work 对话替你完成配置；提示词本身不会安装；私人部署仅供部署者本人使用。已经有私有插件条目时，直接用下面的步骤，不要重复创建。

## 在网页 ChatGPT 使用私人插件

1. 打开 [ChatGPT Plugins](https://chatgpt.com/plugins) → **Personal（个人）→ Created by you（由你创建）**，找到私有的 **CiteSpool Personal**。若显示 **Install（安装）** 或 **Connect（连接）**，点击即可。还没看到条目？先运行上面的 GitHub 提示词，再回到这一步。
2. 新开普通 ChatGPT 对话。**Work** 仅用于上面的首次部署。直接发公开 X 原帖链接或问你想找的内容。若对话没自动选中 CiteSpool，或想明确指定它，再用 **+** 或 **@** 选择 **CiteSpool Personal**。

私人读帖工具通过 [FxEmbed 公开接口](https://docs.fxembed.com/api/introduction/)按链接读取单帖，不需要 X API 密钥。匹配到帖子时，默认只显示正文和原帖链接；如果只有节选，会简短注明。不是每条都能读，来源报错会停止，不换其他来源。读到帖子不等于内容已经核实。

### 可选：用 Plugin Creator 打包已注册连接

项目链接：`https://github.com/bzzzzh/citespool`。仅粘贴这个链接或提示词，不会自动部署、注册或安装。上面的 Sites 私有部署本身会生成插件，不需要 Creator。只有在你另有可连接的远程 MCP、已按[官方个人插件步骤](https://developers.openai.com/plugins/quickstart)完成注册、拿到 `plugin_asdk_app_...` ID 后，才用下面的提示词做可选的[打包步骤](https://developers.openai.com/plugins/build/plugins#package-with-plugin-creator)。

> @plugin-creator 以 https://github.com/bzzzzh/citespool 为项目参考，使用我已经注册的 MCP 连接 `<用我的 plugin_asdk_app_ID 替换这里>`，打包一个只做 X 的私人插件。把候选链接、正文和节选明确分开。若没有注册 ID，就停下来告诉我卡在注册；不要用网页搜索替代插件，不要替我安装或公开发布。

## 怎么看搜索结果

关键词搜索使用网页索引，只返回公开 X 帖的候选链接；不是 X 站内实时搜索，结果可能不全。候选链接或预览不等于正文。拿不到正文时，应明确说明，不能把搜索摘要当成原文。

CiteSpool 不是 X 官方工具。部署时只应使用获准用于相应用途的来源。[MIT 许可证](../LICENSE)仅覆盖代码，不授予第三方内容使用权。详见[安全与第三方内容](../SECURITY.md)。
