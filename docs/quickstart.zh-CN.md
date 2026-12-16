# CiteSpool

[English](../README.md)

不用离开 ChatGPT，就能读公开 X 帖或按话题找帖。

**复制下面整段，粘贴到网页版 ChatGPT Work（需要有 Sites 工具）：**

```text
先确认当前对话能用官方 Sites 工具创建并私有部署站点。如果不能，先停下，告诉我去具备这些工具的网页版 ChatGPT Work 对话粘贴同一段，不要假装已经安装。

如果能，请按下方仓库 main 分支的 README 配置细节，创建或复用仅我本人可访问的 CiteSpool Personal，必要时私有部署。需要连接时，优先在对话里显示该实例的原生 Install 或 Connect 卡片；没法显示就告诉我具体菜单路径。跳过测试、MCP 探测和试读试搜。只告诉我该点哪里、是否已连接，或卡在哪一步。

项目仓库：https://github.com/bzzzzh/citespool
```

**首次使用：** 在 **CiteSpool Personal** 卡片上点 **Connect（连接）**。如果先看到 **Install（安装）**，先点安装，再按提示点连接。已经连接就跳过。没看到卡片？打开 [ChatGPT 插件](https://chatgpt.com/plugins) → **Personal（个人）→ Created by you（由你创建）**，选择 **CiteSpool Personal**。

**连好就能试：** 打开普通 ChatGPT 聊天，贴一条公开 X 链接，问「这条说了什么？」也可以直接说「帮我找几条关于 Artemis II 的公开 X 帖」。不用手动输入 `@`。如果 ChatGPT 没有自动调用，从 **+** 里选 **CiteSpool Personal**。

<details>
<summary>配置细节（给 ChatGPT Work 看）</summary>

只用本仓库的 main 分支。新建时，将 [site-metadata.json](../.openai/site-metadata.json) 中的 `title` 和 `description` 原样传给官方 Sites 创建工具。已有仅所有者可访问的站点就复用；如果线上运行代码和设置没变，不重复部署。

需要部署时，将 `SITES_PROJECT_ID` 设为实际私人站点 ID，运行 `npm run package:sites`（需要 `tar`），用生成的 `dist/sites-deploy.tar` 走官方私有部署并启用 MCP。只在仅所有者可访问的部署中设置 `CITESPOOL_PRIVATE_FX_READ=1`。如果没有官方流程脚本，就把同一份源码同步到私人站点仓库，从准确的 HEAD 打包，再通过官方私有部署工具提交该提交和压缩包。不要公开站点，也不要替换别的插件。

优先显示该私人实例的原生 Install 或 Connect 卡片。不能显示时，引导用户到 [ChatGPT 插件](https://chatgpt.com/plugins) → **Personal（个人）→ Created by you（由你创建）→ CiteSpool Personal**。站点已部署不等于插件已连接。

</details>
