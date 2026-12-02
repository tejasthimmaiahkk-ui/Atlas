# kind: book

@ refactoring
title: Refactoring
author: Martin Fowler
year: 1999
edition: Second edition, 2018
pitch: Fowler's catalogue of behavior-preserving changes to code, together with the discipline for using them. The second edition, with examples in JavaScript, opens with a worked example, explains the principles, lists the code smells that tell you where to look and then spends most of its length on about seventy named refactorings, each with its motivation, mechanics and an example.

You do not read it cover to cover. You read the first four chapters properly, skim the catalogue once to learn the names and then keep it near you as a reference.
why: Refactoring is how you accept an agent's first draft without accepting its structure. It is also a shared vocabulary for instructing one. Extract the pricing rules into a function, split this into a parsing phase and a calculation phase, move this method to the class whose data it uses. Each of those is a small, mechanical, reviewable change, which makes refactoring the safest kind of task to delegate, provided the tests are green.

The book is also the source of the most useful habit in the whole course: change structure and behavior in separate steps.
brief: Refactoring means changing the inside of code to make it easier to understand and cheaper to change without altering what it does. Fowler's book teaches the discipline with a worked example and then gives a catalogue of named, step-by-step moves. The second edition uses JavaScript, adds examples that do not need classes and moves the older essay chapters to the web.

The first five chapters carry the thinking: a worked example that shows the rhythm of tiny steps and constant testing, the principles and the reasons to refactor, a list of twenty-four code smells that tell you where to look, why you need self-testing code, and how catalogue entries are laid out. Chapters 6 to 12 are the catalogue, grouped by theme: basic moves, encapsulation, moving features, organising data, simplifying conditionals, refactoring APIs and dealing with inheritance.

Read the first four chapters properly, skim the catalogue once so you know the names, and keep it as a reference. The smell-to-cure table below is the quickest way back in when you are looking at a messy file.
idea: Refactoring changes structure, not behavior :: It is a series of small steps, each of which keeps the program working. Rewriting is something else, and so is adding features. If observable behavior changes, you are not refactoring. :: refactoring
idea: Two hats :: At any moment you are either adding functionality or refactoring. You switch often, but you never do both in the same step. It keeps commits reviewable and makes problems easy to localise. :: refactoring, git-checkpoint
idea: Self-testing code makes it safe :: Refactoring depends on a fast test suite that you run after every step. Without it you are guessing, and the right move is to build the tests first. :: self-testing-code, test-pyramid
idea: Smells say where to look :: A smell is a surface symptom that points to a deeper issue, and each has a name and a likely cure. Long functions, feature envy, shotgun surgery, divergent change and primitive obsession come up again and again. :: code-smell, long-function, feature-envy, shotgun-surgery, divergent-change, primitive-obsession
idea: Extract, inline, move :: Most refactoring is made from three moves: pull a fragment out into a named function, fold a pointless one back in and move behavior to where its data lives. Naming is the point of extraction. :: extract-function, inline-function, move-function
idea: Group and separate :: Data that always travels together deserves an object. A routine that does two jobs one after the other deserves a split into two phases linked by a clear intermediate structure. :: introduce-parameter-object, data-clumps, split-phase
idea: Replace conditionals with polymorphism :: Repeated switches on a type are a sign that behavior varies by kind. Moving each branch to the type it belongs to makes new kinds easy to add, but it is not always worth the machinery. :: replace-conditional-with-polymorphism
idea: Make the change easy first :: Before adding a feature, reshape the code so the feature drops in. This preparatory refactoring is the most practical use of the technique and it turns a hard change into two easy ones. :: refactoring, strategic-programming
idea: Know when to refactor, and when not to :: Do it when you meet the third copy of something, when you need to understand code, when you pass something messy on the way and when a change is hard. Leave code that works and that you never touch. :: refactoring, yagni
chapter: 1 | Refactoring: a first example | A small program restructured step by step, showing the rhythm of the technique.
- The starting program prints a billing statement for a theatre company. It works, but adding a new kind of output or a new type of play would be painful.
- Step by step the big function is split into smaller named pieces, temporary variables become queries, loops are split, and the calculation is separated from the printing.
- Test after every tiny step and commit often. When a step goes wrong, revert instead of debugging a long chain of changes.
- The final move, polymorphism for the calculation by type of play, only makes sense once the earlier steps have exposed the structure.
chapter: 2 | Principles in refactoring | What refactoring is, and why and when to do it.
- Refactoring is a change to internal structure that makes software easier to understand and cheaper to modify without changing observable behavior. It is also the verb for doing a series of such changes.
- Two hats: when adding functionality you do not change structure, and when refactoring you do not add functionality. Swap hats often, but know which one you are wearing.
- Reasons to do it: it improves design, makes code easier to understand, helps you find bugs and speeds up later work.
- When to do it: preparatory refactoring makes a change easy before you make the change, comprehension refactoring helps you understand code, litter-pickup tidies what you pass, and the rule of three covers duplication. Big planned refactoring blocks are rare and usually a sign you let things slide.
- Things to manage: long-lived branches, published interfaces and database schemas need extra care, and performance is handled by refactoring first and then profiling.
chapter: 3 | Bad smells in code | Twenty-four surface symptoms that point to deeper trouble, each with the cures to try.
- A smell is a hint, not a rule. It tells you where to look, and the catalogue tells you what to try.
- Examples are mysterious names, duplicated code, long functions, long parameter lists, global and mutable data, divergent change, shotgun surgery and feature envy.
- Others are data clumps, primitive obsession, repeated switches, loops, lazy elements, speculative generality, temporary fields, message chains, middle men, insider trading, large classes, alternative classes with different interfaces, data classes, refused bequest and comments.
- Comments are on the list not because comments are bad, but because they often cover for code that could say it itself.
- The full list with the usual first moves is in the cheat sheet below.
chapter: 4 | Building tests | Why self-testing code is the base, and how to get started.
- A suite that runs in seconds and reports pass or fail is what makes refactoring safe, and it pays for itself by catching bugs quickly.
- Write a test, make sure it fails first so you know it can fail, then make it pass.
- Test boundaries and the cases most likely to go wrong, not every trivial getter. The aim is confidence, not completeness.
- When a bug report arrives, write a test that reproduces it before you fix it.
chapter: 5 | Introducing the catalog | How each catalogue entry is organised.
- Each entry has a name, a short sketch, the motivation, step-by-step mechanics and a simple example.
- The mechanics are deliberately cautious, with tiny steps. In practice take larger steps while things go well and fall back to small ones when you hit trouble.
- Names matter, because shared names let a team talk about changes in a few words.
chapter: 6 | A first set of refactorings | The moves you will use most.
- Extract function turns a fragment into a named function, with the name expressing intent. Length is not the criterion. The gap between what it does and how it does it is. Inline function is the reverse, for when the body says it as clearly as the name.
- Extract variable and inline variable do the same at expression level. Change function declaration covers renaming and parameter changes, with a migration path for functions that others call.
- Encapsulate variable wraps widely used data in access functions, and rename variable improves names.
- Introduce parameter object groups data that travels together, combine functions into class or into transform gathers functions around data, and split phase separates a job into two stages joined by a clean intermediate structure.
chapter: 7 | Encapsulation | Hiding structure so that it can change.
- Encapsulate record and encapsulate collection stop callers from reaching into raw data. For collections, return copies or read-only views and offer add and remove methods.
- Replace primitive with object turns a bare string or number into a small class where behavior can grow.
- Replace temp with query converts a temporary into a function call, which opens the way for other extractions.
- Extract class and inline class split and merge responsibilities, hide delegate and remove middle man adjust how much a client knows about a chain of objects, and substitute algorithm swaps a clumsy implementation for a clearer one.
chapter: 8 | Moving features | Put each behavior and piece of data where it belongs.
- Move function and move field relocate things toward the data and the callers that use them.
- Move statements into function and move statements to callers shift the boundary of what a function does, and replace inline code with function call removes repeated fragments.
- Slide statements groups related lines together, split loop makes each loop do one job, and replace loop with pipeline expresses iteration as a chain of operations. Worry about the speed of a split loop only after you measure.
- Remove dead code, because version control remembers it.
chapter: 9 | Organizing data | Make data easier to work with.
- Split variable gives each purpose its own variable, and rename field improves clarity.
- Replace derived variable with query removes a stored value that can be computed, so it cannot fall out of sync.
- Change reference to value and change value to reference decide whether an object is shared by identity or copied and compared by content.
chapter: 10 | Simplifying conditional logic | Make branching readable.
- Decompose conditional gives names to the condition and each branch, and consolidate conditional expression merges checks that lead to the same result.
- Replace nested conditional with guard clauses handles special cases early and leaves the main path visible.
- Replace conditional with polymorphism moves each branch to the type it belongs to, which helps when the same switch appears in many places.
- Introduce special case, such as a null object, removes repeated checks, and introduce assertion states what must be true.
chapter: 11 | Refactoring APIs | Make interfaces clear and safe to use.
- Separate query from modifier so that asking a question never changes anything.
- Parameterize function merges near-duplicates that differ by a value, while remove flag argument replaces a boolean switch with distinct, clearly named functions.
- Preserve whole object, replace parameter with query and replace query with parameter shape how much a function asks for.
- Remove setting method, replace constructor with factory function, and replace function with command and back again handle construction and richer function objects.
chapter: 12 | Dealing with inheritance | Reshape class hierarchies.
- Pull up and push down method, field and constructor body move behavior to the right level.
- Replace type code with subclasses, remove subclass, extract superclass and collapse hierarchy reorganise the tree.
- Replace subclass with delegate and replace superclass with delegate swap inheritance for composition when the hierarchy no longer fits.
- Inheritance is useful but it is a stronger coupling, so the book treats delegation as a normal fallback.
apply: Run a smell review before each agent task :: Before asking an agent to extend a file, ask it to name the smells in that file. Pick the one that would hurt the change most and refactor it first, in its own commit.
apply: Use the catalogue as prompt vocabulary :: Replace "clean this up" with the name of the refactoring you want, such as extract function or split phase, and the file and function it applies to. Compare the quality of the results.
apply: Make refactoring commits visible :: Adopt a convention such as a prefix for refactoring commits, and never mix them with feature commits. When a bug appears, bisecting becomes much faster.
apply: Refactor one long function this week :: Take the longest function in your project, write tests for it if it has none and reduce it by extraction until it reads like an outline.
sheettitle: Smell to first moves
sheetintro: The twenty-four smells from chapter 3 with the refactorings the book usually reaches for first. Name both in a prompt, for example "feature envy in this function, move it to the class whose data it uses".
sheet: Mysterious name :: The name does not say what the thing does. Rename the function, variable or field. If no good name comes, the abstraction may be wrong.
sheet: Duplicated code :: Extract function, slide statements so that similar parts line up, or pull up method into a shared superclass.
sheet: Long function :: Extract function, replace temp with query, decompose conditional, split loop.
sheet: Long parameter list :: Replace parameter with query, preserve whole object, introduce parameter object, remove flag argument.
sheet: Global data :: Encapsulate variable so that every access passes through functions you control.
sheet: Mutable data :: Encapsulate variable, split variable, replace derived variable with query, separate query from modifier.
sheet: Divergent change :: One module changes for many reasons. Split phase, move function, extract class.
sheet: Shotgun surgery :: One change touches many modules. Move function and field, combine functions into class, inline class.
sheet: Feature envy :: A function uses another module's data more than its own. Move function.
sheet: Data clumps :: The same data items keep travelling together. Extract class, introduce parameter object, preserve whole object.
sheet: Primitive obsession :: Strings and numbers stand in for real concepts. Replace primitive with object, replace type code with subclasses.
sheet: Repeated switches :: The same switch appears in many places. Replace conditional with polymorphism.
sheet: Loops :: Plain loops hide intent. Replace loop with pipeline.
sheet: Lazy element :: A class or function that does too little to earn its place. Inline function, inline class, collapse hierarchy.
sheet: Speculative generality :: Hooks and parameters for needs that never arrived. Collapse hierarchy, inline, remove dead code, change function declaration.
sheet: Temporary field :: A field that is set only some of the time. Extract class, introduce special case.
sheet: Message chains :: Navigation through long chains of objects. Hide delegate, extract function, move function.
sheet: Middle man :: A class that mostly delegates to another. Remove middle man, inline function.
sheet: Insider trading :: Modules trade too much private information. Move function and field, hide delegate, replace subclass with delegate.
sheet: Large class :: Too many fields or responsibilities. Extract class, extract superclass, replace type code with subclasses.
sheet: Alternative classes with different interfaces :: Two classes do the same job through different APIs. Change function declaration, move function, extract superclass.
sheet: Data class :: Data with no behavior of its own. Encapsulate record, remove setting method, move behavior into it.
sheet: Refused bequest :: A subclass does not want what it inherits. Push down method and field, replace subclass with delegate.
sheet: Comments :: A comment is covering for code that is unclear. Extract function, change function declaration, introduce assertion.
lessons: d-smells, d-refactoring, d-migrations, a-architecture
read: url:Book page (Martin Fowler)=https://martinfowler.com/books/refactoring.html; url:Online catalogue of refactorings=https://refactoring.com/catalog/
