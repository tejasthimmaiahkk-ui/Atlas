# kind: terms
# track: design

@ refactoring
name: Refactoring
level: 1
short: Changing a program's internal structure without changing what it does.
full: Fowler's definition has two halves: the structure improves and the observable behavior stays the same. That second half is why refactoring needs tests. Done as a series of tiny, named steps, each one safe to commit, it keeps a codebase easy to change. Mixing refactoring with new features in one change makes both harder to review.
ai: Agents often rewrite instead of refactor, changing behavior along the way. Ask for small steps and run the tests after each.
related: code-smell, extract-function, red-green-refactor, self-testing-code, technical-debt
src: book:refactoring; wiki:Code_refactoring

@ code-smell
name: Code smell
level: 1
short: A surface sign in the code that often points to a deeper design problem.
full: A smell is a hint, not a bug and not a rule. Long functions, repeated code and tangled data are smells because they usually make change harder. Fowler pairs each smell with refactorings that tend to help, but you still decide whether the smell is hurting you in this code.
ai: Linters flag smells mechanically. Judging whether one matters, and what to do about it, is still your call.
related: refactoring, long-function, feature-envy, shotgun-surgery, speculative-generality
src: fowler:CodeSmell; wiki:Code_smell

@ extract-function
name: Extract function
level: 1
short: Move a chunk of code into its own function whose name says what it does.
full: The most common refactoring. Pick a fragment, move it into a new function, and name it by intent rather than by mechanics. Callers read the name instead of the code. If you struggle to name it, the fragment probably does more than one thing or the boundary is in the wrong place.
related: inline-function, long-function, mysterious-name, refactoring
src: refactor:extractFunction

@ inline-function
name: Inline function
level: 2
short: Replace a call with the function's body when the body is as clear as the name.
full: The reverse of extract function. Use it when a function only delegates, when the indirection hides rather than explains, or as a first step before regrouping code into better functions. Over-extraction creates shallow modules, so inlining is a normal part of keeping design honest.
related: extract-function, pass-through-method, shallow-module
src: refactor:inlineFunction

@ move-function
name: Move function
level: 2
short: Relocate a function to the module whose data and concepts it uses most.
full: When a function talks more to another module than to its own, it lives in the wrong place. Moving it reduces coupling and often shrinks interfaces. Check what it reads and writes, move it, and leave a thin delegate behind only if callers cannot be updated at once.
related: feature-envy, coupling, cohesion, refactoring
src: refactor:moveFunction

@ introduce-parameter-object
name: Introduce parameter object
level: 2
short: Replace a group of values that travel together with one named object.
full: When the same three or four arguments appear in many signatures, they usually form a concept that deserves a name. Wrapping them shortens signatures, gives behavior a home, and makes the data clump visible. A date range is the classic example.
related: data-clumps, primitive-obsession, cohesion
src: refactor:introduceParameterObject

@ replace-conditional-with-polymorphism
name: Replace conditional with polymorphism
level: 3
short: Turn a repeated switch on type into methods on separate classes.
full: A switch on a type code, repeated in several places, means every new type edits every switch. Giving each variant its own class with the same method lets new variants arrive without touching old code. Use it when the same conditional keeps reappearing, not for a single simple branch.
related: shotgun-surgery, composition-over-inheritance, state-machine
src: refactor:replaceConditionalWithPolymorphism

@ split-phase
name: Split phase
level: 3
short: Break code that does two different things in sequence into two phases joined by a data structure.
full: Code that parses input and then computes something often tangles both. Separating them, with a clear intermediate structure, lets each phase be understood and tested alone. It is the refactoring counterpart of splitting by knowledge instead of by time.
related: temporal-decomposition, cohesion, extract-function
src: refactor:splitPhase

@ long-function
name: Long function
level: 1
short: A function so long you must scroll and hold state in your head to follow it.
full: Length itself is not the sin; the cost is mixed levels of detail and many things to remember. Fowler's advice is to extract fragments and name them for their intent. Ousterhout adds a counterweight: do not split a function whose pieces only make sense together, because that adds interface without adding clarity.
ai: Agents happily generate hundred-line functions. Ask for separation by concept, not by line count.
related: extract-function, cognitive-load, code-smell, shallow-module
src: book:refactoring; book:aposd

@ feature-envy
name: Feature envy
level: 2
short: A function that uses another module's data more than its own.
full: If a method spends its time reaching into another object for fields and calls, it wants to live there. Moving it makes the dependency narrower and the code shorter. Strategy and visitor patterns are deliberate exceptions where behavior is kept apart from data.
related: move-function, coupling, law-of-demeter, code-smell
src: book:refactoring; wiki:Code_smell

@ shotgun-surgery
name: Shotgun surgery
level: 2
short: One logical change forces many small edits scattered across the code.
full: This is change amplification seen from the refactoring side. A rule or decision lives in many places, so every change needs a tour of them. The fix is to gather the scattered pieces into one module that owns the decision.
ai: Agents can perform shotgun surgery tirelessly, which hides the smell. Count the files a change touches.
related: change-amplification, divergent-change, dry-principle, information-hiding
src: book:refactoring

@ divergent-change
name: Divergent change
level: 2
short: One module keeps changing for several unrelated reasons.
full: The mirror image of shotgun surgery. If you edit the same class for a new database, a new report and a new pricing rule, it mixes responsibilities. Splitting it so each reason for change has its own home improves cohesion and makes changes smaller.
related: shotgun-surgery, cohesion, solid-principles
src: book:refactoring

@ primitive-obsession
name: Primitive obsession
level: 2
short: Using raw strings and numbers for concepts that deserve their own type.
full: A phone number, a currency amount and a user id are not interchangeable, yet plain strings and ints let you mix them freely. A small type gives validation and behavior a home and turns mix-ups into compile errors. Do it where mistakes would be costly or rules repeat.
related: data-clumps, introduce-parameter-object, define-errors-out-of-existence
src: book:refactoring; wiki:Code_smell

@ data-clumps
name: Data clumps
level: 2
short: The same few values keep showing up together in fields and parameters.
full: If x, y and z always travel as a trio, or start and end always appear together, they are asking to become an object. Test by deleting one: if the others stop making sense, it is a clump. The cure is usually a parameter object or small class.
related: introduce-parameter-object, primitive-obsession, cohesion
src: book:refactoring

@ speculative-generality
name: Speculative generality
level: 2
short: Hooks, options and abstractions added for needs that have not arrived.
full: Extra parameters, unused base classes and configuration for imagined futures all cost reading time now and rarely match the real change when it comes. Delete what is unused and add generality when a second concrete case appears.
ai: Agents over-engineer by reflex, adding factories, flags and interfaces nobody asked for. Reject them unless a requirement needs them.
related: yagni, shallow-module, code-smell, simple-design
src: book:refactoring; fowler:Yagni

@ message-chains
name: Message chains
level: 2
short: Long call sequences like a.b().c().d() that bind you to the structure in between.
full: The caller depends on every object along the chain, so any change in the middle breaks it. Hide the navigation behind a method on the first object, in the spirit of the Law of Demeter. Fluent builders are chains too, but they return the same kind of object and do not expose structure.
related: law-of-demeter, coupling, pass-through-method
src: book:refactoring

@ mysterious-name
name: Mysterious name
level: 1
short: A name that does not say what the thing is or does.
full: Fowler lists this first because names carry most of the meaning in code. If you cannot find a good name, the design is often unclear, so renaming is also a way of learning what the code is for. Rename early, since the cost rises with every use.
ai: Generated names tend to be generic, such as data, result, manager or handler. Insist on names from your domain.
related: obscurity, obvious-code, ubiquitous-language, extract-function
src: book:refactoring; fowler:TwoHardThings

@ parallel-change
name: Parallel change
level: 3
short: Change an interface in three safe steps: expand, migrate, contract.
full: First add the new way alongside the old, then move callers across a few at a time, and finally remove the old way. At every step the system works and can be released. Also called expand and contract, it is how you change a public interface without a big-bang rewrite.
related: strangler-fig, branch-by-abstraction, small-releases
src: fowler:ParallelChange

@ strangler-fig
name: Strangler fig
level: 3
short: Replace an old system piece by piece, routing traffic to the new parts as they are ready.
full: Named after vines that grow around a tree and eventually replace it. You put a facade in front of the legacy system, build new behavior behind it a slice at a time, and retire old parts as they become unused. It trades a risky rewrite for a long series of small, reversible moves.
related: legacy-code, branch-by-abstraction, parallel-change, reversibility
src: fowler:StranglerFigApplication; wiki:Strangler_fig_pattern

@ branch-by-abstraction
name: Branch by abstraction
level: 3
short: Introduce an interface so old and new implementations can coexist in the main branch.
full: Instead of a long-lived branch for a big change, put an abstraction in front of the thing being replaced, build the new implementation behind it, switch over, then delete the old one. Everyone keeps integrating into the trunk and the half-finished work stays hidden.
related: strangler-fig, parallel-change, continuous-integration, seam
src: fowler:BranchByAbstraction

@ self-testing-code
name: Self-testing code
level: 1
short: Code that comes with an automated test suite you can run in seconds to catch regressions.
full: Fowler treats this as the prerequisite for refactoring and for frequent releases. The suite must be fast enough to run after every small change and trustworthy enough that a green run means you can ship. Slow or flaky suites stop being run, and then the safety net is gone.
ai: Tests are the feedback loop that keeps an agent honest. Without them, you are reviewing guesses.
related: refactoring, test-driven-development, test-pyramid, red-green-refactor
src: fowler:SelfTestingCode

@ test-pyramid
name: Test pyramid
level: 2
short: Many fast unit tests, fewer service tests, and very few slow end-to-end tests.
full: The shape reminds you to push checks down to the cheapest layer that can catch the problem. Tests at the top are slow and fragile, so keep them for the few journeys that matter. Teams that invert the pyramid end up with suites too slow to run and too flaky to trust.
related: self-testing-code, test-driven-development, continuous-integration
src: fowler:TestPyramid

@ legacy-code
name: Legacy code
level: 1
short: In Feathers' sense, code without tests, whatever its age.
full: Feathers defines legacy code as code you are afraid to change because nothing tells you whether you broke it. Age and style are beside the point; a week-old module with no tests qualifies. The book's remedy is to get tests around the part you must change, using seams, and then change it safely.
ai: Agent-generated code that ships without tests is legacy code on day one.
related: seam, characterization-test, strangler-fig, self-testing-code, pinch-point
src: book:legacy; wiki:Legacy_code

@ seam
name: Seam
level: 2
short: A place where you can change behavior without editing the code at that place.
full: Seams are how you get untestable code under test. In object-oriented code a seam is often a method you can override, a constructor argument or an interface you can substitute. Each seam has an enabling point, the place where you choose which behavior to use. Look for seams before changing production code to make it testable.
related: legacy-code, dependency-injection, characterization-test, branch-by-abstraction
src: book:legacy

@ characterization-test
name: Characterization test
level: 2
short: A test that records what the code does now, right or wrong, to protect it during change.
full: Instead of asserting what the code should do, you run it, observe the actual result and write that down as the expectation. The test documents current behavior, so a later change that alters it gets noticed. Wrong behavior you discover is a separate decision to make deliberately.
ai: Agents are good at generating characterization tests quickly. Review which behaviors they pin down.
related: legacy-code, seam, self-testing-code, pinch-point
src: book:legacy; wiki:Characterization_test

@ sprout-method
name: Sprout method
level: 3
short: Write new behavior in a new, tested method and call it from the old code.
full: When you cannot get the existing method under test cheaply, add the new logic as a separate method or class that you develop test-first, and make a single-line call to it. The old code stays untouched and the new code starts life covered. A sprout class does the same at class scale.
related: wrap-method, legacy-code, test-driven-development
src: book:legacy

@ wrap-method
name: Wrap method
level: 3
short: Rename an existing method and put a new method with the old name around it.
full: The new method calls the renamed one and adds the new behavior before or after. Callers are unchanged, the old logic is untouched, and the new part can be tested alone. Use it when the new behavior belongs at the same moment as the old, such as logging or notifying on every save.
related: sprout-method, legacy-code, seam
src: book:legacy

@ pinch-point
name: Pinch point
level: 3
short: A narrow place where tests for many changes in a large area can be written at once.
full: Feathers suggests looking for a method or class through which the effects of many others funnel. Tests at that single spot cover a lot of code cheaply, so they are an efficient first net for a messy area. They are coarser than unit tests but far better than nothing.
related: legacy-code, characterization-test, seam
src: book:legacy

@ extreme-programming
name: Extreme Programming
level: 1
short: Beck's method that takes good practices, such as testing and review, to the extreme and works in small steps.
full: XP is built on values of communication, simplicity, feedback, courage and respect, and on practices such as pair programming, test-first work, continuous integration and small releases. Its core bet is that change is cheap to absorb when feedback is fast. Many practices that look ordinary now began here.
ai: Agents make feedback loops cheaper than ever, which is XP's whole bet. Tests, small steps and frequent integration matter more, not less.
related: embrace-change, small-releases, pair-programming, test-driven-development, continuous-integration
src: book:xp; wiki:Extreme_programming

@ test-driven-development
name: Test-driven development
level: 1
short: Write a failing test first, make it pass, then clean up the code.
full: TDD works in tiny loops that give constant feedback and leave a test suite as a by-product. The failing test shows you what behavior you want before you write it, so the design is driven by how the code is used. It is a design technique as much as a testing one.
ai: Matt Pocock's workflow leans on this. A failing test is a precise, checkable instruction an agent can aim at.
related: red-green-refactor, self-testing-code, simple-design, sprout-method
src: book:tdd; book:xp; wiki:Test-driven_development

@ red-green-refactor
name: Red, green, refactor
level: 1
short: The TDD cycle: see a test fail, make it pass simply, then improve the structure.
full: Red proves the test can fail and defines the goal. Green gets to passing by the quickest honest route. Refactor removes duplication and clarifies intent while the tests stay green. Skipping the refactor step is how test-driven code still turns into a mess.
related: test-driven-development, refactoring, simple-design
src: book:tdd

@ continuous-integration
name: Continuous integration
level: 2
short: Everyone merges to the shared mainline often, and each merge is built and tested automatically.
full: Small, frequent merges mean conflicts stay small and problems surface within minutes. It needs a fast automated build and tests, and a team habit of fixing a broken build first. The practice, not the tool, is what matters.
ai: Agents working on long-lived branches rediscover merge hell. Keep their changes small and integrate often.
related: small-releases, self-testing-code, branch-by-abstraction, extreme-programming
src: url:Continuous Integration=https://martinfowler.com/articles/continuousIntegration.html; wiki:Continuous_integration

@ pair-programming
name: Pair programming
level: 2
short: Two people work on the same code at one machine, one driving and one thinking ahead.
full: Pairing gives continuous review, spreads knowledge and keeps attention on the task. It costs more per line but often saves time in rework and onboarding. Working with an agent resembles pairing, with the same traps: the navigator must actually think, not just watch.
related: extreme-programming, test-driven-development
src: book:xp; wiki:Pair_programming

@ simple-design
name: Simple design
level: 2
short: Beck's four rules: passes the tests, reveals intention, has no duplication, uses the fewest elements.
full: The rules are ordered by priority. Working behavior comes first, then clarity for the reader, then removing repeated knowledge, then cutting anything unnecessary. They give a practical stopping point for design effort without requiring a grand plan.
ai: Use these four rules as the acceptance checklist when you review agent-written code.
related: yagni, dry-principle, obvious-code, red-green-refactor
src: book:xp; fowler:BeckDesignRules

@ yagni
name: YAGNI
level: 1
alias: you aren't gonna need it
short: Do not build a feature or hook until a real need for it appears.
full: Speculative features cost time to build, carry, and later remove, and they usually guess the need wrong. YAGNI works only alongside habits that keep code easy to change, such as tests and refactoring. It does not mean ignoring design; it means deferring decisions you cannot yet make well.
related: speculative-generality, simple-design, strategic-programming, extreme-programming
src: fowler:Yagni; wiki:You_aren't_gonna_need_it

@ embrace-change
name: Embrace change
level: 2
short: Treat changing requirements as normal and keep the cost of change low instead of resisting it.
full: Beck's subtitle for the book captures its stance. Rather than freezing a plan early, you work in short cycles, collect feedback and adjust. This only works if the code and the process make change cheap, which is why tests, small steps and simple design come as a package.
related: extreme-programming, small-releases, reversibility, yagni
src: book:xp

@ small-releases
name: Small releases
level: 2
short: Ship tiny increments often so feedback arrives sooner and each change carries less risk.
full: A small release is easier to test, to understand when it breaks and to roll back. Frequent shipping also keeps the team in touch with real users. Feature flags and branch by abstraction let unfinished work ride along safely.
related: continuous-integration, parallel-change, extreme-programming, embrace-change
src: book:xp

@ composition-over-inheritance
name: Composition over inheritance
level: 2
short: Build behavior by combining small objects rather than extending deep class hierarchies.
full: Inheritance binds a subclass tightly to its parent and gets rigid as variations multiply. Composition lets you assemble behavior at runtime and swap parts. In game engines this is why scenes are trees of nodes and why entity component systems exist. Inheritance still fits genuine is-a relationships.
related: replace-conditional-with-polymorphism, coupling, solid-principles
src: wiki:Composition_over_inheritance; gpp:component

@ dependency-injection
name: Dependency injection
level: 2
short: Pass a module its collaborators from outside instead of letting it create them.
full: When a class builds its own database client, you cannot test it without a database. Handing the client in through a constructor or parameter creates a seam and makes the dependency visible. It needs no framework; passing arguments is enough.
related: seam, coupling, dependency, reversibility
src: wiki:Dependency_injection

@ solid-principles
name: SOLID principles
level: 2
short: Five object-oriented guidelines: single responsibility, open-closed, Liskov, interface segregation, dependency inversion.
full: They are rules of thumb for keeping classes focused and replaceable, not laws. Single responsibility and interface segregation push toward cohesion, dependency inversion toward fewer hard-wired dependencies. Applied mechanically they can produce shallow, over-split designs, so weigh them against Ousterhout's depth.
ai: Models recite SOLID fluently and apply it too eagerly. Ask what concrete change a split would make easier.
related: cohesion, coupling, shallow-module, dependency-injection, composition-over-inheritance
src: wiki:SOLID

@ ubiquitous-language
name: Ubiquitous language
level: 2
short: One shared vocabulary, used in conversation and in code, for the domain's concepts.
full: From domain-driven design: the people who know the domain and the people who write the code agree on terms and use them everywhere, including class and function names. Mismatches between speech and code are a sign of misunderstanding. Matt Pocock's workflow keeps such terms in a glossary file for the agent.
ai: Agents invent plausible synonyms for domain terms. A GLOSSARY.md the agent must read keeps names consistent.
related: mysterious-name, obvious-code, obscurity, consistency
src: fowler:UbiquitousLanguage; book:ddd
