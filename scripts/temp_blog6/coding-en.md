# Open-Source AI Coding Assistants Compared

There are more open-source coding assistants than anyone can reasonably evaluate. Ten of them have more than 30,000 GitHub stars each, and they overlap so much on paper that the comparison tables start to look identical.

They are not identical. The ten projects in our snapshot differ in where they run, which models they accept, and how much control you have when the agent wants to run a command. That last difference matters more than the star count.

This comparison uses the same snapshot as our [GitHub ranking](/blog/github-open-source-ai-ranking-2026): December 8, 2026, pulled from the GitHub REST API. The ten coding projects below hold 693,000 stars combined.

![Stars across the ten AI coding projects in the ranking](/images/github/coding-repos-en.svg "Sorted by total GitHub stars. Snapshot: December 8, 2026. Source: GitHub REST API.")

## The ten projects at a glance

| Project | Stars | Language | License | Where it runs | Model access |
|---|---|---|---|---|---|
| OpenAI Codex CLI | 137,563 | Rust | Apache-2.0 | Terminal | OpenAI models |
| Gemini CLI | 109,749 | TypeScript | Apache-2.0 | Terminal | Gemini models |
| OpenHands | 95,105 | TypeScript | MIT | Web UI + Docker sandbox | Many providers via LiteLLM |
| Cline | 72,110 | TypeScript | Apache-2.0 | VS Code | Bring your own key |
| Open Interpreter | 69,039 | Rust | Apache-2.0 | Terminal | Many providers |
| Goose | 57,421 | Rust | Apache-2.0 | Desktop + CLI | Many providers, MCP-native |
| Aider | 50,395 | Python | Apache-2.0 | Terminal | Many providers |
| Continue | 36,638 | TypeScript | Apache-2.0 | VS Code, JetBrains | Local or cloud models |
| Tabby | 33,940 | Rust | NOASSERTION | Self-hosted server | Self-hosted open models |
| Qwen Code | 31,193 | TypeScript | Apache-2.0 | Terminal | Qwen models |

A note on the table: "many providers" means the project lets you point at an OpenAI-compatible endpoint, so Ollama, vLLM, OpenRouter, and hosted APIs can all work. "Bring your own key" means the tool is a client; you pay the model provider directly.

## Terminal agents: Codex CLI, Gemini CLI, Qwen Code

Codex CLI (137,563 stars) is the most-starred coding project in the snapshot. OpenAI wrote it in Rust, and the result starts fast and feels like part of the shell. It reads the repository, drafts a patch, and runs commands in a sandbox. The sandbox is the feature to evaluate: on macOS it uses Seatbelt, on Linux Landlock and seccomp, and it will refuse some operations unless you explicitly loosen the policy. That friction is deliberate.

Gemini CLI (109,749) is the closest equivalent on Google's side, written in TypeScript and Apache-2.0 licensed. Its selling point is a generous free tier and a large context window. If your team already pays for Google Workspace or Gemini, the integration is convenient. If you need reproducible costs, check the quota terms first, because free tiers change.

Qwen Code (31,193) is a fork of Gemini CLI adapted for Qwen models. It is the newest project in the top ten and the one most tied to a single model family. That makes it a good fit if you already run Qwen locally; it makes it a weaker default if your team uses several providers.

Open Interpreter (69,039) sits somewhere between a terminal agent and a general automation tool. It lets a model write and execute code on your machine, which is powerful and also the reason to run it in a container until you trust the prompts you give it.

## IDE assistants: Cline, Continue, and the case for staying in the editor

Cline (72,110, Apache-2.0) is a VS Code extension with a plan/act workflow: the model proposes a plan, you approve it, then it edits files and runs commands. It supports bring-your-own-key across many providers and exposes MCP tools. The approval step is the product. A coding agent that can silently rewrite 12 files is not a feature most teams are ready for.

Continue (36,638, Apache-2.0) covers the quieter half of coding assistance: tab autocomplete, inline edit, and chat, across VS Code and JetBrains. It can point at local models through Ollama, which makes it the most practical option for a team that cannot send source code to a third party. Autocomplete quality depends heavily on the model and hardware; a 7B model on a laptop is usable for short completions, not for whole-file generation.

Tabby (33,940) is the self-hosted option: run a completion server on your own GPU, install the IDE plugin, and keep everything inside the network. It is a bigger operational commitment than an extension, and its license is reported as NOASSERTION by GitHub, so read the license file before a commercial deployment. For companies with strict data rules, it is often the only option that clears legal review.

OpenHands (95,105, MIT) deserves a mention even though it is not an IDE plugin. It runs agents in a Docker sandbox and gives you a web interface to inspect actions and artifacts. For teams that want agent work to be auditable, that separation is worth the extra setup.

## Aider and Goose: the git-native and the MCP-native

Aider (50,395, Apache-2.0) has been around long enough to have opinions, and it shows. It works on a git repository, builds a map of the code, edits files, and commits with generated messages. If your workflow already revolves around commits and diffs, Aider feels natural. It also works well with local models, though a weak model will produce weak diffs; the tool cannot compensate for the model.

Goose (57,421, Apache-2.0) started at Block and now lives under the aaif-goose organization. It is built around MCP, the Model Context Protocol, so extensions are first-class rather than an afterthought. It runs as a desktop app and a CLI. If your team is already wiring tools through MCP, Goose is the shortest path from "we have an MCP server" to "the agent can use it."

## How to choose

Start with the constraint, not the feature list.

If code cannot leave your network, the shortlist is Tabby for completions and Continue with Ollama for chat and edits. Everything else assumes a hosted model at some point.

If you want the lowest-friction terminal agent and already pay for a model subscription, Codex CLI or Gemini CLI depending on which provider you use. Both are Apache-2.0, both are actively developed, and both will ask for approval before doing something destructive.

If you want an agent inside VS Code with explicit approvals, Cline. If you want autocomplete everywhere and do not need an autonomous agent, Continue.

If you need an auditable sandbox and a web UI, OpenHands. If your workflow is git-first, Aider. If you are building on MCP, Goose.

## What it actually costs

The tools are free; the models are not. A typical agent turn on a 10-file refactor can send 40,000 to 120,000 input tokens once repository context and conversation history are included. At around $3 per million input tokens for a Sonnet-class model, that is roughly $0.12 to $0.36 per turn before output. Twenty turns a day is $2.40 to $7.20, which is cheap next to an engineer's time and expensive next to a $20 subscription if you assumed the subscription covered everything.

Local models change the math but not to zero. A 13B model at 4-bit needs about 8 GB of memory for weights, plus context; the electricity and hardware are the cost. For autocomplete, that trade is usually worth it. For complex multi-file edits, current local models still trail the hosted frontier, and pretending otherwise leads to bad diffs and wasted afternoons.

## The limitations nobody puts in the README

All ten projects move fast. A configuration format that worked in October may be deprecated in January, and plugin APIs are not stable across major versions. Pin versions in a team setup and read release notes before upgrading.

Agent benchmarks are also weaker evidence than they look. Scores on SWE-bench-style tasks measure a narrow slice of repository work, often with curated issue descriptions. They do not tell you how the tool behaves in a messy monorepo with a failing test suite and a deadline.

And stars are not votes of confidence from people who have run the tool in production. They are bookmarks. We track last-commit dates and flag stale projects for that reason; use those columns more than the rank.

## FAQ

**Which open-source coding assistant is best for a solo developer?**
Cline if you work in VS Code and want approvals, Aider if you live in the terminal. Both are Apache-2.0 and work with multiple model providers. Start with a hosted model, then move to Ollama if privacy or cost demands it.

**Can I use these tools completely offline?**
Yes, with limits. Continue, Tabby, and Aider can run against local models through Ollama or a compatible server. Codex CLI and Gemini CLI are clients for hosted models and are not offline tools.

**Are the free tiers enough for daily work?**
For light use, sometimes. Gemini CLI's free tier is the most generous in this group, but quotas and terms change. If coding assistance becomes part of your daily workflow, budget for a paid API or a local GPU rather than designing around a free tier.

**Do I need a GPU to run a coding assistant locally?**
For autocomplete on 7B–8B models, a modern laptop with 16 GB of memory is usable. For agent-style edits, a 24 GB GPU or a 32 GB Apple silicon machine is a more realistic floor. CPU-only inference works but is slow enough to change how you use the tool.

**Why is Tabby's license marked NOASSERTION?**
GitHub could not match the repository's license file to a standard template. That can mean a custom license, an added clause, or a detection failure. Read the LICENSE file in the repository; do not assume it is Apache-2.0 because the README says "open source."
