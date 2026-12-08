# 开源 AI 编程助手怎么选：主流项目对比

开源编程助手多到没法认真一个个试。光是 star 超过 3 万的项目就有十个，参数表摊开一看，几乎长得一样。

实际差别不在参数表里。这十个项目跑的地方不同、接受的模型不同，Agent 要执行命令时你能控制到什么程度，更不一样。最后一点，比 star 数重要。

下面用的数据和 [GitHub 榜单](/zh/blog/github-open-source-ai-ranking-2026) 是同一次快照：2026 年 12 月 8 日，从 GitHub REST API 拉取。十个编程项目合计 693,000 个 star。

![榜单中 10 个 AI 编程项目的 star 对比](/images/github/coding-repos-zh.svg "按 GitHub star 总数排序。快照日期：2026 年 12 月 8 日。数据来源：GitHub REST API。")

## 十个项目一览

| 项目 | Star | 语言 | 许可证 | 运行位置 | 模型接入 |
|---|---|---|---|---|---|
| OpenAI Codex CLI | 137,563 | Rust | Apache-2.0 | 终端 | OpenAI 模型 |
| Gemini CLI | 109,749 | TypeScript | Apache-2.0 | 终端 | Gemini 模型 |
| OpenHands | 95,105 | TypeScript | MIT | Web 界面 + Docker 沙箱 | 通过 LiteLLM 接多家 |
| Cline | 72,110 | TypeScript | Apache-2.0 | VS Code | 自带 Key |
| Open Interpreter | 69,039 | Rust | Apache-2.0 | 终端 | 多家 |
| Goose | 57,421 | Rust | Apache-2.0 | 桌面 + CLI | 多家，原生 MCP |
| Aider | 50,395 | Python | Apache-2.0 | 终端 | 多家 |
| Continue | 36,638 | TypeScript | Apache-2.0 | VS Code、JetBrains | 本地或云端模型 |
| Tabby | 33,940 | Rust | NOASSERTION | 自托管服务 | 自托管开源模型 |
| Qwen Code | 31,193 | TypeScript | Apache-2.0 | 终端 | Qwen 模型 |

表里"多家"的意思是支持兼容 OpenAI 的接口，Ollama、vLLM、OpenRouter 和各家 API 都能接。"自带 Key"的意思是工具本身只是个客户端，模型费用直接付给模型厂商。

## 终端 Agent：Codex CLI、Gemini CLI、Qwen Code

Codex CLI（137,563）是这次快照里 star 最高的编程项目。OpenAI 用 Rust 写的，启动快，用起来像 shell 的一部分。它读仓库、起草补丁、在沙箱里跑命令。真正该评估的是沙箱：macOS 上用 Seatbelt，Linux 上用 Landlock 和 seccomp，默认会拒绝一些操作，除非你主动放宽策略。这种阻力是有意设计的。

Gemini CLI（109,749）是 Google 这边的对应产品，TypeScript 写，Apache-2.0。卖点是免费额度和很大的上下文窗口。团队本来就在付 Google Workspace 或 Gemini 的钱，整合起来很顺。要控制成本，先看清配额条款，免费额度是会调整的。

Qwen Code（31,193）是 Gemini CLI 针对 Qwen 模型改的分支，也是前十名里最新的项目，和单一模型家族绑得最紧。已经在本机跑 Qwen 的话，它很合适；团队同时用好几家模型，它就不是默认答案。

Open Interpreter（69,039）介于终端 Agent 和通用自动化工具之间。它让模型在你机器上写代码、执行代码，能力强，也因此更该先放进容器里跑，等你确认自己给的提示词靠谱再放开。

## IDE 助手：Cline、Continue，以及留在编辑器里的理由

Cline（72,110，Apache-2.0）是 VS Code 扩展，用"先计划、再执行"的流程：模型给出方案，你批准，它才改文件、跑命令。支持自带 Key，也支持 MCP 工具。这个审批步骤就是它的核心卖点。一个能悄悄改掉 12 个文件的编程 Agent，大多数团队还没准备好接。

Continue（36,638，Apache-2.0）覆盖的是另一半需求：Tab 补全、行内编辑、对话，VS Code 和 JetBrains 都有。它能通过 Ollama 接本地模型，对不能把源码发给第三方的团队来说，这是最实际的选择。补全质量很依赖模型和硬件：笔记本上的 7B 模型写短补全还行，整文件生成就别指望了。

Tabby（33,940）走自托管路线：在自己的 GPU 上跑补全服务，装 IDE 插件，所有数据留在内网。运维成本比装个扩展高得多，而且 GitHub 把它的许可证标成 NOASSERTION，商用部署前请读 LICENSE。数据规则严格的公司，转一圈最后往往只剩这个选项能过法务。

OpenHands（95,105，MIT）虽然不是 IDE 插件，也值得单说。Agent 在 Docker 沙箱里跑，前面有 Web 界面可以查动作和产物。想让 Agent 的工作可审计，这套隔离值回多出来的配置时间。

## Aider 和 Goose：一个 git 原生，一个 MCP 原生

Aider（50,395，Apache-2.0）活得够久，也积累出了自己的脾气。它在 git 仓库里工作，建代码地图，改文件，自动生成提交信息。工作流本来就围着 commit 和 diff 转的人，用起来会顺手。它接本地模型也没问题，但模型弱，diff 就弱，工具补不了模型的短板。

Goose（57,421，Apache-2.0）最早在 Block 内部孵化，现在归在 aaif-goose 组织下。它围绕 MCP（Model Context Protocol）设计，扩展是一等公民，不是后补的。桌面端和 CLI 都有。团队已经在用 MCP 接工具的话，Goose 是从"我们有个 MCP 服务"到"Agent 能用了"最短的一条路。

## 怎么选

先从限制条件出发，不要从功能表出发。

代码不能出内网：补全选 Tabby，对话和编辑用 Continue 接 Ollama。其余方案多少都要把代码发给托管模型。

想要最省事的终端 Agent，并且已经在付模型订阅：按你用哪家模型，选 Codex CLI 或 Gemini CLI。两个都是 Apache-2.0，都在活跃开发，做危险操作前都会要你确认。

想在 VS Code 里用带审批的 Agent：Cline。只想要补全、不需要自主 Agent：Continue。

需要可审计的沙箱和 Web 界面：OpenHands。工作流以 git 为中心：Aider。正在搭 MCP：Goose。

## 实际花多少钱

工具免费，模型不免费。一次涉及 10 个文件的重构，加上仓库上下文和对话历史，单轮输入常见在 4 万到 12 万 token。按 Sonnet 级别模型每百万输入 token 约 3 美元算，一轮大约 0.12 到 0.36 美元，还没算输出。一天 20 轮，就是 2.4 到 7.2 美元。和工程师的时间比很便宜，和"我以为 20 美元订阅全包了"的预期比，很贵。

本地模型改变的是账本结构，不是把成本变成零。13B 模型 4-bit 量化，光权重就要约 8 GB 内存，还要加上下文。真正的成本是硬件和电费。补全这种高频小任务，这笔账通常划算；复杂的多文件修改，本地模型和托管的前沿模型还有差距，硬上的结果就是糟糕的 diff 和浪费掉的下午。

## README 不会写的局限

这十个项目都跑得很快。10 月还能用的配置格式，1 月可能就废弃了；插件 API 跨大版本也不保证兼容。团队使用时锁版本，升级前看 release notes。

Agent 跑分也没有看上去那么有说服力。SWE-bench 这类任务测的是仓库工作的一个窄切片，issue 描述往往还经过整理。它不会告诉你，这个工具在一个测试挂了一半、deadline 就在明天的混乱 monorepo 里表现如何。

star 也不是生产用户的信任票，它只是书签。我们因此记录最后提交时间、标出停更项目，那几个字段比排名更值得看。

## 常见问题

**个人开发者选哪个开源编程助手？**
在 VS Code 里工作、想要审批流程，选 Cline；常年待在终端，选 Aider。两个都是 Apache-2.0，都能接多家模型。先用托管模型，隐私或成本有要求再转 Ollama。

**这些工具能完全离线用吗？**
部分可以。Continue、Tabby、Aider 能通过 Ollama 或兼容服务接本地模型。Codex CLI 和 Gemini CLI 是托管模型的客户端，不属于离线工具。

**免费额度够日常用吗？**
轻度使用，有时够。Gemini CLI 的免费额度在这组里算大方的，但配额和条款会变。编程助手一旦变成日常流程的一部分，就该按付费 API 或本地 GPU 做预算，别把方案建立在免费额度上。

**本地跑编程助手需要 GPU 吗？**
7B–8B 模型做补全，16 GB 内存的现代笔记本就能用。Agent 式的多文件修改，24 GB 显存的 GPU 或 32 GB 的 Apple 芯片机器是更现实的门槛。纯 CPU 也能推理，但慢到会改变你使用工具的方式。

**Tabby 的许可证为什么是 NOASSERTION？**
GitHub 没能把它的许可证文件匹配到标准模板。可能是自定义许可证、附加条款，或者识别失败。去仓库里读 LICENSE，不要因为 README 写了"开源"就当成 Apache-2.0。
