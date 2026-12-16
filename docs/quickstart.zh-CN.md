# CiteSpool

[English](../README.md)

**不用离开 ChatGPT，就能读 X 帖、找 X 帖。** 不用切网页或复制整篇正文。贴链接或问一个话题，就能拿到帖子重点和原帖链接。还可以在同一个对话里追问细节、总结或比较几条帖子的说法。

## 看一个例子

**你发：**「读一下这条 X 帖：https://x.com/NASA/status/2039473910987534599」

**你会看到（示例摘要）：**
> **NASA · 2026 年 4 月 1 日**  
> NASA 宣布，搭载四名宇航员的 Artemis II 已从肯尼迪航天中心升空，踏上绕月之旅。[查看原帖](https://x.com/NASA/status/2039473910987534599)

## 三步开始用

1. **先确认有没有连接。** 在网页版 [ChatGPT Plugins](https://chatgpt.com/plugins) 打开 **Personal（个人）→ Created by you（由你创建）**，找 **CiteSpool Personal**。如果出现 **Install（安装）** 或 **Connect（连接）**，点击即可。
2. **没连过、找不到？** 先按下方「首次私有配置」设置一次，做完回到第 1 步。
3. **新开普通 ChatGPT 对话。** 直接贴公开 X 原帖链接，或告诉 ChatGPT 你想找什么。不用每次手动 @。如果没自动选中，或你想确认用的是 CiteSpool，再用 **+** 或 **@** 选择 **CiteSpool Personal**。

## 复制一句就能问

- **读一条：** `读一下这条 X 帖：<链接>。告诉我重点，附上原帖链接。`
- **按话题找：** `找三条关于 Artemis II 绕月任务的公开 X 帖。`
- **找完再比较：** `找两条关于 Artemis II 的公开 X 帖，读完后比较它们分别说了什么。`
- **公开帖打不开：** `用 CiteSpool 读这条公开 X 帖：<链接>。给我能读到的正文和原帖链接；如果只有节选或读不到，就直说。`

## 首次私有配置

GitHub 链接本身不会安装插件。如果你的 ChatGPT Work 对话有 Sites 工具，展开下面的提示词，复制到 Work。它会请助手为你的账号创建或复用私人实例，只有部署者本人能用。设置好后回到第 1 步，日常使用不需要打开 Work。

<details>
<summary>展开 Work 配置提示词</summary>

> 项目来源只用 **https://github.com/bzzzzh/citespool**。请在这个 Work 对话中，用官方 Sites 构建和托管工具，从当前 main 创建或复用我的 **仅所有者可见** CiteSpool Personal MCP。按仓库的 Sites Worker 入口运行 `npm test` 和 `npm run build:sites`，用 `.openai/hosting.json` 配置和 `POST /mcp`。不要公开发布，不要替换我以前的工具，不买 X API，也不要用网页搜索代替。确认 Sites 权限仅所有者可见后，在这个私人后端设置环境变量 `CITESPOOL_PRIVATE_FX_READ=1`；公开部署不要设置。核实 `citespool_health` 显示 `fxembed_public_post`，以及 `read_x_post` 工具已出现。如果你能调用工具，自己用一条公开 X 链接验收，报告实际覆盖和回执，不要让我重复跑诊断。然后告诉我是否需要在网页新对话点 Install 或 Connect。若当前对话没有 Sites 托管工具，或某一步失败，就说明确切卡点并停下，不要编造 URL、插件或回执。

</details>

<details>
<summary>哪些帖子能读到或搜到？</summary>

关键词搜索使用网页索引，只返回公开 X 帖的候选链接；不是 X 站内实时搜索，结果可能不全。候选链接或预览不等于正文。拿不到正文时，应明确说明，不能把搜索摘要当成原文。

CiteSpool 不是 X 官方工具。部署时只应使用获准用于相应用途的来源。[MIT 许可证](../LICENSE)仅覆盖代码，不授予第三方内容使用权。详见[安全与第三方内容](../SECURITY.md)。

</details>

<details>
<summary>可选：维护者和 Plugin Creator</summary>

项目链接：`https://github.com/bzzzzh/citespool`。仅粘贴这个链接或提示词，不会自动部署、注册或安装。上面的 Sites 私有部署本身会生成插件，不需要 Creator。只有在你另有可连接的远程 MCP、已按[官方个人插件步骤](https://developers.openai.com/plugins/quickstart)完成注册、拿到 `plugin_asdk_app_...` ID 后，才用下面的提示词做可选的[打包步骤](https://developers.openai.com/plugins/build/plugins#package-with-plugin-creator)。

> @plugin-creator 以 https://github.com/bzzzzh/citespool 为项目参考，使用我已经注册的 MCP 连接 `<用我的 plugin_asdk_app_ID 替换这里>`，打包一个只做 X 的私人插件。把候选链接、正文和节选明确分开。若没有注册 ID，就停下来告诉我卡在注册；不要用网页搜索替代插件，不要替我安装或公开发布。

</details>
