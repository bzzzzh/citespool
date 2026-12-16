# CiteSpool

[English](../README.md)

不用离开 ChatGPT，就能读公开 X 帖或按话题找帖。

**复制下面整段，粘贴到网页版 ChatGPT Work（需要有 Sites 工具）：**

```text
先确认当前对话能用官方 Sites 工具创建并私有部署站点。如果不能，先停下，告诉我去具备这些工具的网页版 ChatGPT Work 对话粘贴同一段，不要假装已经安装。

如果能，请从下方 GitHub 仓库的 main 分支，按 README 的配置细节，一次完成 CiteSpool Personal 的创建或复用、私有部署和功能验证。新建时，使用 .openai/site-metadata.json 里的名称和简介，仅允许我本人访问。完成后只告诉我怎么开始用；只有系统要求手动连接时，再告诉我点哪里。

项目仓库：https://github.com/bzzzzh/citespool
```

**配置好后，打开普通 ChatGPT 对话就能用。** 直接贴公开 X 原帖链接，或问「帮我找几条关于 Artemis II 的公开 X 帖」。不用每次手动 @；没自动选中时，用 **+** 选择 **CiteSpool Personal**。

<details>
<summary>配置细节（给 ChatGPT Work 看）</summary>

只用本仓库的 main 分支。首次部署时，读取 [site-metadata.json](../.openai/site-metadata.json)，把原样的 `title` 和 `description` 传给官方 Sites 的 `create_site` 工具。该文件提供创建参数，不是托管配置。私有发布后，如果能打开插件详情，核对卡片简介与配置一致；看不到就说明未验证。如果已有站点就复用，不要为了改简介而重建。运行 `npm test` 和 `npm run build:sites`，遵循 `.openai/hosting.json` 并使用 `POST /mcp`。确认仅所有者可见后，在私人部署中设置 `CITESPOOL_PRIVATE_FX_READ=1`。核实 `citespool_health` 显示 `fxembed_public_post`，且已列出 `read_x_post`；若能调用，实测一条公开帖。不要公开发布、替换旧插件、使用付费 X API 或用网页搜索代替验收。若需要手动连接，请引导用户打开 [ChatGPT Plugins](https://chatgpt.com/plugins) → **Personal（个人）→ Created by you（由你创建）**，在出现提示时选择 **Install（安装）** 或 **Connect（连接）**。不要编造配置成功。

</details>
