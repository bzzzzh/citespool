# CiteSpool

[English](../README.md)

不用离开 ChatGPT，就能读公开 X 帖或按话题找帖。

**复制下面整段，粘贴到网页版 ChatGPT Work（需要有 Sites 工具）：**

```text
先确认当前对话能用官方 Sites 工具创建并私有部署站点。如果不能，先停下，告诉我去具备这些工具的网页版 ChatGPT Work 对话粘贴同一段，不要假装已经安装。

如果能，请从下方 GitHub 仓库的 main 分支，按 README 的配置细节，一次完成 CiteSpool Personal 的创建或复用、私有部署和功能验证。新建时，使用 .openai/site-metadata.json 里的名称和简介，仅允许我本人访问。部署后，确认 CiteSpool Personal 是否已连接到 ChatGPT。如果还需要我连接，优先在这个对话里显示这个私人实例的原生 Install 或 Connect 卡片。如果无法显示卡片，就告诉我具体菜单路径。没确认连接前，不要说已经可以用了。

项目仓库：https://github.com/bzzzzh/citespool
```

**首次使用：** 在 **CiteSpool Personal** 卡片上点 **Connect（连接）**。如果先看到 **Install（安装）**，先点安装，再按提示点连接。已经连接就跳过。没看到卡片？打开 [ChatGPT 插件](https://chatgpt.com/plugins) → **Personal（个人）→ Created by you（由你创建）**，选择 **CiteSpool Personal**。

**连好就能试：** 打开普通 ChatGPT 聊天，贴一条公开 X 链接，问「这条说了什么？」也可以直接说「帮我找几条关于 Artemis II 的公开 X 帖」。不用手动输入 `@`。如果 ChatGPT 没有自动调用，从 **+** 里选 **CiteSpool Personal**。

<details>
<summary>配置细节（给 ChatGPT Work 看）</summary>

只用本仓库的 main 分支。首次部署时，读取 [site-metadata.json](../.openai/site-metadata.json)，把原样的 `title` 和 `description` 传给官方 Sites 的 `create_site` 工具。该文件提供创建参数，不是托管配置。私有发布后，如果能打开插件详情，核对卡片简介与配置一致；看不到就说明未验证。如果已有站点就复用，不要为了改简介而重建。运行 `npm test`；将 `SITES_PROJECT_ID` 设为实际私人站点 ID 后，运行 `npm run package:sites`。用生成的压缩包走官方部署流程，再通过 `POST /mcp` 验证。确认仅所有者可见后，在私人部署中设置 `CITESPOOL_PRIVATE_FX_READ=1`。核实 `citespool_health` 显示 `fxembed_public_post`，且已列出 `read_x_post`；若能调用，实测一条公开帖。不要公开发布、替换旧插件、使用付费 X API 或用网页搜索代替验收。若需要手动连接，请引导用户打开 [ChatGPT Plugins](https://chatgpt.com/plugins) → **Personal（个人）→ Created by you（由你创建）**，在出现提示时选择 **Install（安装）** 或 **Connect（连接）**。不要编造配置成功。

</details>

<details>
<summary>维护者：标准打包与分层验收</summary>

执行 `SITES_PROJECT_ID='<现有私人站点 ID>' npm run verify:sites`，离线检查构建、MCP 健康和工具列表。执行 `SITES_PROJECT_ID='<现有私人站点 ID>' npm run package:sites`，生成 `dist/sites-deploy.tar`（需要 `tar`）。压缩包根目录只包含 `.openai/hosting.json` 和 `dist/server/index.js`。本地通过不代表已部署或能访问数据源。

官方流程脚本缺失时，同步源码到现有私人站点仓库，按准确的 HEAD 构建，再将该提交和压缩包交给官方私有部署工具。运行时代码和设置均未变化时，优先验证现有部署；不为替换旧简介而重建站点。

私有部署后分别确认访问范围、线上 MCP 健康/读帖/搜帖，以及新普通 ChatGPT 对话里的已连接插件调用。无法检查的层级标注未验证，不在压缩包、源码或日志中存放凭据。

</details>
