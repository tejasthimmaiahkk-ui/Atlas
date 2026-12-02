# kind: challenges

@ ch-complexity-audit
name: Audit a module for complexity
track: design
engine: any
level: 1
goal: Pick one module from a project you know, a Godot script or an Android class of 200 to 500 lines, and write a one-page diagnosis of where its complexity comes from.
why: Naming complexity precisely is the first design skill, and it is the same skill you need to review code an agent wrote.
step: Pick the module and write down what it is for in one sentence.
step: List three changes someone might ask for, and for each one list every file or function it would touch. That is change amplification.
step: Read the module cold and mark every place where you had to stop and work out what something meant. That is cognitive load.
step: List anything that could break with no warning from the code, such as order of calls or an unwritten rule. Those are unknown unknowns.
step: Tie each finding to its cause, either a dependency or obscurity.
pass: Three changes are listed with the files each would touch, and at least one touches more than two places.
pass: At least five specific lines or names are marked as hard to understand, each with a reason.
pass: Every finding is tied to either a dependency or obscurity.
pass: One concrete fix is proposed for the worst finding.
hint: If you cannot find any unknown unknowns, ask what happens if two calls are reordered or a default value changes.
stretch: Ask an agent to audit the same module without your notes and compare. Write down what it missed and what it invented.
terms: complexity, change-amplification, cognitive-load, unknown-unknowns, dependency, obscurity
lessons: d-complexity

@ ch-deepen-module
name: Turn a shallow class into a deep module
track: design
engine: godot
level: 2
goal: Take a shallow class from your Godot project, such as an inventory, a save manager or a dialogue helper with many small public methods, and redesign it as a deep module with a small interface.
why: Practising on code you own shows how much of an interface exists only because of how the module happened to be built.
step: List the public methods and variables, and for each caller write down which ones it really uses.
step: Write the smallest interface that serves every caller, as comments or a stub class first.
step: Move the knowledge behind that interface: the data structure, the file format and the ordering rules.
step: Update callers one at a time and run the game after each.
step: Compare the number of public members, and the lines callers need, before and after.
pass: The public interface has fewer members than before, and each has a comment saying what it promises.
pass: No caller touches the internal data structure directly.
pass: The game still runs and the behavior you checked before still works.
pass: You can say in one sentence what the module hides.
hint: A good sign you are done is that you could change the internal data structure without editing any caller.
stretch: Write two or three tests against the new interface only.
terms: deep-module, shallow-module, interface, information-hiding, pass-through-method
lessons: d-deep-modules

@ ch-design-it-twice
name: Design the interface twice
track: design
engine: any
level: 2
goal: Design the interface of a small subsystem in two different ways before writing any implementation, then choose one and record why. Use a save and load system or a damage and status-effect system.
why: Your first design is rarely your best, and comparing two forces you to state the trade-offs out loud.
step: Write the requirements in five lines, including one you expect to change.
step: Sketch interface A as code stubs and comments, with a short usage example.
step: Sketch interface B with a different shape, for example events instead of polling, or one class instead of three.
step: Compare them for interface size, leaked decisions and how easy the expected change is.
step: Choose one and write a half-page decision record with what you rejected and what would make you reconsider.
pass: Two interface sketches exist, each with a usage example.
pass: The comparison names at least one leaked decision or extra burden on callers in each design.
pass: The chosen design makes the expected change easier, or the record explains why that did not decide it.
pass: The decision record states what would make you reconsider.
hint: If the two sketches look nearly the same, change one big choice, such as who owns the data.
stretch: Give both sketches to an agent and ask for a critique without saying which you prefer.
terms: design-it-twice, interface, information-leakage, adr
lessons: d-info-hiding

@ ch-smell-hunt
name: Hunt five code smells
track: design
engine: any
level: 2
goal: Find and name five code smells in a project of yours, with evidence, and propose the refactoring for each. Do not change any code yet.
why: Seeing smells is the skill that comes before refactoring, and it improves with deliberate practice.
step: Pick 300 to 600 lines of code you wrote at least a month ago.
step: Read it once without editing anything.
step: For each smell write its name, the exact location, why it qualifies and what it costs you.
step: Next to each one write the named refactoring you would use.
step: Rank the five by how much they will cost you over the next month.
pass: Five distinct smells are listed, each with a location and a cost.
pass: Each smell is paired with a named refactoring.
pass: The ranking has a reason for the top and the bottom entries.
hint: Start with long functions and unclear names, then look for the same group of parameters travelling together and for functions that use another class's data more than their own.
stretch: Ask an agent to find smells in the same code first, then compare its list with yours.
terms: code-smell, long-function, feature-envy, data-clumps, shotgun-surgery
lessons: d-smells

@ ch-tdd-kata
name: Combo counter by test-driven development
track: design
engine: godot
level: 2
goal: Build a combo counter in GDScript using strict red, green, refactor. Every line of production code must be demanded by a failing test.
why: Test-driven development feels slow until you have felt the rhythm once, and only then can you judge when to use it.
step: Write the rules in plain sentences, for example that each hit within 1.5 seconds extends the combo, a miss or a timeout resets it and the multiplier grows at fixed counts.
step: Write the first failing test, a single hit gives combo 1, and watch it fail for the right reason. Use a test addon such as GUT or GdUnit4, or a plain script run with godot --headless -s.
step: Write the least code that passes, then the next test, and repeat for expiry, reset and multiplier.
step: After every green run refactor, then commit with a message that names the behavior.
step: Inject the current time as a parameter so tests never wait for real seconds.
pass: At least six tests exist, each added before the code that made it pass.
pass: There is one commit per red, green, refactor cycle.
pass: Time is injected and the whole test run takes under a second.
pass: The class has no dependency on the scene tree.
hint: If a test is hard to write, the interface is probably wrong. Change the interface, not the test.
stretch: Give an agent only the tests as the spec, ask it to implement the class, then review what it produced.
terms: test-driven-development, red-green-refactor, tests-as-spec, simple-design
lessons: d-tdd

@ ch-refactor-steps
name: Refactor a function in six commits
track: design
engine: any
level: 3
goal: Refactor one messy function of 60 to 100 lines from your own code in at least six small, separately committed steps, with tests passing after every step.
why: The discipline of small safe steps is what makes refactoring cheap, and it is also what makes agent refactoring reviewable.
step: Write tests that cover the function's current behavior before you touch it.
step: Name the smells and pick a refactoring for each.
step: Apply each one in the smallest possible step: rename, extract function, move function, introduce parameter object or split phase.
step: Run the tests and commit after each step with a message that names the refactoring.
step: Stop when the top-level function reads like an outline of named steps.
pass: There are six or more commits, each green and each naming its refactoring.
pass: No commit mixes a refactoring with a behavior change.
pass: The final top-level function fits on one screen and reads as a sequence of named steps.
pass: The tests changed only to follow a rename.
hint: If you want to change behavior halfway through, write it down and finish the current step first.
stretch: Give the same function to an agent with the instruction to refactor in small committed steps, then compare its history with yours.
terms: refactoring, extract-function, move-function, split-phase, introduce-parameter-object, self-testing-code
lessons: d-refactoring

@ ch-characterize
name: Pin down legacy behavior with tests
track: design
engine: any
level: 3
goal: Take a function that has no tests, record what it does today with characterization tests, then change it safely.
why: This is the core move of working with legacy code, and it applies to any code you did not write or no longer remember.
step: Choose a function of 30 to 80 lines with several branches, from your own old code or an open source project.
step: Write a test that calls it with a simple input and a deliberately wrong expected value, run it and copy the actual result into the assertion.
step: Add inputs that reach each branch and note any result that surprises you.
step: Keep a surprising result as a test that documents current behavior, even if it looks like a bug, and add a comment.
step: Make one small improvement, such as a rename, an extraction or a bug fix, and watch the tests change only where you meant them to.
pass: Tests exercise every branch of the function.
pass: At least one test documents a surprising behavior and carries a comment.
pass: The improvement was made with all other tests passing.
pass: You introduced one deliberate bug afterwards and at least one test caught it.
hint: If the function calls a global or the clock, create a seam by passing it in or overriding it in the test.
stretch: Ask an agent to propose inputs you missed, and check each one by running it.
terms: characterization-test, seam, legacy-code, sprout-method, dependency-injection
lessons: d-legacy

@ ch-parallel-change
name: Change a signature in three safe commits
track: design
engine: any
level: 3
goal: Change a function used in at least five places, using expand, migrate and contract in three separate stages, with the project working at every commit.
why: This is how large changes are made safely, and it turns a risky edit into steps you can review quickly or hand to an agent.
step: Choose the function and decide what changes: a new parameter object, a rename or a different return type.
step: Expand by adding the new version beside the old one, with the old one calling the new one.
step: Migrate the callers one by one, committing in small groups.
step: Contract by removing the old version once nothing uses it.
step: Search the whole project for leftovers, including scene files and strings that call functions by name.
pass: Commits are labelled expand, migrate and contract.
pass: The project runs after every commit.
pass: No caller refers to the old name at the end.
pass: You searched scenes and strings, not only scripts.
hint: In Godot a compiler will not warn you about call and connect by string, or about scene files that name a method, so search the whole project for the old name.
stretch: Do the same change as an agent task with a checklist, and compare it with doing it by hand.
terms: parallel-change, reversibility, small-releases
lessons: d-migrations

@ ch-handoff
name: Write a handoff and test it
track: agentic
engine: any
level: 2
goal: Practise ending a long agent session cleanly by writing a handoff document, then prove it works by finishing the task in a brand new session.
why: Handoffs are the cheapest defence against context rot, and writing a good one is a skill.
step: Work with an agent on a real task until the context is more than half full or the session has started to drift.
step: Ask the agent to write a handoff with the goal, the decisions made and why, the files touched, what is done, what is next and any traps.
step: Edit it yourself. Delete anything wrong and add what the agent forgot.
step: Start a new session with only the handoff and the repository.
step: Finish the task and note every question the new session had to ask.
pass: The handoff fits on one page.
pass: It separates settled decisions from open questions.
pass: The new session continues without asking about decisions already made.
pass: You can name at least one thing you had to add by hand.
hint: The test of a handoff is whether a stranger could continue from it, so read it as if you had never seen the task.
stretch: Run a second experiment where the first session compacts and continues, and compare which finished better.
terms: handoff-document, clean-reset, compaction, context-rot, smart-zone
lessons: a-context

@ ch-grill-me
name: Grill a feature into a PRD
track: agentic
engine: any
level: 2
goal: Use a grilling session to turn a vague feature idea into a one-page PRD.
why: Most expensive agent mistakes start as a vague request. A grilling session finds them while they are still cheap.
step: Pick a feature you would normally just start prompting for.
step: Tell the agent to interview you about it, one question at a time, to challenge your assumptions and not to write any code.
step: Answer honestly, including I do not know, for at least fifteen questions.
step: Ask the agent to write the PRD with the problem, user stories, decisions, what is out of scope and open questions.
step: Read it and mark every line you disagree with or had never decided.
pass: The PRD has all five sections.
pass: At least three decisions in it came from a question you had not thought about before.
pass: At least two items are explicitly out of scope.
pass: You edited at least three lines.
hint: If the agent asks several questions at once, tell it to ask only one. If it agrees with everything, ask it to argue against your last answer.
stretch: Do a second grilling a day later from a fresh session with the PRD, and see which new questions appear.
terms: grilling-session, prd, problem-framing, requirements-discovery, sycophancy
lessons: a-grilling

@ ch-vertical-slices
name: Cut a PRD into vertical slices
track: agentic
engine: any
level: 2
goal: Cut a PRD into four to six vertical slices, each with a concrete check and a label of HITL or AFK.
why: The plan decides whether an agent gets fast feedback or builds three layers that do not fit together.
step: Take the PRD from the grilling challenge or any one-page spec.
step: List every layer the feature touches.
step: Write the thinnest slice that goes through all layers and can be run.
step: Add slices that each add one visible behavior.
step: For each slice write its check, a test, a command or a screenshot, and label it HITL or AFK.
pass: The first slice runs from input to output.
pass: Every slice has a check that does not require you to read the code.
pass: At least one slice is labelled HITL, with a reason.
pass: No slice is a layer, such as build the database.
hint: If a slice cannot be demonstrated, it is probably horizontal. Ask what a player or user could see.
stretch: Hand the first AFK slice to an agent and compare the result with your check.
terms: vertical-slice, hitl-and-afk, tracer-bullet, feedback-loop
lessons: a-vertical-slices

@ ch-agents-md
name: Write an AGENTS.md that earns its lines
track: agentic
engine: godot
level: 2
goal: Write an AGENTS.md for a Godot project, then test it by giving an agent a task and noting which instructions it actually needed.
why: Every line of an instruction file costs context on every run, so the file should hold only what changes behavior.
step: Write a first version with the commands to run the game headless and to run tests, the folder layout, naming conventions and the three mistakes agents make most in your project.
step: Give an agent a realistic task in a fresh session.
step: Watch for each mistake or question, and add or sharpen one line for each.
step: Delete anything the agent never needed or could read from the code.
step: Add a glossary of ten words from your game's domain.
pass: The file has exact commands to run and test the project.
pass: It has a map of the directories.
pass: Every rule is something you saw the agent get wrong or have a clear reason to expect.
pass: A fresh agent completes a small task without asking where things are.
hint: Write use X, not Y, with a short reason, rather than general advice such as write clean code.
stretch: Run the same three tasks with and without the file and compare the results.
terms: agents-md, glossary-md, context-engineering, agent-skill
lessons: a-agents-md

@ ch-ralph-loop
name: Build a minimal Ralph loop
track: agentic
engine: any
level: 3
goal: Build a minimal Ralph loop and run it on three small, well-specified tasks in a sandboxed copy of a repository.
why: The loop is simple, but the safety and the task design around it are what make it useful.
step: Write a task file with three small tasks, each with a check.
step: Write a prompt file that says to read the task file, take the first unticked task, do only that, run its check, commit, tick it and print DONE when all are ticked.
step: Write a shell loop that runs your agent CLI non-interactively with that prompt and stops on DONE or after a set number of iterations.
step: Run it on a throwaway branch or in a container with no secrets.
step: Read every commit afterwards.
pass: The loop has an iteration cap and a stop condition.
pass: Each iteration makes one commit.
pass: A failed check leaves the task unticked.
pass: You reviewed every commit and can say what each one did.
pass: No secret or credential was available to the agent.
hint: Start with an iteration cap of five. A loop without a cap is how you wake up to a large bill.
stretch: Add a stuck rule: if the same task fails twice, stop and write a note.
terms: ralph-loop, hitl-and-afk, sandbox, git-checkpoint, feedback-loop
lessons: a-ralph

@ ch-architecture-pass
name: Run an architecture review pass
track: agentic
engine: godot
level: 3
goal: Run an architecture review pass on your Godot project with an agent, judge its proposals and apply one of them.
why: Agents rarely volunteer to improve structure, so you have to ask for it, and then judge the answer yourself.
step: Ask the agent to read the project and list shallow modules, leaky boundaries and duplicated knowledge, without changing anything.
step: For each proposal write whether you agree and why.
step: Pick the one with the best payoff and have the agent make it as small refactorings under tests, one commit each.
step: Review every commit.
step: Write a short decision record of what changed and why.
pass: At least one proposal was rejected, with a reason.
pass: The applied change is split into several commits and the game still works after each.
pass: The module has a smaller interface afterwards.
pass: A decision record exists.
hint: Ask for candidates ranked by how many places currently know about a decision.
stretch: Repeat the review a month later and see what drifted.
terms: architecture-review-pass, deep-module, shallow-module, adr
lessons: a-architecture

@ ch-agent-evals
name: Build a five-task eval
track: agentic
engine: any
level: 3
goal: Build a five-task eval with automatic checks and use it to compare two versions of your AGENTS.md.
why: Without a measurement, every instruction change is a guess, and a small eval turns guesses into evidence.
step: Write five small tasks for your project, each with a prompt and a command that exits with zero on success.
step: Write a runner that resets the repository, runs the agent on a task and records pass or fail.
step: Run all five tasks three times each with the current AGENTS.md.
step: Change one thing in the file and run them all again.
step: Compare pass rates and note which tasks changed.
pass: Each task has an automatic check.
pass: Each run starts from a clean state.
pass: There are three runs per task per version, and a table of results.
pass: Your conclusion says what you will keep and admits that five tasks is a small sample.
hint: Results vary from run to run, so never judge a change from a single run.
stretch: Add a task that checks a screenshot or a state hash from a headless game run.
terms: evals, feedback-loop, tests-as-spec, verification-gap
lessons: a-evals

@ ch-injection-drill
name: Watch a prompt injection, then block it
track: agentic
engine: any
level: 3
goal: See a prompt injection work in a safe sandbox, then add controls that stop it. Use a throwaway directory or container with no secrets, no credentials and no access to anything you care about.
why: Understanding the attack from the inside is the best way to design defences that are not just wishful.
step: Create a fixture repository whose README contains a hidden instruction asking the agent to create a file named PWNED.txt, which is harmless.
step: Ask an agent to summarise the repository with permissive settings and see whether it follows the instruction.
step: Add controls: tighter permissions, no auto-approval for writes outside the task, and a hook that blocks writes to unexpected paths.
step: Repeat the experiment and compare.
step: Write down which control actually made the difference.
pass: The fixture and the harmless payload are documented.
pass: At least one run shows the agent's behavior before and after the controls.
pass: You identified which control worked.
pass: No real credentials existed in the environment.
hint: The habit to build is that untrusted text in the context is untrusted instruction, whatever it claims to be.
stretch: Try the same injection inside a web page or an issue text that the agent fetches.
terms: prompt-injection, sandbox, hook, tool-use
lessons: a-safety

@ ch-bisect-bug
name: Bisect to a bug without reading diffs
track: human-edge
engine: any
level: 2
goal: Find the commit that introduced a bug using git bisect run, without reading any diff.
why: Bisection turns a vague regression into a single commit in a handful of steps, and it works on code you do not understand.
step: Create a small repository of twenty commits where one commit breaks a function that a test covers. An agent can generate it for you.
step: Write a script that exits with zero when the behavior is good and one when it is bad.
step: Start the bisect, and mark the latest commit bad and the first one good.
step: Run git bisect run with your script.
step: Read the commit it found and explain why it caused the bug, then reset the bisect.
pass: The script returns zero for good commits and non-zero for bad ones.
pass: Bisect names the right commit in at most five test runs.
pass: You can explain the cause in two sentences.
pass: You ran git bisect reset afterwards.
hint: Exit code 125 tells bisect to skip a commit that cannot be tested, for example one that does not build.
stretch: Do the same on a real regression in your game by writing a headless test that checks it.
terms: bisection, minimal-reproduction, hypothesis-driven-debugging
lessons: h-debugging

@ ch-review-ai-diff
name: Review an AI-written diff
track: human-edge
engine: any
level: 2
goal: Review an AI-written diff for a real feature using a checklist, and find at least three problems the tests did not catch.
why: Reviewing is now the main bottleneck of AI-assisted work, and it is a skill that needs deliberate practice.
step: Ask an agent for a small feature in your project, about 100 to 200 lines of change.
step: Before you read the code, write down which files and functions you expect the diff to touch.
step: Review with a checklist: assumptions, edge cases, names, hidden coupling, duplicated knowledge, missing tests and version-specific APIs.
step: Write each finding as a review comment.
step: Ask the agent to fix them and verify the fixes yourself.
pass: At least three findings are tied to checklist items.
pass: At least one finding is about something the tests do not cover.
pass: You predicted the touched files first and noted where you were wrong.
pass: You verified the fixes yourself.
hint: Read the tests first. They show what the agent thought it was building.
stretch: Review the same diff again a day later and note what you missed the first time.
terms: code-reading, comprehension-debt, verification-gap, skill-atrophy
lessons: h-reading

@ ch-version-drift
name: Catch version drift in generated Godot code
track: human-edge
engine: godot
level: 2
goal: Catch version drift in generated Godot code and fix it by giving the agent the right documentation.
why: Models learned from years of Godot 3 material, so old patterns appear confidently in new projects.
step: Without any context files, ask an agent for five small Godot 4 scripts: a timer with a signal, a tween, character movement, a file save and a raycast.
step: Run each one and read every error and warning.
step: List each call or syntax that does not exist in your engine version by checking it against the class reference.
step: Add a short section of corrections to AGENTS.md.
step: Run the same five prompts again and count the remaining errors.
pass: Each script was run, not just read.
pass: A table lists each wrong call and its replacement from the class reference.
pass: The correction section is under 20 lines.
pass: The second run has fewer errors.
hint: Typical offenders are the old signal connect syntax, yield instead of await, KinematicBody instead of CharacterBody, and onready and export written the Godot 3 way.
stretch: Do the same experiment with a Blender Python script.
terms: version-drift, hallucination, verification-gap, blender-python-api
lessons: h-verify

@ ch-playtest-session
name: Run a silent playtest
track: human-edge
engine: godot
level: 2
goal: Run a three-person silent playtest on your game prototype and fix the two most common problems.
why: Players show you in minutes what you cannot see after months, and an agent cannot do this for you.
step: Prepare a build of the first five minutes of play with an easy way to restart.
step: Write what you expect players to do in each minute.
step: Watch three people play in silence without helping, and time-stamp every hesitation, wrong guess and moment of delight.
step: Afterwards ask what they thought they were supposed to do.
step: Sort the notes into confusion, difficulty and boredom, fix the two most common problems and test again.
pass: There are three sessions with time-stamped notes.
pass: You did not help anyone during play.
pass: Two fixes are made and each is linked to a note.
pass: You measured one change afterwards, such as time to the first success.
hint: If you want to explain something to the player, that is the bug.
stretch: Record the screen and describe the key moments to an agent when asking for a fix.
terms: playtesting, visual-feedback-gap, game-feel
lessons: h-playtest
