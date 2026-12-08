export interface CategoryContent {
  title: string;
  titleZh: string;
  subtitle: string;
  subtitleZh: string;
  intro: string;
  introZh: string;
  choose: string[];
  chooseZh: string[];
  relatedToolSlugs: string[];
}

export const githubCategoryContent: Record<string, CategoryContent> = {
  coding: {
    title: "AI Coding",
    titleZh: "AI 编程",
    subtitle: "Open-source coding agents, IDE assistants, and terminal copilots.",
    subtitleZh: "开源编程 Agent、IDE 助手与终端结对编程工具。",
    intro:
      "Open-source coding tools split into three rough groups: terminal agents that can edit files and run commands, IDE extensions that stay close to your editor, and self-hosted completion servers for private code. The projects below are ranked by GitHub stars, but the right choice depends on how much autonomy you want to give the model and whether your code can leave your machine.",
    introZh:
      "开源编程工具大致分三类：能在终端里改文件、跑命令的 Agent，贴着编辑器工作的 IDE 插件，以及面向私有代码的自托管补全服务。下面按 GitHub stars 排序，但真正该选哪个，取决于你愿意给模型多少自主权，以及代码能不能离开你的机器。",
    choose: [
      "Want full-task autonomy: OpenHands, Codex CLI, or Goose.",
      "Want to review every edit inside VS Code: Cline or Continue.",
      "Need self-hosted completion for a private codebase: Tabby or Continue.",
    ],
    chooseZh: [
      "想让 Agent 独立完成整块任务：优先看 OpenHands、Codex CLI 或 Goose。",
      "想在 VS Code 里逐步审核每次修改：优先看 Cline 或 Continue。",
      "代码不能出内网、需要自托管补全：优先看 Tabby 或 Continue。",
    ],
    relatedToolSlugs: ["cursor", "github-copilot", "continue", "tabnine"],
  },
  agents: {
    title: "AI Agents",
    titleZh: "AI Agent",
    subtitle: "Frameworks for tool use, multi-agent workflows, and browser automation.",
    subtitleZh: "工具调用、多 Agent 协作与浏览器自动化框架。",
    intro:
      "Agent frameworks differ less in the model they call and more in how they structure state, handoffs, and failure handling. Some are graph-based orchestration layers, some are batteries-included multi-agent teams, and some focus on one capability such as browser control. For a first project, pick the framework whose mental model matches your workflow instead of the one with the most stars.",
    introZh:
      "Agent 框架的差别不在调用哪个模型，而在如何组织状态、任务交接和失败处理。有的偏图结构编排，有的主打多 Agent 团队，有的只专注浏览器控制这类单一能力。第一次选型时，优先选心智模型和你的工作流一致的框架，而不是 star 最多的那个。",
    choose: [
      "Complex branching and human review: LangGraph.",
      "Role-based multi-agent teams: CrewAI or Google ADK.",
      "Browser tasks and web automation: Browser Use.",
    ],
    chooseZh: [
      "流程有分支、需要人工审核：优先看 LangGraph。",
      "想按角色编排多 Agent 团队：优先看 CrewAI 或 Google ADK。",
      "主要做网页操作和信息采集：优先看 Browser Use。",
    ],
    relatedToolSlugs: ["zapier", "make", "n8n"],
  },
  "local-llm": {
    title: "Local LLM",
    titleZh: "本地大模型",
    subtitle: "Runtimes, inference servers, and interfaces for running models yourself.",
    subtitleZh: "在自己机器上跑模型的运行时、推理服务和界面。",
    intro:
      "Running a model locally is a stack, not a single tool: a runtime loads the weights, an inference server exposes an API, and a UI makes it usable. Ollama is the fastest path for a laptop; llama.cpp is the portable engine underneath many tools; vLLM and SGLang target throughput on servers. Check quantization support and hardware compatibility before committing to one.",
    introZh:
      "本地跑模型是一套栈，而不是一个工具：运行时负责加载权重，推理服务暴露 API，界面负责日常使用。Ollama 是笔记本上最快的起步方式；llama.cpp 是很多工具共用的可移植底座；vLLM 和 SGLang 更偏向服务端吞吐。选型前先确认量化格式和硬件兼容性。",
    choose: [
      "First time running a model locally: Ollama or Jan.",
      "CPU, Mac, or mixed hardware: llama.cpp or llamafile.",
      "Serving many requests on GPUs: vLLM or SGLang.",
    ],
    chooseZh: [
      "第一次在本地跑模型：优先看 Ollama 或 Jan。",
      "用 CPU、Mac 或混合硬件：优先看 llama.cpp 或 llamafile。",
      "要在 GPU 上承载大量请求：优先看 vLLM 或 SGLang。",
    ],
    relatedToolSlugs: ["chatgpt", "claude", "perplexity"],
  },
  rag: {
    title: "RAG & Knowledge",
    titleZh: "RAG 与知识库",
    subtitle: "Retrieval pipelines, vector databases, and document-heavy knowledge apps.",
    subtitleZh: "检索管线、向量数据库与文档型知识库应用。",
    intro:
      "A RAG system has three separable layers: document parsing and chunking, retrieval (often a vector database), and the application or workflow on top. Dify and RAGFlow give you an end-to-end app; LlamaIndex and Haystack are frameworks for custom pipelines; Milvus, Qdrant, Chroma, and pgvector are storage choices. Start from the documents you actually have, not from the database benchmark.",
    introZh:
      "RAG 系统可以拆成三层：文档解析与切分、检索（通常是向量数据库）、以及上层应用或工作流。Dify 和 RAGFlow 提供端到端应用；LlamaIndex 和 Haystack 适合自建管线；Milvus、Qdrant、Chroma、pgvector 是存储层选择。选型应该从你手里的文档出发，而不是从数据库跑分出发。",
    choose: [
      "Want a working knowledge-base app fast: Dify or AnythingLLM.",
      "Have complex PDFs and tables: RAGFlow or Unstructured.",
      "Already run PostgreSQL: pgvector avoids a new database.",
    ],
    chooseZh: [
      "想快速搭一个能用的知识库应用：优先看 Dify 或 AnythingLLM。",
      "文档以复杂 PDF、表格为主：优先看 RAGFlow。",
      "已经在用 PostgreSQL：pgvector 可以少引入一个数据库。",
    ],
    relatedToolSlugs: ["notion", "obsidian", "mem"],
  },
};

export const githubHubCopy = {
  en: {
    badge: "Open-source AI, ranked weekly",
    title: "GitHub's most-starred AI projects",
    subtitle:
      "A curated leaderboard of active open-source AI tools across coding, agents, local models, and RAG. Star counts come from the GitHub API; the commentary is ours.",
    statsLabels: {
      repos: "repos tracked",
      categories: "categories",
      stars: "combined stars",
      updated: "last updated",
    },
    methodologyTitle: "How this ranking works",
    methodology: [
      "We curate a fixed list of active repositories instead of mirroring every GitHub search result.",
      "Stars, forks, language, license, and last commit come from the public GitHub API.",
      "Star growth is calculated from weekly snapshots; it is a popularity signal, not a quality score.",
      "Archived repositories and projects with no recent commits are flagged or excluded.",
    ],
    categoriesTitle: "Browse by category",
    topTitle: "Top 20 overall",
    topSubtitle: "Ranked by total GitHub stars across the four categories.",
    relatedTitle: "Read next",
    faqTitle: "Questions",
    faq: [
      {
        q: "Are GitHub stars a good measure of quality?",
        a: "No. Stars measure attention, not reliability or fit. Use them together with recent commits, license, documentation, and your own trial.",
      },
      {
        q: "How often is the data updated?",
        a: "The snapshot refreshes weekly through GitHub Actions. The update date is shown on every ranking page.",
      },
      {
        q: "Why are some well-known projects missing?",
        a: "We only include active, open-source projects that fit one of the four categories. Archived or dormant projects are reviewed and usually removed.",
      },
    ],
  },
  zh: {
    badge: "每周更新的开源 AI 榜单",
    title: "GitHub 上 star 最多的 AI 开源项目",
    subtitle:
      "覆盖 AI 编程、Agent、本地大模型和 RAG 的精选开源榜单。star 数据来自 GitHub API，点评由我们编辑撰写。",
    statsLabels: {
      repos: "个收录项目",
      categories: "个分类",
      stars: "累计 star",
      updated: "最近更新",
    },
    methodologyTitle: "这个榜单怎么来的",
    methodology: [
      "我们维护一份固定的活跃仓库名单，而不是把 GitHub 搜索结果直接搬过来。",
      "star、fork、语言、许可证和最近提交时间来自 GitHub 公开 API。",
      "star 增长按周快照计算，它只代表热度，不代表质量。",
      "已归档或长期没有提交的项目会被标注或移出榜单。",
    ],
    categoriesTitle: "按分类浏览",
    topTitle: "总榜 Top 20",
    topSubtitle: "按四个分类中的 GitHub stars 总量排序。",
    relatedTitle: "继续阅读",
    faqTitle: "常见问题",
    faq: [
      {
        q: "GitHub stars 能代表工具质量吗？",
        a: "不能。star 只代表关注度，不代表稳定性和适用性。建议结合最近提交、许可证、文档和实际试用一起判断。",
      },
      {
        q: "榜单多久更新一次？",
        a: "通过 GitHub Actions 每周刷新一次，每个榜单页都会显示数据更新时间。",
      },
      {
        q: "为什么一些知名项目没有收录？",
        a: "我们只收录仍在活跃维护、且属于四个分类的开源项目。归档或长期停滞的项目会定期复核并移出。",
      },
    ],
  },
};
