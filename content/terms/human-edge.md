# kind: terms
# track: human-edge

@ problem-framing
name: Problem framing
level: 1
short: Deciding which problem is worth solving, and stating it clearly, before any solution exists.
full: Agents are excellent at solving the problem you hand them and poor at questioning whether it is the right one. Framing decides what gets built: who it is for, what success looks like, what to leave out. A well-framed problem makes the solution almost obvious, while a badly framed one produces polished work that nobody needs.
ai: A model will accept a flawed premise and build on it. Challenge the premise yourself before you ask for code.
related: requirements-discovery, trade-off-thinking, accountability, grilling-session
src: book:pragprog

@ requirements-discovery
name: Requirements discovery
level: 2
short: Finding out what people actually need, which is rarely what they first ask for.
full: Requirements are dug out through conversation, observation and early prototypes, not copied from a request. People describe solutions, not needs, and forget the constraints that matter. The Pragmatic Programmer calls this digging for requirements. A short prototype in front of a real user often teaches more than a long document.
related: problem-framing, prototype, tracer-bullet, playtesting
src: book:pragprog

@ taste
name: Taste
level: 1
short: The trained sense of what is good, simple or fitting in a given context.
full: Taste is how you choose among options that all work. It shows in naming, in how much to abstract, in whether an animation feels right. It comes from seeing many examples and caring about the difference. Models can imitate the average of what they have seen, but they do not carry your standards unless you state and enforce them.
ai: Agents give you plausible and average. The distinctive choice, in design or in visuals, is yours.
related: game-feel, obvious-code, strategic-programming, playtesting
src: book:aposd

@ trade-off-thinking
name: Trade-off thinking
level: 2
short: Weighing competing goals such as speed, cost, simplicity and flexibility, and choosing knowingly.
full: Every design choice gives up something. Caching speeds reads and adds invalidation bugs; more abstraction adds flexibility and cognitive load. Good engineers name what each option costs and pick based on the situation. Agents tend to present balanced lists of pros and cons and stop short of a decision tied to your constraints.
related: design-it-twice, good-enough-software, reversibility, frame-budget
src: book:aposd

@ hypothesis-driven-debugging
name: Hypothesis-driven debugging
level: 2
short: Debugging by forming a specific guess, testing it, and narrowing based on the result.
full: Random edits hide bugs rather than finding them. State what you think is wrong, predict what you should see if you are right, and check it with a log, a breakpoint or a test. Each experiment either confirms or removes a cause. It is slower per step than guessing and much faster overall.
ai: Agents often change code until symptoms disappear. Ask for the hypothesis and the evidence before accepting a fix.
related: minimal-reproduction, bisection, observability, rubber-duck-debugging
src: book:pragprog

@ minimal-reproduction
name: Minimal reproduction
level: 1
short: The smallest program or scene that still shows the bug.
full: Cutting a failure down to its essentials removes unrelated causes and often reveals the cause on the way. In a game it can mean a new empty scene with one node and one script. A minimal reproduction is also what an engine maintainer or an agent needs to give you useful help.
related: hypothesis-driven-debugging, bisection, observability
src: book:pragprog

@ bisection
name: Bisection
level: 2
short: Finding a bug's origin by repeatedly halving the range of changes or inputs.
full: If it worked last month and fails now, test the midpoint commit, then the midpoint of the remaining half, and so on. Git automates it with git bisect. The same idea works on data, settings and layers of a shader. It needs a quick, reliable pass or fail check.
related: hypothesis-driven-debugging, minimal-reproduction, git-checkpoint
src: url:git bisect=https://git-scm.com/docs/git-bisect

@ rubber-duck-debugging
name: Rubber duck debugging
level: 1
short: Explaining your code line by line to an object, which makes the mistake show itself.
full: Putting a problem into words forces you to check assumptions you skipped over. The listener does not need to answer. Writing a clear question for an agent often works the same way, because you find the answer while describing what you tried.
related: hypothesis-driven-debugging, minimal-reproduction
src: wiki:Rubber_duck_debugging

@ observability
name: Observability
level: 2
short: Being able to understand what a running system is doing from its logs, metrics and traces.
full: When something misbehaves in production or in a long play session, you cannot attach a debugger to the past. Useful logs, counters and traces recorded in advance let you reconstruct what happened. In games this means debug overlays, frame timing graphs and event logs you can toggle on.
related: hypothesis-driven-debugging, profiling, frame-budget
src: wiki:Observability_(software)

@ threat-modeling
name: Threat modeling
level: 3
short: Asking what could go wrong with a system from an attacker's point of view, before building it.
full: List what you are protecting, who might attack it and how, then decide what to defend. It surfaces issues such as trusting client data in an online game or leaking keys in a repository. Agents write code that handles the usual case and often omit the hostile one.
ai: Generated code rarely considers malicious input unless told to. Review auth, input handling and secrets yourself.
related: prompt-injection, accountability, sandbox
src: url:OWASP Threat Modeling=https://community.owasp.org/Threat_Modeling

@ accountability
name: Accountability
level: 1
short: Owning the result: if you ship it, you answer for it, whoever or whatever wrote it.
full: A model cannot be responsible for a bug, a data leak or a bad release. You can. That means reading what you merge, understanding its behavior, and being able to explain and fix it. Accountability is the main reason review and understanding cannot be fully delegated.
related: comprehension-debt, code-review-bottleneck, verification-gap, vibe-coding
src: book:pragprog

@ domain-knowledge
name: Domain knowledge
level: 2
short: Deep understanding of the field you build for, such as physics, animation, economy design or rendering.
full: Knowing why a camera drifts, what makes a hit feel heavy, or how light behaves lets you judge output and ask better questions. A model supplies general patterns, but you notice when they do not fit your game. This knowledge is what turns generated code into the right code.
related: taste, game-feel, verification-gap, ubiquitous-language
src: book:ddd

@ design-stamina
name: Design stamina
level: 2
short: Fowler's claim that good design lets you keep adding features quickly, while poor design slows you down within weeks.
full: The Design Stamina Hypothesis plots cumulative functionality against time. Without design, early speed fades; with good design, progress stays steady past a crossover that arrives sooner than most people expect. It argues for investing in design even for short projects, and it applies to agent-driven projects too.
related: strategic-programming, technical-debt, tactical-programming
src: fowler:DesignStaminaHypothesis

@ second-order-effects
name: Second-order effects
level: 3
short: The knock-on consequences of a change that appear after the obvious result.
full: Raising enemy health makes fights longer, which changes ammo balance, which changes pacing. Adding a cache speeds reads and creates stale data. Thinking ahead through such chains is hard because the links cross modules and teams. It is a place where systemic thinking, rather than local code skill, matters most.
related: trade-off-thinking, unknown-unknowns, playtesting
src: wiki:Law_of_unintended_consequences

@ code-reading
name: Code reading
level: 1
short: The skill of understanding unfamiliar code quickly and accurately.
full: Most of a developer's time goes to reading. When agents write most of the code, reading becomes the central skill, since you must judge, not produce. Start from entry points, follow data, read tests as examples, and keep notes on what surprised you.
related: comprehension-debt, obvious-code, accountability, cognitive-load
src: book:legacy

@ comprehension-debt
name: Comprehension debt
level: 2
short: The growing gap between how much code exists and how much of it anyone understands.
full: Generating code is fast; understanding it is not. When the gap widens, changes get riskier, debugging slows and the team depends on the tool to explain its own output. Like technical debt it is invisible until it is expensive. Keeping changes small and reading what you merge keeps the gap closed.
ai: If you could not explain a module without asking the agent, you have taken on comprehension debt there.
related: technical-debt, code-reading, accountability, vibe-coding, cognitive-load
src: book:aposd

@ skill-atrophy
name: Skill atrophy
level: 2
short: The loss of abilities you stop practicing because a tool does them for you.
full: If an agent always writes the shader math or the state machine, your own grip on them fades, and so does your ability to spot when the output is wrong. Deliberate practice matters: write some things yourself, predict what the agent will produce, and revisit fundamentals regularly.
related: comprehension-debt, verification-gap, taste
src: wiki:Deskilling

@ verification-gap
name: Verification gap
level: 2
short: Not being able to tell whether generated output is right because you lack the knowledge to check it.
full: You can only review what you understand. If you cannot judge a physics integration or a shader's color math, a plausible answer will pass. Close the gap by learning the concept, asking for tests or visual checks, and cross-checking against official docs.
related: skill-atrophy, domain-knowledge, feedback-loop, hallucination
src: book:pragprog

@ playtesting
name: Playtesting
level: 1
short: Watching real people play your game to learn what works and what confuses them.
full: Only human play shows whether controls feel good, a puzzle is fair or a tutorial is clear. Watch without explaining, note where players hesitate, and fix the cause rather than the symptom. Agents can run automated tests, but they cannot feel a jump or enjoy a level.
related: game-feel, requirements-discovery, taste, second-order-effects
src: wiki:Playtest

@ version-drift
name: Version drift
level: 2
short: Models mixing up APIs from different versions of an engine or library.
full: Training data contains years of tutorials for older versions. Godot 3 names such as KinematicBody or yield appear in output for Godot 4, and Blender's Python API changes between releases. Name the exact version in your prompt, point the agent at current docs and let the compiler or editor flag the leftovers.
ai: Treat any engine API call as unverified until the editor accepts it and the docs confirm it.
related: hallucination, verification-gap, agents-md
src: godot:tutorials/migrating/upgrading_to_godot_4

@ visual-feedback-gap
name: Visual feedback gap
level: 2
short: Agents cannot judge how a game looks or moves unless you show them screenshots or footage.
full: Code can compile and pass tests while the lighting is flat or the motion feels wrong. Visual work needs a loop that includes images: automated screenshots, recorded clips and your own eyes. Godot's Movie Maker mode can render frames deterministically for this kind of review.
related: taste, game-feel, verification-gap, feedback-loop
src: godot:tutorials/animation/creating_movies
