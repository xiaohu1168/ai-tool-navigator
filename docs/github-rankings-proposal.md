# GitHub 开源 AI 榜单 + 博客配图：调研与落地方案

日期：2026-12-08
状态：调研稿，供团队评审；尚未开发

## 一、结论先说

1. **GitHub 榜单值得做，但它是一个新的内容栏目，不是现有工具库的附属功能。** 当前 123 个工具里只有 1 个链接指向 GitHub（GitHub Copilot，且并非开源项目）。要做出可信的榜单，需要单独维护一份 60–100 个开源仓库的策展名单。
2. **不要做“按 star 排序的搬运页”。** 这类页面同质化严重，正好撞上 Google 打击的 thin content / 程序化 SEO 模板页。可行做法是：人工策展 + 原始数据（周 star 增量、最近提交、许可证、自部署难度）+ 每页 500 字以上独立解读。
3. **建议先做 1 个总榜 + 8 个分类榜 + 6–8 篇配套文章**，中英双语，数据每周自动更新。先验证收录和长尾流量，再扩页面，不要一上来铺几百个仓库详情页。
4. **文章配图建议以“原创数据图 + 品牌化示意图”为主，不建议用通用 AI 插图凑数。** 榜单文章最适合放 star 对比条形图、分类占比图、周增长折线图；这些图同时能提升停留时间和被引用概率。

## 二、机会与竞品

已存在的同类站点（说明需求真实存在，但也说明竞争不低）：

- AI Rank（airanks.app）：号称追踪 3 万多个 AI 项目，有“今日新增 star”和增长率。
- Archestack：按 RAG、语音等分类做 0–100 评分和 30 天 star 增长。
- FindPicked：按 GitHub stars 给 AI Agent 排名，支持分类筛选。
- Open Source Radar：Top 30，带 24 小时 / 7 天 star 变化。
- GitHub 自身 Trending / topics、star-history.com：用户查“某个项目火不火”的默认入口。

空白点：

- 中文内容少，且多数只是机翻榜单；中文开发者需要“这是什么、适不适合我、怎么部署”的解释。
- 多数榜单只给累计 star，老项目长期霸榜；**周 star 增量**更能反映当下热度。
- 把“开源榜单”和“商业 AI 工具目录”放在同一个站内互相导流，目前做得好的不多。

建议主攻关键词（中英各一套）：

- 中文：GitHub AI 开源项目排行、2026 最火 AI 开源项目、开源 AI 编程助手、本地部署大模型工具、RAG 框架对比、开源 AI Agent 框架。
- 英文：open source AI tools github, most starred AI repos, open source coding assistant, self-hosted AI stack, RAG framework comparison。

## 三、推荐的数据与页面方案

### 3.1 数据：人工策展 + 每周快照，不在运行时调 GitHub API

GitHub API 的限制（官方文档）：

- 未认证 REST：60 次/小时；未认证搜索：10 次/分钟。
- 认证后核心 REST：5,000 次/小时；搜索：30 次/分钟；单次搜索最多 1,000 条结果。
- 因此**不要在页面请求时实时抓 GitHub**，也不要把 token 发到浏览器。

推荐架构：

1. `data/github_repos_seed.json`：人工维护的仓库名单，字段包括 `repo`、`category`、`name_zh`、`why`（一句话推荐理由）、`tags`。
2. `scripts/refresh-github-rankings.js`：
   - 读取 seed，逐个请求 `GET /repos/{owner}/{repo}`（80 个仓库约 80 次请求，认证额度完全够用）。
   - 写入 `data/github_rankings.json`：stars、forks、language、license、pushed_at、archived、description、topics、抓取时间。
   - 把本次 stars 追加到 `history`（按周去重），用于计算 7 天增长。
   - 对 archived、超过 180 天无提交、star 异常暴涨的仓库打标记，页面默认过滤或标注。
3. GitHub Actions 每周一刷新并提交 JSON（`contents: write`），自动触发 Netlify 部署。
   - 不需要额外 PAT，Actions 自带的 `GITHUB_TOKEN` 只读公开仓库即可。
   - 周更提交本身也算仓库活动，避免公开仓库的定时任务 60 天自动停用。
4. 页面通过 ISR 读取 JSON，设置 `revalidate = 86400`；API 挂掉也不影响线上，因为线上读的是已提交快照。

### 3.2 页面：一个总榜 + 八个分类榜

- `/github`（中文 `/zh/github`）：榜单首页。
  - 说明“我们怎么选”“star 不等于质量”“数据更新时间”。
  - 总榜 Top 20，列：排名、项目、一句话介绍、stars、7 天增长、语言、最近提交、许可证。
  - “本周上升最快”单独一块（有历史数据后才有）。
  - 分类入口、相关文章、订阅入口。
- `/github/[category]`：8 个分类，每类 10–15 个仓库。
  - 建议分类：AI 编程助手、Agent 框架、本地大模型、RAG/知识库、图像与视频、语音与音频、自动化工作流、AI 效率工具。
  - 每个分类页写 500 字以上独立导语：这类工具解决什么问题、选型维度、常见坑。
- **暂不做** `/github/[owner]/[repo]` 详情页。绝大多数内容会与 GitHub 仓库页重复，容易变成 thin page。先用榜单页 + 编辑点评承载。
- 结构化数据：榜单页用 `ItemList`，文章用 `Article`；更新时间显示在页面和 JSON-LD 里。
- 内链：开源工具详情页（如 Continue）加“查看 GitHub 榜单”入口；榜单页链到对应工具评测和对比文章。

### 3.3 配套文章（先做 6–8 篇）

1. 2026 年 GitHub 上最火的 30 个 AI 开源项目（总榜配套，可拆中英两版）
2. 开源 AI 编程助手怎么选：Aider vs Continue vs Cline vs OpenHands
3. 本地跑大模型：Ollama vs llama.cpp vs vLLM
4. RAG 框架对比：Dify vs RAGFlow vs LangChain
5. 开源 AI Agent 框架：LangGraph vs CrewAI vs AutoGen
6. 图像生成工作流：ComfyUI vs Stable Diffusion WebUI
7. 开源 TTS：Fish Speech vs OpenVoice vs Piper
8. 自动化工作流：n8n vs Dify vs Flowise

每篇文章的结构建议：结论先行 → 对比表 → 3–5 个关键维度 → 适用/不适用场景 → 榜单和站内相关页面链接。不要写成仓库 README 的中文摘要。

## 四、博客配图方案

### 4.1 现状

- 博客正文由 `react-markdown` 渲染，Markdown 图片能显示，但没有懒加载、尺寸约束、图注和统一圆角样式。
- 目前 97 篇文章没有一张配图，`public/` 下也没有博客图片目录。
- 文章页没有 `cover_image` 字段，列表卡片和详情页都是纯文字。

### 4.2 建议改动（按优先级）

1. **渲染层**：给 `MarkdownContent` 增加自定义 `img` 组件——`loading="lazy"`、`decoding="async"`、`width/height`、圆角边框、可选图注（用 `title` 作为 caption）。
2. **封面图**：给 `BlogPost` 增加可空 `cover_image` 字段，列表卡片、文章头部、JSON-LD 和 OG 使用；没有封面时继续用现有 `/api/og`。
3. **图片规范**：
   - 封面 1200×675（16:9），正文图宽度 1200px 以内，WebP/AVIF，单张控制在 200KB 内。
   - 文件名用英文描述性命名，例如 `github-top-ai-repos-2026.webp`。
   - 每张图必须有具体 alt 文本；图注注明数据来源和统计日期。
4. **图片来源优先级**：
   - 第一优先：用榜单数据生成的原创图表（star 对比、分类占比、周增长），可信且可被引用。
   - 第二优先：品牌色示意图/流程图（SVG 或设计稿），保持全站一致。
   - 第三优先：经授权的产品截图；避免直接抓竞品页面。
   - 不建议用通用 AI 生成的“科技感插图”填充版面，容易显得低质，也不利于 E-E-A-T。
5. **性能**：首屏封面图可 `priority`，正文图全部懒加载；图片加固定宽高避免 CLS；AdSense 广告不要紧贴图片堆叠。

### 4.3 配图对流量和收入的实际作用

- 图片本身主要带来 Google Images 的次要流量和更高的停留时间，不应期待它单独带来大量自然搜索。
- 对 AdSense 来说，原创图表和清晰的图文结构有助于内容质量评估，但前提是文章本身有独立观点，不是图片堆砌。
- 榜单文章的图表是可引用资产，适合被其他博客/社区转载，带来外链。

## 五、分阶段计划

### 阶段 1：MVP（建议 3–5 个开发日 + 2–3 个内容日）

- 策展 60–80 个仓库，验证仓库名、许可证、最近提交。
- 写刷新脚本 + 首次生成 JSON；先手动跑，暂不接 Actions。
- 上线总榜 + 8 个分类榜（中英），每条带一句话编辑点评。
- 发 2 篇配套文章（总榜 + 开源编程助手对比）。
- 加 sitemap、ItemList、页面更新时间、内链。
- 观察 4 周 GSC 收录、曝光、点击和停留。

### 阶段 2：数据差异化（约 1 周）

- 接入 GitHub Actions 周更，积累 4 周 star 历史，上线“7 天增长/排名变化”。
- 加“本周上升最快”“新晋项目”模块。
- 增加 4–6 篇分类对比文章，形成内容簇。

### 阶段 3：扩展与变现（视数据决定）

- 视收录情况增加分类或语言维度，不盲目扩仓库详情页。
-  newsletter 导读、榜单数据引用、社区分发。
- 评估赞助位/广告位，但榜单排序不卖，避免失去公信力。

## 六、风险与红线

- **star 不等于质量**：页面必须写明口径；过滤 archived、长期不维护、刷 star 的仓库。
- **thin content**：不做几百个模板化仓库页；分类页要有独立解读。
- **API 限制**：只读快照，不在浏览器调 API；token 只放服务端/CI。
- **数据版权**：仓库描述只做参考，推荐理由自己写；不批量复制 README；不滥用 GitHub 商标/logo。
- **维护成本**：榜单需要每季度人工复核一次分类和收录标准，否则会积累死项目。
- **流量预期**：榜单是长期资产，不会立刻带来大量流量；前 3 个月以收录和长尾词为主，不建议为此投入过多开发资源而影响主站工具库。

## 七、需要团队拍板的几件事

1. 是否把 GitHub 榜单作为独立栏目立项？（建议：是，但先做 MVP，不一次性铺量）
2. 首发 8 个分类是否合适？是否优先只做“AI 编程助手 / Agent / 本地大模型 / RAG”四个？
3. 中文优先还是中英同步？（建议：中文先发，英文同步精编版，避免纯机翻重复内容）
4. 是否接受 GitHub Actions 每周自动提交数据？（建议：接受，零额外密钥，失败不影响站点）
5. 配图是否走“原创数据图 + 品牌示意图”路线？（建议：是，不用通用 AI 插图）

## 八、参考来源

- GitHub REST API 搜索限制（未认证 10 次/分钟、认证 30 次/分钟、1,000 条上限）：https://docs.github.com/en/rest/search/search
- GitHub REST API 速率限制：https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
- AI Rank 开源榜：https://airanks.app/zh/open-source
- Archestack Best of Open-Source AI：https://archestack.com/best-of-ai
- FindPicked AI Agents 榜：https://findpicked.com/agent
- Open Source Radar：https://vqv.me/open-source
- GitHub 星标榜单的程序化 SEO 实践：https://casparwre.de/blog/programmatic-seo-rankings
- 程序化 SEO 与薄内容风险（2026）：https://ranki.io/blog/programmatic-seo-2026-guide
