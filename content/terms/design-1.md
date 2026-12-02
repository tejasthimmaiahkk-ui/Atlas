# kind: terms
# track: design

@ complexity
name: Complexity
level: 1
short: Anything in a system's structure that makes it hard to understand or change.
full: Ousterhout treats complexity as the central enemy of software design. It is not the same as size: a big system can be simple and a small one tangled. You feel it as symptoms, such as a small change touching many places, too much to hold in your head, and surprises that only appear after something breaks. It builds up in tiny increments, so no single decision looks guilty.
ai: Agents write code far faster than people, so complexity piles up faster too, and every local change looks reasonable on its own.
related: change-amplification, cognitive-load, unknown-unknowns, dependency, obscurity
src: book:aposd

@ change-amplification
name: Change amplification
level: 1
short: A symptom of complexity: a simple change forces edits in many different places.
full: When changing one fact about your system, such as a color or a field name, means touching a dozen files, the design is amplifying change. The cost is not only the typing. Every extra place is another chance to miss one. The usual cure is to let a single module own each piece of knowledge so the change happens once.
ai: An agent will happily patch all twelve call sites, which hides the problem. Ask it where the knowledge should live instead.
related: complexity, dry-principle, information-hiding
src: book:aposd

@ cognitive-load
name: Cognitive load
level: 1
short: How much a developer must know and keep in mind to finish a task in a module.
full: Cognitive load is about the mind, not the line count. A short function that relies on three hidden conventions can demand more of you than a long, plain one. Designs that cut cognitive load make the common task obvious and keep rarely needed detail out of sight. Fewer lines is not automatically less load.
ai: Models read huge amounts of code, but their attention still thins as context grows, so a high-load codebase hurts agents too.
related: complexity, obvious-code, abstraction, unknown-unknowns
src: book:aposd; wiki:Cognitive_load

@ unknown-unknowns
name: Unknown unknowns
level: 2
short: The worst symptom: nothing tells you what you must change or know before you break something.
full: Change amplification and cognitive load are annoying but visible. Unknown unknowns are the dangerous symptom: nothing in the code reveals which files, settings or assumptions a change touches, so you find out in production. Good design keeps the set of things you must consider both small and discoverable.
ai: Agents act confidently on the files they have read. They cannot know about a dependency nobody wrote down, so make implicit rules explicit in tests and AGENTS.md.
related: complexity, obscurity, dependency, information-leakage
src: book:aposd

@ dependency
name: Dependency
level: 1
short: Code that cannot be understood or changed in isolation because it relies on other code.
full: Dependencies are unavoidable, since modules must cooperate, but each one is a place where a change can ripple. Ousterhout names dependencies and obscurity as the two root causes of complexity. The goal is fewer dependencies, simpler ones, and ones that are obvious from the code rather than hidden.
ai: Agents import freely and add helper layers without counting the new edges they create in the dependency graph.
related: complexity, coupling, obscurity, information-hiding, orthogonality
src: book:aposd

@ obscurity
name: Obscurity
level: 1
short: Important information is not obvious, so you must dig or guess to work safely.
full: Obscurity is the second root cause of complexity: vague names, missing comments, hidden side effects and surprising behavior. It is cheap to create and expensive to remove, because every reader pays for it again. Clear names, short comments that state intent, and consistent conventions are the main defenses.
ai: Generated code often has plausible but vague names such as data, handler or manager. Reject them in review.
related: complexity, obvious-code, dependency, unknown-unknowns, consistency
src: book:aposd

@ tactical-programming
name: Tactical programming
level: 1
short: Getting the current task done as fast as possible while accepting small messes.
full: The tactical programmer optimizes for this week's feature. Each shortcut is tiny and reasonable, but they compound until every change is slower. Tactical thinking is not always wrong, for example in a throwaway prototype, but as a default it is how a codebase decays. Ousterhout calls the extreme case the tactical tornado, who ships fast and leaves others to clean up.
ai: An agent left alone is a tactical programmer by construction: it satisfies the prompt in front of it, not the codebase's future.
related: strategic-programming, technical-debt, complexity, broken-windows
src: book:aposd

@ strategic-programming
name: Strategic programming
level: 1
short: Treating good design as the main goal and investing a little extra in every change.
full: Working code is not enough. The strategic programmer spends a modest, steady slice of effort, which Ousterhout suggests is roughly ten to twenty percent of development time, improving structure while delivering features. It pays back because future changes get cheaper. The investment has to be continuous; a big rewrite later is the expensive version.
ai: You are the strategist. Ask the agent for a design-improving change inside the same ticket instead of scheduling a rewrite.
related: tactical-programming, technical-debt, deep-module, design-it-twice
src: book:aposd

@ deep-module
name: Deep module
level: 2
short: A module with a small, simple interface that hides a lot of useful functionality.
full: Picture a module as a rectangle: the interface is the top edge and the implementation is the area. The best modules give a lot of behavior behind a narrow edge, like a file API with a handful of calls that hides buffering, caching and disk layout. Callers learn little and gain much. Depth is Ousterhout's main yardstick for design quality.
ai: Agents tend to produce many small shallow helpers. Ask for fewer, deeper modules with tests at the boundary.
related: shallow-module, interface, information-hiding, abstraction, pull-complexity-downwards
src: book:aposd

@ shallow-module
name: Shallow module
level: 2
short: A module whose interface is nearly as complex as the work it does.
full: A shallow module costs the reader about as much to understand as it saves them. Typical examples are one-line wrappers, classes with a getter and setter per field, and layers that only forward calls. Splitting code into many tiny classes can feel tidy while quietly multiplying the interfaces someone has to learn.
ai: Over-eager decomposition is a common agent habit. Count the interfaces a reader must learn, not the lines per file.
related: deep-module, pass-through-method, interface, complexity
src: book:aposd

@ information-hiding
name: Information hiding
level: 2
short: Keeping a design decision inside one module so other modules do not depend on it.
full: Each module should own some knowledge, such as a file format or a retry policy, and keep it private. Then changing that decision touches one place. It is the main technique for building deep modules, and its opposite is leakage, where the same decision is spread across several modules.
related: information-leakage, deep-module, abstraction, coupling, orthogonality
src: book:aposd; wiki:Information_hiding

@ information-leakage
name: Information leakage
level: 3
short: The same design decision shows up in more than one module, binding them together.
full: If two modules both know the layout of a file or the order of two calls, a change to that decision must be made in both, and neither can be understood alone. Leakage can happen through an interface or stay hidden as a shared assumption. The fix is usually to pull the knowledge into a single module.
related: information-hiding, temporal-decomposition, change-amplification, coupling
src: book:aposd

@ temporal-decomposition
name: Temporal decomposition
level: 3
short: Splitting code by the order things happen instead of by what each part knows.
full: Structuring modules around time steps, such as one that reads a file and another that writes it, often leaks the file format into both. Splitting by knowledge usually gives deeper modules than splitting by when something runs. Execution order is a property of the flow, not necessarily of the module boundaries.
related: information-leakage, deep-module, information-hiding
src: book:aposd

@ pass-through-method
name: Pass-through method
level: 2
short: A method that does little except hand its arguments to another method with a similar signature.
full: Pass-through methods add an interface without adding behavior, and they often signal that responsibilities are split in the wrong place. If a layer exists, it should present a different abstraction from the one below it. Otherwise remove the layer, merge the classes, or move the work to where the knowledge lives.
related: shallow-module, abstraction, coupling
src: book:aposd

@ pull-complexity-downwards
name: Pull complexity downwards
level: 3
short: Let a module absorb awkward details itself rather than pushing them onto its callers.
full: A module has many users but one author, so it is cheaper for the module to handle a tricky case, such as a sensible default or a retry, than to make every caller do it. This trades a bit of implementation effort for a simpler interface. Do not overdo it: only pull down complexity that genuinely belongs to the module's job.
related: deep-module, define-errors-out-of-existence, interface
src: book:aposd

@ define-errors-out-of-existence
name: Define errors out of existence
level: 3
short: Redefine an operation so that a situation that used to be an error is simply not one.
full: Exceptions add paths that every caller must consider. Sometimes the fix is a better definition: deleting a file that does not exist can succeed, since the goal state is reached, and a substring request past the end can return what exists. The point is to reduce special cases in the interface, not to hide real failures.
ai: Agents sprinkle try/catch and defensive checks everywhere. Ask whether the error could be defined away first.
related: deep-module, design-by-contract, assertive-programming, pull-complexity-downwards
src: book:aposd

@ design-it-twice
name: Design it twice
level: 2
short: Sketch at least two quite different designs before committing to one.
full: Your first idea is rarely the best, and comparing options teaches you the real trade-offs. Spend a short time on a second approach that is genuinely different, then compare interfaces and ease of use. The comparison is the benefit, not the second design itself. The habit scales from one class interface up to a whole architecture.
ai: Ask the agent for two or three design options with trade-offs before it writes code, then choose.
related: strategic-programming, interface, deep-module, prototype
src: book:aposd

@ interface
name: Interface
level: 1
short: Everything a caller must know to use a module correctly, formal and informal.
full: A function signature is only the formal part. The interface also includes side effects, ordering rules, performance expectations and error behavior that a caller depends on even if the compiler cannot see them. A module is only as simple as its whole interface, which is why unwritten rules are so costly.
related: deep-module, abstraction, information-hiding, design-by-contract
src: book:aposd; wiki:Interface_(computing)

@ abstraction
name: Abstraction
level: 1
short: A simplified view of something that leaves out details that do not matter to the user.
full: A good abstraction lets you use a thing without knowing how it works, so the details it omits must truly be unimportant. If you have to look inside to use it correctly, it is leaky or false. Interfaces, types and names are all abstractions, which is why choosing what to show and what to hide is the heart of design.
related: interface, deep-module, information-hiding, cognitive-load
src: book:aposd; wiki:Abstraction_(computer_science)

@ obvious-code
name: Obvious code
level: 1
short: Code a reader understands quickly, where the first guess turns out to be right.
full: Obvious code matches what a new reader would assume. Good names, consistent conventions and predictable structure help; clever tricks, containers that hide meaning, and surprising side effects hurt. The test is a review: if reviewers have to ask what something does, it is not obvious yet, whatever its author thinks.
ai: Plausible code is not the same as obvious code. Review what the agent wrote as a first-time reader.
related: obscurity, cognitive-load, consistency
src: book:aposd

@ consistency
name: Consistency
level: 2
short: Similar things are done in similar ways, so one lesson transfers to the next place.
full: Consistency cuts cognitive load because a reader can reuse what they learned. It applies to naming, error handling, file layout and interfaces. Document conventions, enforce them with tools where possible, and be careful about changing a convention halfway, which is worse than either alternative.
ai: Agents follow local patterns well, which is useful, but they will also propagate a bad pattern. Put conventions in AGENTS.md and linters.
related: obvious-code, obscurity, cognitive-load
src: book:aposd

@ dry-principle
name: DRY principle
level: 1
alias: don't repeat yourself
short: Every piece of knowledge should have one single, authoritative place in the system.
full: DRY is about knowledge, not typing. Two code blocks that look alike but encode different decisions should stay separate, and two different-looking places that encode the same rule should be unified. Violations create change amplification: you edit one copy and forget another. The cure is one source of truth, with everything else generated or referenced.
ai: Agents copy and paste with small edits, and sometimes merge things that only look alike. Judge by the underlying knowledge.
related: orthogonality, change-amplification, information-hiding
src: book:pragprog; wiki:Don't_repeat_yourself

@ orthogonality
name: Orthogonality
level: 2
short: Components are independent, so changing one does not affect the others.
full: Orthogonal designs have few cross-effects. If changing the database layer forces changes in the UI, the two are not orthogonal. The benefits are productivity, since parts can be reused and tested alone, and lower risk. A quick check: if this requirement changes, how many modules are affected?
related: coupling, dry-principle, cohesion, dependency, reversibility
src: book:pragprog; wiki:Orthogonality_(programming)

@ reversibility
name: Reversibility
level: 2
short: Assume decisions can change, and keep the cost of changing them low.
full: There are no final decisions in software: the database, the cloud provider and the framework may all change. Hide them behind interfaces so a switch is a contained job instead of a rewrite. It is a bet against your own predictions, and cheap insurance when you do not know what the future holds.
related: orthogonality, information-hiding, abstraction, coupling
src: book:pragprog

@ tracer-bullet
name: Tracer bullet
level: 2
short: A thin, working path through every layer that you can run, aim and grow.
full: Instead of building each layer in isolation and joining them at the end, build one real feature end to end, small but of production quality. It gives early feedback, a skeleton to grow, and something to demo. It differs from a prototype because the code is kept. The name comes from glowing rounds that let a gunner correct aim in real time.
ai: Agents build a tracer bullet fast, but check that it runs the real path and is not a mock that dodges the hard integration.
related: prototype, strategic-programming, reversibility
src: book:pragprog

@ prototype
name: Prototype
level: 2
short: Throwaway code built to answer one question, then discarded.
full: A prototype explores a risk: does this algorithm feel right, can this library do it, will this interaction work? Because it is meant to be thrown away, you can skip tests, error handling and style, but you must actually throw it away or the shortcuts become the product. State the question first so you know when you have the answer.
ai: Agents make prototypes cheaply, which is useful, but they blur into production code. Keep them on a branch that never merges.
related: tracer-bullet, design-it-twice
src: book:pragprog; wiki:Software_prototyping

@ broken-windows
name: Broken windows
level: 1
short: One visible piece of neglected code invites more neglect.
full: The metaphor says a building with one broken window soon has many. In code, a hack left in place signals that quality is optional, so more arrive. The remedy is to fix small problems promptly, or at least board them up with a clear note, and never let the team get used to damage.
ai: Agents imitate the style of the code around them, so a messy file gets messier edits. Clean the neighborhood first.
related: tactical-programming, technical-debt, strategic-programming
src: book:pragprog; wiki:Broken_windows_theory

@ good-enough-software
name: Good-enough software
level: 2
short: Quality is a deliberate requirement to agree on, not an endless pursuit of perfection.
full: Users want working software soon and they also care about quality, so the trade-off is part of the specification. Decide how good is good enough with the people who use the software, then stop. It is not an excuse for sloppy work: good enough means meeting the agreed bar, including the hard-to-see qualities.
related: strategic-programming, technical-debt, tracer-bullet
src: book:pragprog

@ design-by-contract
name: Design by contract
level: 3
short: Specify what a function requires, what it guarantees, and what stays true throughout.
full: A contract is made of preconditions the caller must meet, postconditions the function promises, and invariants that hold across calls. Writing them forces precision about responsibilities and makes failures point at whichever party broke the deal. Some languages check contracts automatically; elsewhere assertions and types do part of the work.
related: assertive-programming, interface, define-errors-out-of-existence
src: book:pragprog; wiki:Design_by_contract

@ assertive-programming
name: Assertive programming
level: 2
short: Use assertions and early crashes to expose impossible states the moment they happen.
full: If something should never happen, say so in code. A program that fails loudly at the point of the bad state is easier to fix than one that limps on and corrupts data. The slogan is that dead programs tell no lies. Assertions document assumptions and are not a replacement for handling expected errors such as bad user input.
ai: Agents tend to swallow errors with broad catch blocks. Prefer failing fast and visibly, and ask for assertions on invariants.
related: design-by-contract, define-errors-out-of-existence
src: book:pragprog; wiki:Assertion_(software_development)

@ law-of-demeter
name: Law of Demeter
level: 2
short: A method should talk to its immediate collaborators, not to strangers reached through them.
full: A chain such as a.getB().getC().doThing() makes the caller depend on the internal structure of several objects. The rule of thumb is to ask a collaborator to do the job rather than reaching through it. It reduces coupling but, applied mechanically, can create many forwarding methods, so use judgment.
related: coupling, pass-through-method, information-hiding
src: book:pragprog; wiki:Law_of_Demeter

@ technical-debt
name: Technical debt
level: 1
short: The future cost of shortcuts taken now, paid as slower and riskier changes.
full: The debt metaphor says a quick, imperfect design lets you ship sooner but charges interest on every later change until you repay it. Some debt is deliberate and sensible, like a prototype that has to ship; other debt is reckless. The metaphor breaks if you never measure the interest, so name the shortcut and what it costs.
ai: Agents produce debt silently and at speed. Track it in tickets so it is chosen, not accidental.
related: tactical-programming, strategic-programming, broken-windows, complexity
src: fowler:TechnicalDebt; wiki:Technical_debt

@ cohesion
name: Cohesion
level: 1
short: How strongly the parts inside a module belong together.
full: A cohesive module has one clear purpose and its pieces depend on each other. Low cohesion shows up as a grab bag of unrelated functions or a class that changes for many different reasons. High cohesion with low coupling is the classic target, but cohesion should come from shared knowledge, not just similar names.
related: coupling, orthogonality, deep-module, information-hiding
src: wiki:Cohesion_(computer_science)

@ coupling
name: Coupling
level: 1
short: How much one module depends on the details of another.
full: Tight coupling means a change in one module forces changes in another, and neither can be understood or tested alone. Coupling comes in degrees, from sharing only a narrow data shape to relying on internal ordering. You cannot remove it, but you can make it narrow, explicit and one-directional.
related: cohesion, dependency, orthogonality, law-of-demeter
src: wiki:Coupling_(computer_programming)
