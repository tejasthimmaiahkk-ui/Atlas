# kind: book

@ legacy
title: Working Effectively with Legacy Code
author: Michael C. Feathers
year: 2004
pitch: A practical handbook for changing code you do not fully understand and cannot safely test. Feathers defines legacy code as code without tests, and spends the book on how to get it under test with the smallest possible changes, so you can modify it with confidence. Examples are mostly in Java, C++, C and C#, but the ideas carry to any language.

The book is organised around the situations you actually meet: I have no time, the class will not fit in a test harness, I do not understand this method, the application has no structure. Each chapter starts from the problem.
why: By this definition, every prototype that outgrew its quick origins, and every module an agent generated without tests, is legacy code from the day it is written. The book's mechanics give you a safe way to change code you did not write or no longer remember, which is exactly the situation of working with AI output.

The core move, pin down what the code does now and then change it, is also the safest way to hand an agent a refactoring task.
brief: Feathers starts from a blunt definition: legacy code is code without tests. That frames the whole problem. You need tests to change code safely, yet code written without tests is usually hard to put under test, so the two needs feed on each other. His answer is a toolkit of small, low-risk moves that break dependencies just enough to get a piece of code into a test harness, pin down what it does and then change it.

Part I covers the mechanics: why we change code, what feedback you need, how fakes let you sense and separate, and the idea of seams. Part II is the bulk of the book. It is organised by the complaint a developer actually has, such as "I do not have much time", "this class will not fit in a test harness", "I do not understand the code" or "my application has no structure", and each chapter answers with techniques. Part III is a catalogue of twenty-four dependency-breaking techniques, summarised in the cheat sheet at the bottom of this page.

The examples are in older languages, so read for the shape of each move. In Godot the same moves mean passing a node or resource in instead of reaching for an autoload, and overriding a method in a test subclass.
idea: Legacy code is code without tests :: The definition is about the ability to change code safely, not its age or who wrote it. Without tests you can only edit and hope. With tests you can cover and modify. :: legacy-code, self-testing-code
idea: The legacy code dilemma :: To change code safely you want tests, and to write tests you often have to change the code. The book is a catalogue of ways out of that loop using the smallest and safest changes. :: legacy-code, dependency
idea: Sensing and separation :: There are two reasons to break a dependency. Separation lets you run the code apart from its surroundings, and sensing lets you observe what it did. Fakes and test doubles do the sensing. :: seam, dependency-injection
idea: Seams :: A seam is a place where you can change behavior without editing the code at that place. Object seams, which are overrides and substitutions, are the ones you will use most in everyday code. :: seam
idea: Characterization tests :: Instead of testing what the code should do, record what it does. Write an assertion you expect to fail, run it, and put the real result in. Then you know when a change alters behavior. :: characterization-test
idea: Sprout and wrap :: When you must add behavior but cannot test the surrounding code, write the new behavior in a new, tested method or class and call it from the old code, or wrap the old behavior with new behavior around it. :: sprout-method, wrap-method
idea: Find pinch points :: Draw how effects flow through the code. Often a narrow place exists where testing one function covers the effects of many changes, and that is where you put your tests. :: pinch-point
idea: The legacy change algorithm :: Identify the change points, find test points, break dependencies, write tests, then make the changes and refactor. The order matters because it keeps you protected while you work. :: legacy-code, refactoring
idea: Break dependencies in small, safe steps :: The catalogue at the end of the book lists techniques such as parameterizing a constructor, extracting an interface and extracting and overriding a call. In game code the same moves mean passing a node in instead of reaching for an autoload. :: dependency-injection, seam, autoload
chapter: 1 | Changing software | Four reasons to change code, why changes are risky, and the choice between editing and praying versus covering and modifying.
- Code changes for four reasons: adding a feature, fixing a bug, improving the design and optimising resource use. Each one differs in what behavior must stay the same.
- Risk comes down to three questions: what exactly must change, how will you know the change is correct, and how will you know nothing else broke.
- Working without tests means edit and pray, changing code carefully and hoping. The alternative is cover and modify, getting tests around the code before you touch it.
- Fear of old code leads to avoiding it, which makes the code worse, so the book aims to make change feel safe.
chapter: 2 | Working with feedback | What good tests give you, why legacy code resists them and the routine for making a change.
- Unit tests are the quickest feedback loop. A test only counts as a unit test if it runs fast and exercises a small piece in isolation, without a database, a network or a file system.
- Higher-level tests help as a stopgap, but they are slow and their failures are vague.
- This is the legacy code dilemma: to change code you want tests, and to add tests you often have to change the code.
- The way through is a five-step routine: identify the change points, find test points, break dependencies, write tests, then make the change and refactor.
chapter: 3 | Sensing and separation | The two reasons code resists tests, and how fakes get around them.
- Sensing means you cannot see the values your code computes or the effects it has. Separation means you cannot even put the code into a test harness because of what it drags in.
- A fake object stands in for a collaborator that is awkward to use in a test. A mock is a fake that also checks how it was used.
- Many techniques later in the book are different ways of slipping a fake in with the smallest possible edit.
chapter: 4 | The seam model | A seam is a place where you can change behavior without editing the code at that point.
- Every seam has an enabling point, which is the spot where you choose which behavior will run.
- Preprocessing seams use the macro system to swap code, link seams swap one library or function for another at build time, and object seams use overriding and substitution at runtime.
- In object-oriented code, object seams are the ones you will use most, since a subclass or a passed-in object changes behavior without touching the original.
- Seeing seams means you stop looking for code to edit and start looking for places to substitute.
chapter: 5 | Tools | The supporting tools that make small, safe moves cheap.
- Automated refactoring tools in an editor can make a few structural changes reliably even without tests, which is precious in untested code.
- Mock libraries and hand-written fakes help you sense effects.
- Unit test frameworks of the xUnit family give you a quick run cycle, and acceptance-test tools can cover behavior from the outside.
- Fast, lightweight tools matter because you will run tests constantly.
chapter: 6 | I don't have much time and I have to change it | Add behavior safely when you cannot afford to get the surroundings under test.
- Sprout method: write the new behavior as a new, tested method and call it from the old code with a minimal edit.
- Sprout class: when the new behavior will not fit in the existing class, which cannot be built in a test, put it in a new class.
- Wrap method and wrap class: rename the old method and put a new one in its place that calls both the old behavior and the new, or wrap the class with a decorator.
- The old code stays untested, but the new code is tested and the old code is not made worse. Take the first step now and get tests in later.
chapter: 7 | It takes forever to make a change | Why changes are slow and how to speed up the cycle.
- Time goes to understanding code, to slow builds and test runs, and to the lag between making a change and learning whether it worked.
- Large clusters of dependencies mean a one-line change recompiles and retests a huge area.
- Breaking dependencies at the right places creates small units that build and run in seconds, and that speed changes how you work.
- Interfaces between modules shorten rebuilds and let you test pieces on their own.
chapter: 8 | How do I add a feature? | Add features in tested ways even when the host code is not tested.
- Test-driven development works in legacy code too: write a failing test, make it pass and clean up, at least for the new code.
- Programming by difference adds a feature through a subclass that overrides one behavior, so the existing code is not edited.
- Inheritance used this way must stay substitutable, and the quick subclass can be folded back into the design later as a refactoring.
chapter: 9 | I can't get this class into a test harness | Four common obstacles to creating a class in a test, and what to do about each.
- The problems are that the object cannot be created easily, the harness will not build with it, the constructor has bad side effects, or the constructor does significant work.
- Cases the book works through include irritating parameters, hidden dependencies created inside the constructor, a construction blob of many objects, global dependencies such as singletons, and onion or aliased parameters.
- Typical moves are passing in a fake or null, parameterizing the constructor, extracting and overriding a factory method, or introducing a static setter.
- Choose the least invasive move and accept some ugliness in order to get a test running.
chapter: 10 | I can't run this method in a test harness | The same problem at the method level.
- Methods can be private, can need parameters that are hard to build, can have side effects you cannot observe, or can use things that are hard to substitute.
- You may expose a method, make it static, or extract and override the troublesome part.
- If you feel you must test private code, that often means the class has too many responsibilities, which is a clue to extract a new class.
chapter: 11 | I need to make a change. What methods should I test? | Reason about what a change can affect so that you test the right places.
- Effect analysis follows how a change spreads through return values, parameters and shared state.
- An effect sketch is a quick drawing of variables and methods and the arrows between them, which makes the reach of a change visible.
- Tracing forward from the change shows what could break, and the result tells you where tests will earn their keep.
- A tangled sketch is itself a design signal.
chapter: 12 | I need to make many changes in one area. Do I have to break dependencies for all the classes involved? | Find narrow points where one test covers many effects.
- An interception point is anywhere you can detect the effects of a change.
- A pinch point is a narrow place where many effects funnel through, so tests there cover a lot of ground at small cost.
- Testing at a pinch point lets you change the classes behind it with fewer tests, and later you can push tests down closer to the changes.
- The existence of a pinch point also says something about the design: it usually marks a natural responsibility.
chapter: 13 | I need to make a change but I don't know what tests to write | Characterization tests record what the code actually does.
- A characterization test describes current behavior, right or wrong. The goal is to know when behavior changes, not to prove correctness.
- The method: put the code under test, write an assertion you expect to fail, let the failure show you the real value and update the assertion to match.
- Focus the tests on the area you will change, and probe for special cases and boundaries by reading the code.
- Bugs you find along the way are recorded and decided on separately, not fixed silently.
chapter: 14 | Dependencies on libraries are killing me | When library calls are everywhere, tests and changes become hard.
- Third-party code scattered through your classes ties you to it, and often to slow or unfakeable behavior.
- Reduce the number of places that touch the library, and hide it behind an interface that you own.
- Doing so also protects you if you must replace the library later.
chapter: 15 | My application is all API calls | A program that is a thin layer over an API has little to hold on to.
- Skin and wrap the API: define an interface that mirrors the calls you use, implement it by delegating to the real API and let tests supply a fake.
- Responsibility-based extraction is the alternative, where you work out what your code is really doing and extract an interface named after that, not after the API.
- The second approach gives a cleaner design and takes more effort. The first is mechanical and quick.
chapter: 16 | I don't understand the code well enough to change it | Practical ways to build understanding.
- Make notes and sketches, even rough ones, to externalise what you learn.
- Listing markup means marking up printed code with highlights or labels to separate responsibilities and see structure.
- Scratch refactoring means restructuring freely just to learn, and then throwing the changes away.
- Delete unused code once you are sure it is unused, since version control remembers it and the code will be smaller to read.
chapter: 17 | My application has no structure | Recover a picture of the system's shape when none is written down.
- Tell the story of the system in a few sentences from the top level, and pay attention to what is awkward to say.
- Often the true structure is simple but hidden under accumulated detail, and the story brings it back.
- A shared description of the system keeps new changes aligned with it, so it is worth refreshing as the code evolves.
chapter: 18 | My test code is in the way | Keep tests and production code organised so that tests help rather than hinder.
- Name tests consistently and keep them near, but separate from, the production code.
- Build the tests apart from the shipped product so test code does not bloat it.
- Conventions such as a parallel directory tree make tests easy to find and run.
chapter: 19 | My project is not object-oriented. How do I make safe changes? | The same discipline applies in procedural code, with different seams.
- Link seams let you swap function definitions at link time, and function pointers let a test redirect calls.
- Adding new behavior as a new function, tested on its own, is the procedural form of sprouting.
- Procedural code can often be moved toward objects gradually, starting with the data and the functions that use it together.
- Because there is no inheritance, the techniques lean on the linker, the preprocessor and indirection.
chapter: 20 | This class is too big and I don't want it to get any bigger | Find the responsibilities hiding in a big class and separate them safely.
- Big classes usually carry several reasons to change, and recognising them is the first step. The single responsibility principle is the guide.
- Look at how methods and variables cluster, which groups of methods use which fields, and how you would describe the class in one sentence.
- Heuristics include grouping methods, looking at hidden or private methods, looking at the decisions that might change and noticing internal relationships.
- Once a responsibility is named, extract it into its own class using the tested sprout and extract techniques, in small steps.
chapter: 21 | I'm changing the same code all over the place | Repeated change means a missing abstraction.
- Making the same edit in many places is a sign that a concept is spread out and should live in one place.
- Start by making duplicates look more alike, then merge them in small, tested steps, from the simplest duplication outward.
- The aim is to turn a change that touched many places into a change in one.
chapter: 22 | I need to change a monster method and I can't write tests for it | Tame huge methods.
- Monster methods come in two shapes: a long, flat list of statements and a deeply nested tangle.
- Skeletonize: extract the bodies of conditionals and loops until only the control structure remains and can be read.
- Sensing variables let you observe what a hard-to-test method did, by adding temporary variables that you remove later.
- Break out method object moves the whole method to a new class with its locals as fields, so it can be split up and tested.
- Extract what you know to be safe first, and use automated tools where they are available.
chapter: 23 | How do I know that I'm not breaking anything? | Habits that cut the risk of editing when tests are thin.
- Hyperaware editing: stay conscious of every keystroke and what it might break.
- Single-goal editing: do one kind of thing at a time, not several at once.
- Preserve signatures: when you restructure, copy and paste signatures instead of retyping, so that no silent changes creep in.
- Lean on the compiler: use type and compile errors to find every place a change reaches.
- Pair programming adds a second pair of eyes to all of the above.
chapter: 24 | We feel overwhelmed. It isn't going to get any better | Keeping morale up on a huge mess.
- Feeling overwhelmed is natural, and a grand cleanup rarely works. Steady improvement in the code you touch does.
- Each class you get under test makes the next change cheaper, and the clean areas grow over time.
- Make progress visible so the team can see it, and remember that the work is more satisfying than it looks from outside.
chapter: 25 | Dependency-breaking techniques | A catalogue of twenty-four moves for getting code into a test harness.
- Each entry gives a motivation and steps, and they are meant to be done with care when there are no tests.
- They are not all pure refactorings. Some trade a little elegance for testability, and that is a deliberate bargain.
- The full list is in the cheat sheet below, and the moves fall into a few families: parameterise, extract and override, expose, substitute and move.
- Pick the lowest-risk technique that gives you a seam, use it and then get your tests in.
apply: Pin down one risky function :: Choose a function in your game that you are afraid to touch, write characterization tests for it, and keep a note on every surprise. Then make the change you have been avoiding.
apply: Find the seams in your autoloads :: List every place your code reaches for a global, such as an autoload, a singleton or the scene tree, and for three of them pass the dependency in through a parameter. Observe how much easier the code is to test.
apply: Use sprout instead of editing :: The next time you must add behavior inside a large untested script, write it as a small new function or script with tests and call it from the old one.
apply: Brief an agent with a characterization suite :: Before asking an agent to refactor an untested module, ask it to write characterization tests first. Review them, because they are the contract for the rest of the task.
sheettitle: The 24 dependency-breaking techniques
sheetintro: Chapter 25 is a menu of small moves. Each one buys you a seam so that you can run code in a test. Pick the least invasive one that works, and name it in your prompt when you ask an agent to apply it.
sheet: Adapt parameter :: Replace a hard-to-build parameter type with an interface you define, and adapt the real thing to it.
sheet: Break out method object :: Move a huge method into its own class, with its locals as fields, so you can test and split it.
sheet: Definition completion :: In languages that separate declaration from definition, supply a test-only definition of a class's methods.
sheet: Encapsulate global references :: Wrap globals inside a class so that they can be reached through a seam.
sheet: Expose static method :: Make a method static when it uses no instance state, so you can call it without building the class.
sheet: Extract and override call :: Pull one troublesome call into its own method, then override it in a test subclass.
sheet: Extract and override factory method :: Move object creation in a constructor into an overridable method.
sheet: Extract and override getter :: Replace direct access to a field with a getter that tests can override.
sheet: Extract implementer :: Move the old implementation into a new class and make the original name an interface, so a fake can implement it.
sheet: Extract interface :: Write an interface for the methods you use, have the class implement it and let a fake implement it as well.
sheet: Introduce instance delegator :: Add an instance method that forwards to a static one, so the call can be overridden.
sheet: Introduce static setter :: Let a test replace the instance held by a singleton.
sheet: Link substitution :: Swap in a fake library or function at link time.
sheet: Parameterize constructor :: Pass in the dependency the constructor used to create for itself.
sheet: Parameterize method :: Pass in the object the method used to create internally.
sheet: Primitivize parameter :: Replace a hard-to-build object parameter with primitives, by moving logic into a static or new method.
sheet: Pull up feature :: Move the methods you want to test into a new superclass, and test through a subclass that supplies fakes.
sheet: Push down dependency :: Move the troublesome dependencies into a subclass, so the base class can be tested as it is.
sheet: Replace function with function pointer :: In C, call through a pointer so tests can aim it at a fake.
sheet: Replace global reference with getter :: Reach the global through an overridable getter.
sheet: Subclass and override method :: Make a test subclass that replaces a method with a harmless one.
sheet: Supersede instance variable :: Add a setter so a test can swap an instance variable after construction.
sheet: Template redefinition :: In languages with templates, let test code redefine a type parameter to a fake.
sheet: Text redefinition :: In interpreted languages, redefine methods in the text of the test file.
lessons: d-legacy, d-migrations, d-coupling, d-tdd, a-architecture
read: url:Table of contents and sample (publisher)=https://www.informit.com/store/working-effectively-with-legacy-code-9780131177055
