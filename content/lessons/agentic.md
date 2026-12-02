# kind: lessons
# track: agentic

@ a-how-agents-work
name: How coding agents work
level: 1
summary: A coding agent is a language model in a loop. It reads the conversation, decides on a tool call such as reading a file, editing it or running a command, sees the result and repeats until it decides it is done. The harness around the model supplies the tools, the permissions and the system prompt, and it matters almost as much as the model.

Everything the agent knows right now sits in its context window, measured in tokens. That one constraint explains most of the advice in this track: why long sessions degrade, why specific prompts beat vague ones, and why feedback from tests and type checks is so valuable.
outcomes: Describe the agent loop in your own words; Explain what a token and a context window are and why the window is a budget; Predict which tasks an agent will find easy and which hard
terms: coding-agent, agent-harness, context-window, token, tool-use, hallucination
read: url:Building effective agents (Anthropic)=https://www.anthropic.com/engineering/building-effective-agents; url:How to Actually Code with AI (NetworkChuck and Matt Pocock)=https://youtu.be/mU8WKII1gpk

@ a-vibe
name: Vibe coding versus engineering
level: 2
summary: Vibe coding means accepting whatever the model produces and steering by feel. It is fine for throwaway prototypes and hazardous for anything you must maintain, because you accumulate code that nobody understands, including you.

Agentic engineering keeps the human accountable for design, review and verification and delegates the typing. The terms to learn here are comprehension debt, sycophancy and the review bottleneck, because they are where fast generation turns into slow delivery.
outcomes: Decide when vibe coding is acceptable and when it is not; Recognize sycophancy in an agent's reply to a flawed plan; Explain why review rather than generation becomes the bottleneck
prereq: a-how-agents-work
terms: vibe-coding, comprehension-debt, sycophancy, code-review-bottleneck, hallucination, skill-atrophy
read: wiki:Vibe_coding

@ a-context
name: Context engineering
level: 2
summary: Context is the working memory you hand the model. Fill it with the right things, the relevant files, the plan and the constraints, and keep the rest out. As a session grows, quality drops well before the window is full, which is why people talk about a smart zone early in a session and a dumb zone later.

The tools are compaction (summarise and continue), a clean reset (start fresh from a short handoff document) and keeping each task small enough to finish inside the good part of the window.
outcomes: Recognize the signs of context rot in a long session; Choose between compaction and a clean reset; Write a handoff document another session can start from
prereq: a-how-agents-work
terms: context-engineering, context-rot, smart-zone, compaction, clean-reset, handoff-document
read: url:Effective context engineering for AI agents (Anthropic)=https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
challenge: ch-handoff

@ a-grilling
name: Grilling and the PRD
level: 2
summary: Most failed agent runs fail before any code exists, because the request was vague and the agent guessed. A grilling session flips the usual direction. You ask the agent to interview you, one question at a time, until you both share the same picture of the feature.

The result is a short product requirements document, a PRD, with the problem, the user stories, the decisions made and what is out of scope. It is far cheaper to find a wrong assumption in a conversation than in a pull request.
outcomes: Run a grilling session on a feature you have not specified yet; Turn the conversation into a one-page PRD; Name the decisions and non-goals that prevent scope creep
prereq: a-how-agents-work
terms: grilling-session, prd, problem-framing, requirements-discovery, ubiquitous-language, glossary-md
read: url:How to Actually Code with AI (NetworkChuck and Matt Pocock)=https://youtu.be/mU8WKII1gpk
challenge: ch-grill-me

@ a-vertical-slices
name: Vertical slices and fast feedback
level: 2
summary: Break a PRD into vertical slices. Each one cuts through every layer, from input to storage to display, and ends with something you can run and check. Horizontal plans, such as build the data layer first, then the logic, then the interface, delay all feedback until the end.

Mark each slice as HITL, needing a human in the loop for a decision or a taste check, or AFK, safe to hand to an agent and walk away from. Good slices are small enough to verify with a test, a type check or a screenshot.
outcomes: Slice a feature into end-to-end increments; Label slices as human-in-the-loop or away-from-keyboard; Define the check that proves each slice is done
prereq: a-grilling
terms: vertical-slice, hitl-and-afk, human-in-the-loop, feedback-loop, tests-as-spec, spec-driven-development, tracer-bullet
read: book:pragprog
challenge: ch-vertical-slices

@ a-agents-md
name: Teaching the repo to the agent
level: 2
summary: An agent starts every session knowing nothing about your project. Put the essentials in files it reads automatically: an AGENTS.md or CLAUDE.md with the commands to build, test and lint, the layout of the repo and the rules you keep repeating, plus a glossary of your domain words and short decision records that explain why things are the way they are.

Keep these files short and concrete. Every line costs context on every run, so add a rule only after you watch the agent break it, and delete rules that stopped mattering.
outcomes: Write an AGENTS.md that gets a fresh agent productive in minutes; Record a design decision as a short ADR; Prune instructions that no longer earn their tokens
prereq: a-context
terms: agents-md, glossary-md, adr, agent-skill, ubiquitous-language
read: url:AGENTS.md convention=https://agents.md; url:Documenting architecture decisions (Michael Nygard)=https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions
challenge: ch-agents-md

@ a-tooling
name: Tools, MCP, skills and hooks
level: 3
summary: Agents act through tools. The Model Context Protocol, MCP, is a standard way to plug tools and data sources into an agent. Skills are folders of instructions the agent loads when they are relevant, and hooks are scripts the harness runs at fixed points, for example to format code after an edit or block a dangerous command.

The rule of thumb: use a hook when something must always happen, a skill when the agent should know how to do a kind of task, and MCP when it needs live access to another system. Too many tools bloat the context and confuse the choice.
outcomes: Pick between a hook, a skill and an MCP server for a given need; Explain how an agent decides to call a tool; Add a hook that runs your tests or formatter after every edit
prereq: a-how-agents-work, a-agents-md
terms: mcp, tool-use, agent-skill, hook, subagent, plan-mode
read: url:Model Context Protocol=https://modelcontextprotocol.io; url:Claude Code hooks guide=https://code.claude.com/docs/en/hooks-guide

@ a-ralph
name: Ralph loops and AFK work
level: 3
summary: A Ralph loop runs the same prompt again and again against a shared task list. Each iteration picks one task, finishes it in a fresh context, commits and exits, and the loop starts the next. Because every iteration begins clean, quality does not decay the way one very long session does.

It works when slices are small, checks are automatic and the agent runs in a sandbox with a cap on iterations. Treat it as a way to burn through well-specified AFK slices overnight, then review the commits in the morning.
outcomes: Explain why fresh context per task beats one long session; Write a loop script with a stop condition and an iteration cap; Decide which slices are safe to leave running unattended
prereq: a-vertical-slices, a-context
terms: ralph-loop, hitl-and-afk, sandbox, git-checkpoint, feedback-loop, plan-mode
read: url:Geoffrey Huntley on the Ralph technique=https://ghuntley.com/ralph/
challenge: ch-ralph-loop

@ a-parallel
name: Parallel agents and worktrees
level: 3
summary: Once slices are independent you can run several agents at once, each in its own git worktree, which is a separate working directory on its own branch sharing one repository. Subagents split work inside a session so the main context stays clean.

The limit is not compute but you. Every agent produces code you must understand, so parallelism is worth it only up to the number of reviews you can do well, and slices that touch the same files will conflict.
outcomes: Set up two git worktrees for two agents on separate slices; Use a subagent for a search-heavy side task; Estimate your review capacity before adding more agents
prereq: a-ralph, a-tooling
terms: git-worktree, parallel-agents, subagent, code-review-bottleneck, sandbox
read: url:git worktree documentation=https://git-scm.com/docs/git-worktree

@ a-architecture
name: Architecture review for agent-made code
level: 3
summary: Left alone, agents add code in the nearest convenient place, and a codebase can drift into many shallow, tangled modules. Schedule an architecture review pass. Ask the agent to find shallow modules and leaky boundaries, propose ways to deepen them and then apply the ones you agree with as small refactorings under tests.

Use a prototype branch when you are unsure about a design. Let the agent build a throwaway version to answer a question, learn from it, then delete it and build the real thing with intent.
outcomes: Run an architecture review pass and judge the proposals critically; Use a throwaway prototype to answer a design question; Explain why test-covered deep modules suit agents
prereq: a-vertical-slices, d-deep-modules
terms: architecture-review-pass, prototype-branch, deep-module, shallow-module, code-review-bottleneck, prototype
read: book:aposd
challenge: ch-architecture-pass

@ a-evals
name: Evals and verification
level: 3
summary: You cannot trust what you do not check. A feedback loop of types, tests, linters, screenshots and runtime logs lets an agent notice its own mistakes. An eval is a small set of tasks with automatic checks that you rerun when you change a prompt, a model or an instruction file, so you know whether the change helped.

Games are hard to verify with unit tests alone, so combine headless test runs with screenshots, recorded input replays and simple state assertions.
outcomes: Add a fast automated check an agent can run after each change; Build a five-task eval and compare two versions of AGENTS.md; Use screenshots or logs as feedback for visual and gameplay work
prereq: a-vertical-slices, d-tdd
terms: evals, feedback-loop, tests-as-spec, spec-driven-development, verification-gap, visual-feedback-gap
challenge: ch-agent-evals

@ a-safety
name: Agent safety
level: 3
summary: An agent that can run commands and read the web can be tricked by the text it reads. Prompt injection hides instructions in a page, an issue or a file, and the agent may follow them. The defence is layered: run agents in a sandbox without secrets, grant the least permission needed and review anything that leaves the machine.

Treat generated code as untrusted input too. Check any dependency the agent adds, because models sometimes invent package names that an attacker can then register.
outcomes: Explain how a prompt injection works and why filtering text alone is not enough; Set up a sandbox with minimal permissions for an overnight run; Review an agent-added dependency before accepting it
prereq: a-tooling
terms: prompt-injection, sandbox, hook, hallucination, threat-modeling, tool-use
read: url:OWASP Top 10 for LLM applications=https://genai.owasp.org/llm-top-10/; wiki:Prompt_injection
challenge: ch-injection-drill
