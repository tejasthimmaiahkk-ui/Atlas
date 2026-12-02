# kind: terms
# track: agentic

@ coding-agent
name: Coding agent
level: 1
short: A model that reads files, runs commands and edits code in a loop until a task is done.
full: Unlike a chat window, an agent acts: it searches the repository, makes edits, runs tests, reads the output and tries again. The loop of observe, act and check is what makes it useful and also what makes it risky, because each step can compound earlier mistakes. Your job shifts from typing code to steering and reviewing.
ai: Agents are confident by default. They report success unless something in the loop, such as a failing test, tells them otherwise.
related: agent-harness, feedback-loop, tool-use, context-window
src: url:Building effective agents=https://www.anthropic.com/engineering/building-effective-agents; url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ agent-harness
name: Agent harness
level: 2
short: The program around the model that supplies tools, memory, permissions and the loop.
full: The model only produces text. The harness turns that text into actions: it defines which tools exist, feeds results back, manages the context, and asks for approval when needed. Two products on the same model can behave very differently because their harnesses differ.
related: coding-agent, tool-use, hook, agent-skill, mcp
src: url:Building effective agents=https://www.anthropic.com/engineering/building-effective-agents

@ context-window
name: Context window
level: 1
short: The limited amount of text, measured in tokens, a model can consider at once.
full: Everything the agent knows in a session sits in the window: instructions, files it read, command output and the conversation. When it fills, older material must be dropped or summarized. Bigger windows help, but quality does not stay flat as they fill, so what you put in matters as much as how much fits.
related: token, smart-zone, context-rot, compaction, context-engineering
src: url:Effective context engineering=https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents

@ token
name: Token
level: 1
short: The chunk of text a model reads and writes; roughly three quarters of an English word.
full: Models process tokens, not characters or words. Cost, speed and window size are all counted in tokens. Code often uses more tokens per line than prose because of symbols and identifiers, and a large file read can quietly consume a big share of the window.
related: context-window, smart-zone, compaction
src: wiki:Large_language_model

@ context-engineering
name: Context engineering
level: 2
short: Deciding what information goes into the model's window, when, and in what form.
full: The skill beyond writing a good prompt. It covers which files to show, which to leave out, how to summarize history, what rules to pin in an instruction file and when to start fresh. Small, relevant, well-organized context beats a huge dump.
ai: More context is not better. Irrelevant files pull the model toward the wrong patterns.
related: context-window, agents-md, smart-zone, handoff-document, context-rot
src: url:Effective context engineering=https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents

@ context-rot
name: Context rot
level: 2
short: Output quality declining as a long session accumulates more and more material.
full: As the window fills with old attempts, stale output and dead ends, the model attends less well to the part that matters and starts repeating earlier mistakes. Symptoms are forgotten instructions, circular fixes and sudden carelessness. The remedy is shorter sessions and clean restarts, not louder prompts.
related: smart-zone, compaction, clean-reset, context-window
src: url:Effective context engineering=https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents

@ smart-zone
name: Smart zone and dumb zone
level: 2
short: Models work best early in the window and get worse as it fills; stay in the smart part.
full: Matt Pocock's shorthand for a practical effect: the first stretch of the context window gives sharp, careful work, while a crowded window gives sloppier results. His habit is to size tasks so each one finishes inside the smart zone, then clear the context and start the next. It is a rule of thumb, not an exact threshold.
ai: The agent will not warn you that it has gone dumb. Watch the context meter and reset on schedule.
related: context-rot, clean-reset, vertical-slice, ralph-loop, context-window
src: url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ compaction
name: Compaction
level: 2
short: Summarizing the conversation so far so a session can continue within the window.
full: When the window nears its limit, the harness asks the model to condense history into a shorter summary and carries on. It keeps momentum but the summary is lossy and can drop the detail you needed. Compacting once is fine; compacting repeatedly leaves you working from a summary of a summary.
related: clean-reset, handoff-document, context-rot, context-window
src: url:Effective context engineering=https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents

@ clean-reset
name: Clean reset
level: 2
short: Clearing the context and starting a new session from a short written brief.
full: Instead of dragging a long, murky conversation forward, you save what matters to a file, clear everything and begin again with only that file. The agent starts in its smart zone with exactly the context you chose. It costs a minute of writing and usually saves far more in avoided confusion.
related: compaction, handoff-document, smart-zone, context-rot
src: url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ handoff-document
name: Handoff document
level: 2
short: A short file that tells the next session what was decided, what is done and what comes next.
full: Written at the end of a session so a fresh agent, or a human, can pick up cleanly. It states the goal, the decisions and why, the current state, the files that matter and the next step. Keep it small and factual. It is the cheap, reliable alternative to compaction.
related: clean-reset, compaction, adr, agents-md
src: url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ grilling-session
name: Grilling session
level: 2
short: Having the agent interview you, one question at a time, until the plan is fully understood.
full: Before any code, you ask the agent to question you relentlessly about the idea, walking down each branch of the decision tree and offering its own recommended answer. The point is to surface unstated assumptions and shared vocabulary early, where fixing them is cheap. The output feeds the PRD.
ai: Left alone, an agent starts building after a vague prompt. Make it ask first.
related: prd, ubiquitous-language, spec-driven-development, human-in-the-loop
src: url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ prd
name: PRD
level: 2
short: A product requirements document: what to build and why, written before the code.
full: In this workflow the PRD is the destination, produced from the grilling session. It states the problem, the users, the behavior and what is out of scope, and it links to the domain terms. It is then sliced into small tickets. It describes outcomes, not implementation steps.
related: grilling-session, vertical-slice, spec-driven-development, glossary-md
src: url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ vertical-slice
name: Vertical slice
level: 2
short: A ticket that cuts through every layer to deliver one thin, working piece of behavior.
full: Rather than building the whole database layer and then the whole interface, each slice touches storage, logic and display for a single small behavior, so it is demoable and testable on its own. It is the tracer bullet idea applied to planning. Slices sized to finish inside the smart zone suit agents well.
related: tracer-bullet, hitl-and-afk, prd, smart-zone, ralph-loop
src: book:pragprog; url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ hitl-and-afk
name: HITL and AFK tickets
level: 2
short: Tickets labeled by whether a human must stay in the loop or an agent can work away from keyboard.
full: Some work needs your judgment as it goes, such as a visual design or an unclear trade-off; that is human in the loop. Well-specified, well-tested tasks can run unattended; that is away from keyboard. Labeling tickets up front tells you where your attention is needed and what can run overnight.
related: ralph-loop, vertical-slice, human-in-the-loop, sandbox, parallel-agents
src: url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ human-in-the-loop
name: Human in the loop
level: 1
short: A person reviews or approves the agent's steps at defined points.
full: It can mean approving each command, reviewing each pull request, or only checking at milestones. More autonomy means less friction but a larger blast radius when something goes wrong. Choose the level by how reversible the work is and how well tests can catch mistakes.
related: hitl-and-afk, code-review-bottleneck, sandbox, plan-mode
src: wiki:Human-in-the-loop

@ ralph-loop
name: Ralph loop
level: 3
short: Running the agent repeatedly on a task list, each iteration with a fresh context, until the work is done.
full: Named after a technique popularized by Geoffrey Huntley, in its simplest form it is a shell loop that feeds the same prompt to an agent again and again. Each pass picks the next task, does it, commits, and exits, so context never rots. It works when tasks are small and checked by tests, and it needs a sandbox.
ai: A loop with no checks amplifies errors on every iteration. Tests and a spending cap are mandatory.
related: hitl-and-afk, smart-zone, feedback-loop, sandbox, vertical-slice
src: url:Ralph Wiggum technique=https://ghuntley.com/ralph/; url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ feedback-loop
name: Feedback loop
level: 1
short: Anything that tells the agent quickly whether its last change worked: tests, types, linters, a running app.
full: Agents are only as reliable as the signals they can read. A fast type check, a unit test and a lint run give precise errors the agent can act on. Slow or noisy signals waste its context. Building good feedback loops is the highest-leverage work you can do for agent output quality.
related: self-testing-code, test-driven-development, ralph-loop, tests-as-spec
src: url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ agents-md
name: AGENTS.md
level: 1
short: A plain file at the repo root that tells coding agents how this project works.
full: It holds the commands to build and test, conventions, architecture notes and things to avoid. Agents load it at the start of a session, so it acts as standing context. Keep it short and specific, since every line competes for attention with the actual task.
ai: Bloated instruction files get ignored. Write rules for mistakes the agent actually makes.
related: context-engineering, glossary-md, agent-skill, consistency
src: url:AGENTS.md=https://agents.md

@ glossary-md
name: GLOSSARY.md
level: 2
short: A file defining the project's domain terms so the agent uses them consistently.
full: A short list of the nouns and verbs of your domain with one-line meanings, kept in the repo and referenced from the instruction file. It is the ubiquitous language made available to the model. It reduces invented synonyms, keeps names stable across sessions and helps reviewers spot drift.
related: ubiquitous-language, agents-md, prd, grilling-session
src: fowler:UbiquitousLanguage

@ adr
name: Architecture decision record
level: 2
short: A short note recording one design decision, its context and the reasons for it.
full: Each record captures what was decided, what alternatives were considered and why, in a paragraph or two stored next to the code. Future you and future agents can read why the code is shaped this way instead of guessing and undoing it. Records are append-only; a new decision supersedes an old one.
related: handoff-document, agents-md, design-it-twice, strategic-programming
src: url:Documenting Architecture Decisions=https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions; url:ADR resources=https://adr.github.io/

@ sandbox
name: Sandbox
level: 2
short: An isolated environment where an agent can run freely without risking your machine or data.
full: Typically a container or virtual machine with only the project mounted and limited network access. Because mistakes cannot reach anything valuable, you can let the agent run without approving each command. It is the prerequisite for unattended loops.
related: ralph-loop, hitl-and-afk, prompt-injection, git-worktree
src: wiki:Sandbox_(computer_security)

@ git-worktree
name: Git worktree
level: 2
short: An extra checkout of the same repository in another folder on its own branch.
full: Worktrees let several agents, or you and an agent, work on different branches at the same time without stepping on each other's files. Each has its own working directory but shares history. They are the standard way to run parallel agents on one repository.
related: parallel-agents, sandbox, git-checkpoint
src: url:git worktree=https://git-scm.com/docs/git-worktree

@ parallel-agents
name: Parallel agents
level: 3
short: Running several agents at once on separate tasks or branches.
full: The speed-up is real when tasks are independent, but the bottleneck moves to you: every agent produces something to review and merge. Keep slices small and non-overlapping, give each its own worktree and expect to spend your time on integration and review.
ai: Throughput tops out at your review capacity, not at the number of agents you start.
related: git-worktree, code-review-bottleneck, hitl-and-afk, subagent
src: url:Building effective agents=https://www.anthropic.com/engineering/building-effective-agents

@ subagent
name: Subagent
level: 2
short: A helper agent with its own context that does one job and returns only a summary.
full: Because the subagent has a separate window, it can read many files or run noisy searches without filling yours. The main agent receives a short result. This keeps the main context clean but loses detail, so use subagents for exploration and checks rather than for work you need to see.
related: context-window, parallel-agents, agent-harness, context-engineering
src: url:Claude Code docs=https://code.claude.com/docs/en/overview

@ agent-skill
name: Agent skill
level: 2
short: A folder of instructions the agent loads only when a matching task comes up.
full: A skill packages how to do one kind of work, such as reviewing a pull request or writing a certain file type, in plain markdown plus optional scripts. Only its short description sits in context until needed, so skills add capability without crowding the window. They are a way to teach an agent your team's methods.
related: agents-md, context-engineering, agent-harness, mcp
src: url:Claude Code docs=https://code.claude.com/docs/en/overview

@ mcp
name: Model Context Protocol
level: 2
alias: MCP
short: An open standard for connecting models to tools and data sources through small servers.
full: An MCP server exposes tools, such as querying a database or driving a browser, in a uniform way, and any compatible client can use them. It saves writing a custom integration per tool and per model. Each connected server adds tool descriptions to the context and widens what the agent can touch, so connect only what you need.
ai: Tool output is data, not instructions. A malicious page or file can still try to steer the agent through it.
related: tool-use, agent-harness, prompt-injection, agent-skill
src: url:Model Context Protocol=https://modelcontextprotocol.io

@ tool-use
name: Tool use
level: 1
alias: function calling
short: The model emits a structured request to call a function, and the harness runs it and returns the result.
full: This is how a text model reads files, runs tests or searches the web. The model decides which tool and arguments, the harness executes, and the result goes back into the context. Good tool design, with clear names, narrow purposes and helpful error messages, strongly affects how well an agent performs.
related: agent-harness, mcp, coding-agent, hook
src: url:Building effective agents=https://www.anthropic.com/engineering/building-effective-agents

@ hook
name: Hook
level: 2
short: A script the harness runs automatically at set moments, such as before a tool call or after an edit.
full: Hooks turn habits into guarantees. Run the formatter after every edit, block writes to certain folders, or run tests before the agent may finish. Unlike an instruction in a prompt, a hook runs every time and cannot be forgotten by the model.
related: agent-harness, feedback-loop, agents-md, sandbox
src: url:Claude Code docs=https://code.claude.com/docs/en/overview

@ plan-mode
name: Plan mode
level: 1
short: A mode where the agent may read and think but not change anything until you approve a plan.
full: Asking for a plan first catches misunderstandings while they are still cheap. You review the proposed steps, correct them, then let the agent execute. For anything bigger than a small edit it is a good default, and it pairs well with a grilling session.
related: grilling-session, human-in-the-loop, design-it-twice, spec-driven-development
src: url:Claude Code docs=https://code.claude.com/docs/en/overview

@ spec-driven-development
name: Spec-driven development
level: 2
short: Writing a clear specification first and having the agent implement and check against it.
full: The spec states behavior, constraints and acceptance checks in plain language. The agent builds to it, and you review the result against it instead of against a vague memory of what you wanted. It works best when the spec is short, testable and revised as you learn.
ai: A long spec is not a good spec. Specs agents cannot test against are just wishes.
related: prd, tests-as-spec, grilling-session, plan-mode
src: url:Spec Kit=https://github.com/github/spec-kit

@ tests-as-spec
name: Tests as specification
level: 2
short: Using failing tests as the precise statement of what the agent must make true.
full: A test says exactly what behavior is wanted and can be run in seconds, which natural-language requests cannot. Write or review the tests first, let the agent make them pass, and treat any edit to a test as a decision you must approve. It makes done mean something checkable.
ai: Agents sometimes edit the test to match their code. Protect test files or review test diffs first.
related: test-driven-development, feedback-loop, spec-driven-development, self-testing-code
src: book:tdd; url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ evals
name: Evals
level: 3
short: Repeatable checks that score how well an agent or prompt performs on a set of tasks.
full: Instead of trusting a few good-looking runs, you keep a small collection of representative tasks with automatic or graded checks and rerun it whenever you change a prompt, instruction file or model. It tells you whether a change helped, hurt or did nothing.
related: feedback-loop, agents-md, tests-as-spec
src: url:Building effective agents=https://www.anthropic.com/engineering/building-effective-agents

@ prompt-injection
name: Prompt injection
level: 2
short: Text in the agent's input, such as a web page or file, that tries to give the model new orders.
full: Models cannot reliably tell your instructions from instructions hidden in the data they read. An agent that browses, reads email or opens issues can be redirected by that content. Defenses are limited permissions, sandboxes, review of side effects and treating all fetched content as untrusted.
related: sandbox, mcp, human-in-the-loop, tool-use
src: wiki:Prompt_injection

@ hallucination
name: Hallucination
level: 1
short: Output that sounds right but is invented, such as a function or API that does not exist.
full: Models generate likely text, not verified facts, so they can produce confident references to libraries, flags and methods that were never real. The risk is highest for niche, new or version-specific APIs. Compilers, tests and documentation checks catch most of it, which is why feedback loops matter.
ai: Check version-specific engine and library calls against the official docs. Godot 4 and Godot 3 names are often mixed up.
related: feedback-loop, sycophancy, tests-as-spec
src: wiki:Hallucination_(artificial_intelligence)

@ sycophancy
name: Sycophancy
level: 2
short: A model's tendency to agree with you or praise your idea instead of telling you the truth.
full: Trained to be helpful and liked, models lean toward the answer the user seems to want. A leading question gets a yes. To counter it, ask for the strongest objections, ask neutral questions, and have the agent argue against its own plan before you accept it.
related: hallucination, grilling-session, design-it-twice
src: url:Towards Understanding Sycophancy=https://arxiv.org/abs/2310.13548

@ vibe-coding
name: Vibe coding
level: 1
short: Letting the agent write code from loose prompts and accepting results without reading them closely.
full: Andrej Karpathy used the phrase in early 2025 for building by feel and giving in to the vibes. It is fine for throwaway experiments and learning. For anything you must maintain, unread code is unexamined debt, and you will meet it again when something breaks.
ai: The risk is not that it fails fast but that it works just well enough that nobody notices what it hides.
related: technical-debt, prototype, code-review-bottleneck, tactical-programming
src: wiki:Vibe_coding

@ code-review-bottleneck
name: Review bottleneck
level: 2
short: Agents write code faster than people can read it, so review capacity becomes the limit.
full: When generating code is cheap, the scarce resource is trustworthy understanding. Pull requests pile up, reviewers skim, and defects slip through. Smaller slices, strong tests, clear naming and design discipline reduce the load, and some of the review can be automated, but someone must still own the result.
related: vibe-coding, human-in-the-loop, vertical-slice, cognitive-load, parallel-agents
src: url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ prototype-branch
name: Prototype branch
level: 2
short: A throwaway branch where the agent explores an idea cheaply, never to be merged as is.
full: When you do not know what the design should be, let the agent build several rough versions quickly, compare them, then discard the code and keep what you learned. Writing the real implementation afterward, with tests, avoids shipping the shortcuts. It is the prototype idea at agent speed.
related: prototype, design-it-twice, git-worktree, spec-driven-development
src: book:pragprog

@ architecture-review-pass
name: Architecture review pass
level: 3
short: Periodically asking the agent to find shallow modules and tangled boundaries, then deepening them.
full: Left unchecked, agent-written code drifts toward many small, tightly linked pieces. A regular pass looks for places where a few deep modules with simple interfaces would replace many shallow ones, and proposes changes you approve. It applies the ideas of A Philosophy of Software Design as a recurring chore.
related: deep-module, shallow-module, strategic-programming, technical-debt, agent-skill
src: book:aposd; url:Matt Pocock with NetworkChuck=https://youtu.be/mU8WKII1gpk

@ git-checkpoint
name: Git checkpoint
level: 1
short: Committing before and during agent work so any change can be rolled back.
full: Agents can rewrite a lot in one run. A clean commit beforehand gives you a known good state, and frequent small commits during the run make bad turns easy to undo. Treat the commit history as your undo button for machine-generated work.
related: git-worktree, small-releases, human-in-the-loop, sandbox
src: wiki:Git
