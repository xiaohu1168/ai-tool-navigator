# The Most Notable Open-Source AI Projects on GitHub in 2026

Star counts in open-source AI go stale faster than most people update their bookmarks. A list compiled last quarter can already be wrong about which agent framework is active, which inference engine added a backend, or which project quietly stopped shipping.

That is why we keep a weekly snapshot instead of a one-off list. The first snapshot, taken on December 8, 2026, covers 40 projects across four categories. Together they hold 3,231,765 GitHub stars. DeepSeek Harness leads at 292,014, followed by Ollama at 189,532 and AutoGPT at 188,348.

One warning before the list: stars measure attention, not production readiness. AutoGPT has more stars than almost anything here and is still a poor choice for a workflow that must run unattended. We flag maintenance and licensing where it matters, but do not treat a high rank as a recommendation.

![The 12 most-starred AI open-source projects on GitHub](/images/github/top-repos-en.svg "Ranked by total GitHub stars. Snapshot: December 8, 2026. Source: GitHub REST API.")

## How we built the list

We started with 55 candidate repositories and queried each one through GitHub's REST API for stars, license, primary language, archived status, and the date of the last push. Repositories that had moved, returned 404, or had gone more than six months without a commit were dropped. The final set is deliberately small: 10 projects per category, all active, all relevant to someone building with AI rather than just reading about it.

The 40-repo cap is editorial. A directory of 400 repos would generate more pages and less signal. If a project you rely on is missing, the contact link at the bottom of the ranking page is the right place to argue for it.

## AI coding: the terminal is the new IDE

The coding category totals 693,000 stars across 10 projects, and the top of the table is dominated by command-line agents.

OpenAI Codex CLI (137,563 stars, Apache-2.0, Rust) is the highest-ranked coding project. It runs in the terminal, reads the repository, proposes patches, and can execute commands inside a sandbox. The Rust rewrite matters in practice: startup is fast enough that the tool feels like a shell command rather than an application.

Gemini CLI (109,749, Apache-2.0, TypeScript) follows a similar model but leans on Gemini's large context window and a free tier tied to a Google account. That free tier is the reason many people try it first. It is also the reason teams need to check quota limits before standardizing on it.

OpenHands (95,105, MIT) takes a different route. It runs an agent in a Docker sandbox and exposes a web UI, which makes it easier to audit what the agent did after the fact. If your security team asks "what exactly did it execute?", OpenHands has a better answer than a terminal agent that ran commands in your home directory.

Cline (72,110, Apache-2.0) stays inside VS Code and asks you to bring your own model key. Aider (50,395, Apache-2.0) is the git-native option: it edits files and commits changes with sensible messages, which sounds minor until you have reviewed a 40-file agent diff by hand. Continue (36,638) covers autocomplete and chat across VS Code and JetBrains, and Tabby (33,940) is the one to look at when code cannot leave your network.

The pattern across all ten: the interface is converging on "agent with tools, sandbox, and a diff view." The real differences are model access, permission model, and how much of your repository the tool sends upstream.

## Agents: the star leader is not the safe default

Agents account for 989,250 stars, the largest category total. DeepSeek Harness (292,014, MIT) is a plugin-based harness for multi-tool workflows and currently tops the entire ranking. AutoGPT (188,348) remains the project that introduced autonomous agents to a mass audience, but its star count is partly historical momentum. The current AutoGPT platform is more useful than the original loop, yet we would still not point it at a production system without guardrails and a human approval step.

LangChain (150,494, MIT) and LangGraph (45,972, MIT) sit at opposite ends of the same ecosystem. LangChain is broad and convenient; LangGraph is the lower-level state machine you reach for when a chain becomes a graph with retries and human-in-the-loop pauses. Browser Use (122,993, MIT) is the standout for web automation, and its star growth reflects a real need: many business processes still end at a website with no API.

For multi-agent orchestration, Google's ADK (22,593), CrewAI (61,616), OpenAI's Agents SDK (31,083), and Smolagents (30,714) are all credible. AutoGen is not in the active list: Microsoft archived the repository, and new projects should start from its successor or one of these instead. Choose based on observability and failure handling, not on GitHub rank. An agent framework that cannot show you why a tool call failed is a liability once the demo ends.

## Local LLMs: Ollama is the front door, llama.cpp is the engine room

The local-LLM category totals 969,000 stars. Ollama (189,532, MIT) is what most people mean when they say "run a model locally": one command, a model registry, and an OpenAI-compatible endpoint. Open WebUI (160,494) adds the chat interface and user management that Ollama deliberately leaves out. Together they are the default self-hosted stack for a small team.

Transformers (169,729, Apache-2.0) is less a runtime than the library nearly every other tool depends on. llama.cpp (138,086, MIT) is the C++ engine underneath many local stacks, including Ollama, and remains the best answer for Apple silicon and CPU-only machines.

The split that matters for production is different. vLLM (98,433, Apache-2.0) and SGLang (39,543, Apache-2.0) are built for throughput and serving many requests; LocalAI (50,745, MIT) packages an OpenAI-compatible server for text, image, and audio models; exo (48,725) pools everyday devices into a cluster; Jan (46,509) and llamafile (26,806) target desktop and offline use. Pick Ollama for a laptop, vLLM or SGLang for a GPU server, and Tabby or Continue if the model's job is code completion.

A practical hardware note: a 7B–8B model at 4-bit quantization needs roughly 5 GB for weights, and a 13B model needs around 8 GB, before context. A 32 GB machine can run a 13B model with a reasonable context window; a 16 GB laptop is happier with 7B–8B. Anyone promising 70B performance on a thin laptop is selling something.

## RAG: Dify wins on stars, RAGFlow wins on messy PDFs

RAG and knowledge tools total 581,000 stars. Dify (162,605) is the highest-ranked RAG project because it is more than a retrieval library: it bundles workflows, agents, and a UI, which is what teams want when they need an internal app next week. Its license is reported by GitHub as NOASSERTION, so read the repository's license file before shipping it as part of a commercial product.

RAGFlow (95,284, Apache-2.0) focuses on document understanding. If your corpus is scanned PDFs, tables, and multi-column layouts, it is often better out of the box than a generic pipeline. AnythingLLM (68,991, MIT) is the fastest path to a private chat-over-documents tool for a small team. LlamaIndex (53,187, MIT) and Haystack (27,182, Apache-2.0) are frameworks for people who want to own the pipeline.

The infrastructure layer is crowded and healthy. Milvus (46,827), Qdrant (35,923), Chroma (29,847), and pgvector (23,957) all solve vector search at different scales. pgvector is the pragmatic choice if you already run PostgreSQL: one extension, one backup strategy, no new service to operate. GraphRAG (36,957, MIT) is interesting for cross-document reasoning, but its indexing cost is real because it asks an LLM to extract entities and relationships across the corpus. Budget the tokens before you budget the demo.

![Total GitHub stars by category](/images/github/categories-en.svg "Combined stars of the 40 projects tracked in this snapshot. Snapshot: December 8, 2026.")

## What the star count hides

Three things are worth checking before you adopt anything from this list.

First, licensing. GitHub reports NOASSERTION for several large projects, including AutoGPT, Open WebUI, Dify, Jan, Tabby, llamafile, and pgvector. That does not mean the license is bad; it means GitHub could not match the file to a standard template. Read the actual LICENSE file. A permissive-looking README is not a license.

Second, maintenance. A repository can keep its stars while its issue tracker fills with unanswered bug reports. Our ranking table shows the last commit date and flags projects that have gone more than 180 days without one. That signal is more useful than the star delta for tools you plan to run for years.

Third, security. Coding agents and browser agents execute actions on your behalf. OpenHands runs in a Docker sandbox; Codex CLI has its own sandbox; a hastily configured Aider session has whatever permissions your shell has. The star count says nothing about the blast radius.

We publish the 7-day star change once two weekly snapshots are available. The first snapshot has no delta column by design; inventing one would defeat the point of tracking it.

## How to use the ranking

If you want one recommendation per category: Codex CLI for terminal coding, Cline or Continue for IDE work, Ollama plus Open WebUI for local models, Dify for a fast internal RAG app, and RAGFlow when the documents are ugly. Those are starting points, not final answers.

The full table, category pages, and weekly updates live at [heyaihub.com/github](https://heyaihub.com/github). Each category page includes the ten projects, their licenses, languages, and last commit dates.

## FAQ

**How often is the ranking updated?**
Weekly. A scheduled job pulls fresh metadata from the GitHub API and commits the new snapshot. The page itself is cached for a day, so you may see yesterday's numbers for a few hours after the update.

**Why only four categories?**
Because a category with five thin entries is worse than no category. We would rather add categories when we can verify ten active projects each. Local LLM, agents, coding, and RAG cover the questions readers ask us most.

**Why is my favorite project missing?**
The list is curated, not exhaustive. We require an active repository, a clear license, and relevance to people building with AI. Send a suggestion through the contact page and we will check it against the same criteria.

**Do more stars mean a better tool?**
No. Stars measure attention over time. They are useful for discovering projects and nearly useless for predicting whether a tool fits your workflow. Check the license, the last commit, and the issue tracker before you commit.

**What counts as an AI project here?**
Projects whose main job is building, running, or applying AI models. A general-purpose database with a vector extension qualifies when it is central to RAG work; a chatbot wrapper with no active development does not.
