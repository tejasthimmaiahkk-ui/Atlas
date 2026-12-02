# kind: lessons
# track: design

@ d-complexity
name: Complexity is the enemy
level: 1
summary: John Ousterhout's central claim is that software design is the work of fighting complexity, which he defines as anything that makes a system hard to understand or modify. You never see it in one place. It builds up from hundreds of small dependencies and obscure details until a simple change touches six files.

Learn the three symptoms (change amplification, cognitive load and unknown unknowns) and the two causes (dependencies and obscurity). Once you can name them, you can review any module, including one an agent just wrote, and say exactly what is wrong with it.
outcomes: Name the three symptoms of complexity in a real module; Explain how dependencies and obscurity cause them; Rate a piece of code by how much a newcomer must hold in their head to change it
terms: complexity, change-amplification, cognitive-load, unknown-unknowns, dependency, obscurity
read: book:aposd; url:Ousterhout's book page=https://web.stanford.edu/~ouster/cgi-bin/book.php
challenge: ch-complexity-audit

@ d-strategic
name: Strategic, not tactical
level: 1
summary: Tactical programming means getting the feature working as fast as possible. Every shortcut is small, and together they are how a codebase becomes slow to change. Strategic programming treats a working feature as the minimum and spends a steady slice of each task, Ousterhout suggests roughly ten to twenty percent, on leaving the design a little better than you found it.

This matters more with coding agents, because an agent is a tireless tactical programmer. It will add the next patch forever unless you set the standard. Technical debt, broken windows and good-enough software are the same conversation seen from three angles.
outcomes: Describe the difference between a tactical and a strategic fix for the same bug; Decide when good enough really is good enough; Explain why an unattended agent drifts toward tactical code
prereq: d-complexity
terms: tactical-programming, strategic-programming, technical-debt, broken-windows, good-enough-software
read: book:aposd; book:pragprog; fowler:TechnicalDebt|Technical debt (Martin Fowler)

@ d-deep-modules
name: Deep modules
level: 2
summary: A module is deep when a small, simple interface hides a lot of useful work. The Unix file API is the classic example: a handful of calls hide caching, permissions and device drivers. A shallow module has an interface nearly as complicated as its implementation, so it adds a layer without removing any thinking.

Depth is the idea most worth carrying into agent-assisted work. A codebase of many tiny shallow files is hard for people and models to navigate, while a few deep modules with clear interfaces can be tested and changed behind their boundary.
outcomes: Judge a class by the size of its interface compared with the work it does; Spot pass-through methods and shallow wrappers; Redesign a leaky class so callers use one narrow interface
prereq: d-complexity
terms: deep-module, shallow-module, interface, abstraction, pass-through-method
read: book:aposd
challenge: ch-deepen-module

@ d-info-hiding
name: Information hiding and leakage
level: 2
summary: Each design decision, such as a file format, a data structure or an algorithm, should be known by exactly one module. When two modules both know it, the information has leaked and changing it means changing both. Structuring code by the order things happen, called temporal decomposition, is a common cause of leaks.

The other half of this lesson is where complexity should live. Absorb it inside a module rather than pushing it onto every caller, and where you can, define the error away so nobody has to handle it. Then try designing the interface twice, because your first idea is rarely your best.
outcomes: Find a design decision that has leaked across two modules; Replace order-based structure with knowledge-based structure; Remove an error case by changing what the operation means rather than handling it
prereq: d-deep-modules
terms: information-hiding, information-leakage, temporal-decomposition, pull-complexity-downwards, define-errors-out-of-existence, design-it-twice
read: book:aposd
challenge: ch-design-it-twice

@ d-readable
name: Names, comments and obviousness
level: 2
summary: Code is obvious when a reader's first guess about what it does is correct. Precise names, consistent conventions and comments that capture what the code cannot say, such as why a choice was made or what an interface promises, are what make code obvious. Ousterhout's strongest advice is to write the interface comment before the implementation, as a design tool.

This is also the vocabulary lesson. A shared language for your domain, kept in one glossary and used in names, tests and prompts, makes both people and agents use the same word for the same thing.
outcomes: Rewrite a vague name so it is precise and consistent with the rest of the code; Write an interface comment that states what and why instead of how; Explain why a ubiquitous language reduces both bugs and prompt length
prereq: d-complexity
terms: obvious-code, consistency, mysterious-name, ubiquitous-language, cognitive-load
read: book:aposd; fowler:UbiquitousLanguage|Ubiquitous language (Martin Fowler); book:ddd

@ d-pragmatic
name: Pragmatic habits
level: 2
summary: The Pragmatic Programmer is a book of habits more than rules. Do not repeat knowledge, keep parts independent so a change in one does not ripple into another, assume decisions will need reversing, and fire a tracer bullet through the whole system early so you learn by seeing it run.

Use prototypes to learn and then throw them away. Both ideas return in agentic work, where a quick prototype branch answers a design question cheaply and a thin tracer slice keeps a plan honest.
outcomes: Apply DRY to knowledge and not just to lines of text; Keep a decision reversible by hiding it behind one seam; Choose between a tracer bullet and a prototype for a risky new feature
prereq: d-strategic
terms: dry-principle, orthogonality, reversibility, tracer-bullet, prototype, broken-windows
read: book:pragprog; url:Contents of the 20th anniversary edition=https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/

@ d-defensive
name: Contracts, assertions and error design
level: 3
summary: The Pragmatic Programmer says to crash early: state what a function requires and guarantees, assert the things that must be true and let a dead program tell no lies. Ousterhout pulls the other way and says to design operations so that most error cases cannot happen at all.

Learning when to use each is a real skill. Assert for bugs that should be impossible, redesign for situations that are merely awkward, and keep interfaces narrow enough that callers do not need to reach through objects to get things done.
outcomes: Write preconditions and assertions that catch bugs at their source; Redesign an operation so an awkward error case disappears; Spot message chains and apply the law of Demeter without creating pass-through methods
prereq: d-pragmatic, d-info-hiding
terms: design-by-contract, assertive-programming, law-of-demeter, define-errors-out-of-existence, message-chains, information-hiding
read: book:pragprog; book:aposd; wiki:Design_by_contract

@ d-coupling
name: Coupling, cohesion and dependencies
level: 2
summary: Cohesion is how well a module's parts belong together. Coupling is how much one module must know about another. Aim for high cohesion and low coupling, which in practice means narrow interfaces, dependencies passed in instead of reached for, and composition rather than deep inheritance trees.

SOLID is a vocabulary for the same trade-offs. Use it as a list of questions rather than laws, because each principle can be over-applied into the speculative generality that Fowler lists as a smell.
outcomes: Describe the coupling between two modules in terms of what each must know about the other; Inject a dependency so a class can be tested alone; Choose composition over inheritance for a game entity
prereq: d-info-hiding
terms: cohesion, coupling, dependency-injection, composition-over-inheritance, solid-principles, dependency
read: book:aposd; wiki:Coupling_(computer_programming); wiki:Cohesion_(computer_science); godot:tutorials/best_practices/scene_organization|Scene organization

@ d-smells
name: Reading code smells
level: 2
summary: A code smell is a surface sign that a deeper design problem may be present. Fowler's catalogue gives each one a name, so you can say this is feature envy instead of this feels wrong, and the name points to the refactoring that helps.

Smells are prompts for judgement, not violations. Ask an agent to list the smells in a file and you will get fluent but sometimes generic output, so practise spotting the ones that matter: duplicated knowledge, functions that change for two reasons and data that always travels together.
outcomes: Name at least eight smells and the refactoring each suggests; Tell a harmless smell from one that is costing you; Review a file for smells before asking an agent to change it
prereq: d-readable
terms: code-smell, long-function, feature-envy, shotgun-surgery, divergent-change, primitive-obsession, data-clumps, speculative-generality, message-chains, mysterious-name
read: book:refactoring; fowler:CodeSmell|Code smell (Martin Fowler)
challenge: ch-smell-hunt

@ d-tdd
name: Test-driven development
level: 2
summary: The rhythm is red, green, refactor. Write a failing test that states what you want, make it pass in the simplest way, then clean up while the test protects you. The test is a design tool as much as a safety net, because code that is awkward to test usually has awkward dependencies.

It earns its place in agentic work too. A failing test is the most precise prompt you can write and gives an agent an objective finish line. Keep many fast tests at the base of the pyramid and few slow end-to-end tests at the top.
outcomes: Run the red, green, refactor loop on a small function; Explain why a failing test is a stronger prompt than a paragraph of description; Place tests on the pyramid for a game system
prereq: d-strategic
terms: test-driven-development, red-green-refactor, self-testing-code, test-pyramid, tests-as-spec, simple-design
read: book:tdd; book:xp; fowler:TestPyramid|Test pyramid (Martin Fowler); fowler:SelfTestingCode|Self-testing code (Martin Fowler)
challenge: ch-tdd-kata

@ d-refactoring
name: Refactoring in small steps
level: 3
summary: Refactoring changes structure without changing behavior, in steps small enough that you always know if you broke something. Fowler's catalogue names about seventy of them, and a handful do most of the work: extract and inline function, move function, introduce parameter object, split phase and replace conditional with polymorphism.

The discipline matters more than the list. Refactor on a green test run, commit after each step and never mix a behavior change into a refactoring commit. That separation also makes agent diffs reviewable.
outcomes: Apply extract function and move function safely under tests; Split a long routine into phases; Keep refactoring commits and feature commits separate
prereq: d-smells, d-tdd
terms: refactoring, extract-function, inline-function, move-function, introduce-parameter-object, replace-conditional-with-polymorphism, split-phase, self-testing-code
read: book:refactoring; refactor:extractFunction|Extract function (catalog); refactor:moveFunction|Move function (catalog); refactor:splitPhase|Split phase (catalog)
challenge: ch-refactor-steps

@ d-xp
name: Extreme Programming
level: 3
summary: Kent Beck's XP is a set of values and practices for living with change. Communication, simplicity, feedback, courage and respect are put into practice through short cycles, pair programming, continuous integration, test-first programming and incremental design. It is the root that agile methods, TDD and much of modern CI grew from.

Read it for the stance rather than the rule book. Its core bet is that the cost of change stays low if you keep the design simple and the feedback fast, which is exactly what makes an AI-assisted workflow succeed or fail.
outcomes: Name the five XP values and give a practice that expresses each; Explain why small releases and continuous integration reduce risk; Adapt pair programming to working with an agent
prereq: d-tdd
terms: extreme-programming, pair-programming, continuous-integration, small-releases, embrace-change, yagni, simple-design
read: book:xp; fowler:Yagni|YAGNI (Martin Fowler); url:Continuous Integration (Martin Fowler)=https://martinfowler.com/articles/continuousIntegration.html

@ d-legacy
name: Working with legacy code
level: 3
summary: Michael Feathers defines legacy code as code without tests, which is why even last week's generated module can qualify. His method is to find a seam where you can change behavior without editing the code, put the code under characterization tests that record what it does today, and only then make your change.

The book's techniques, such as sprout method, wrap method and pinch points, are ways to add behavior safely while leaving most of the old code untouched. They are what you need to take over a game prototype that grew fast and was never tested.
outcomes: Find seams in a class that is hard to test; Write characterization tests that pin current behavior, bugs included; Add a feature with sprout method without touching risky code
prereq: d-tdd, d-coupling
terms: legacy-code, seam, characterization-test, sprout-method, wrap-method, pinch-point, dependency-injection
read: book:legacy
challenge: ch-characterize

@ d-migrations
name: Safe large changes
level: 4
summary: Some changes are too big for one commit: replacing a save system, swapping a physics library, restructuring a scene hierarchy. Parallel change (expand, migrate, contract), the strangler fig and branch by abstraction let old and new coexist so you can ship at every step.

These patterns are also the shape of good agent tasks. Each step is small, verifiable and reversible, so an agent can do it unattended and you can review it in minutes.
outcomes: Plan a rename or signature change as expand, migrate and contract; Replace a subsystem behind an abstraction without a long-lived branch; Cut a big migration into steps an agent can do one at a time
prereq: d-legacy, d-refactoring
terms: parallel-change, strangler-fig, branch-by-abstraction, seam, reversibility, small-releases
read: fowler:ParallelChange|Parallel change (Martin Fowler); fowler:StranglerFigApplication|Strangler fig (Martin Fowler); fowler:BranchByAbstraction|Branch by abstraction (Martin Fowler)
challenge: ch-parallel-change
