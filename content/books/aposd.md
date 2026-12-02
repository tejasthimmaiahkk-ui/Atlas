# kind: book

@ aposd
title: A Philosophy of Software Design
author: John Ousterhout
year: 2018
edition: Second edition, 2021
pitch: A short, opinionated book with one thesis: the main job of software design is to manage complexity. Ousterhout, a Stanford professor who built operating systems and the Tcl language, wrote it from years of reviewing and reworking student designs, and he gives names to the problems he kept seeing, such as shallow modules, leaked decisions and pass-through methods.

It is under two hundred pages, written in plain language, and it takes clear positions. Several of them disagree with popular advice, such as keeping every function tiny, which makes it a good book to argue with.
why: Models are good at producing code that works and middling at producing structure that lasts. This book gives you the vocabulary to say precisely what is wrong with a design, whether you or an agent wrote it, and the idea of deep modules is the one most worth carrying into agent-assisted work.

It is also the best single source for the habit of designing the interface first, in words, before any code exists. That habit is exactly what an agent needs from you.
brief: The book makes one claim and tests everything against it. What limits software is how much of a system a person can hold in their head, so a good design is one that keeps each part understandable on its own. Complexity is not size or cleverness. It is anything that makes a change slower, riskier or more surprising than it should be, and it has two roots: dependencies between pieces and things that are not obvious.

Chapters 1 to 11 are about structure. Choose strategic habits over tactical ones, build deep modules that hide information behind small interfaces, give each layer its own abstraction, let implementations absorb difficulty so callers do not have to, and sketch the interface twice before committing. Chapters 12 to 18 are about what a reader meets: comments that carry what code cannot, precise names, consistency and obviousness. The closing chapters judge popular trends by the same test, cover performance and, in the second edition, add a chapter on separating what matters from what does not.

Along the way the book flags trouble as red flags, short symptoms such as a shallow module or a vague name that tell you to stop and reconsider. All fourteen are in the cheat sheet at the bottom of this page.
idea: Complexity is anything that makes a system hard to understand or modify :: He judges a design by its symptoms. A small change touches many places, a reader must hold too much in mind, and some risks stay invisible until something breaks. The causes are dependencies and obscurity, so most of design is reducing both. :: complexity, change-amplification, cognitive-load, unknown-unknowns, dependency, obscurity
idea: Working code is not enough :: Tactical programming optimises for the next feature and leaves a trail of small compromises. Spending a modest, steady share of your time on design is cheaper over the life of a project than paying interest on shortcuts. :: tactical-programming, strategic-programming, technical-debt
idea: Modules should be deep :: The value of a module is the functionality it hides and the cost is the interface it exposes. The best modules offer a lot through a little. A system of many small classes that each do almost nothing, which he calls classitis, is harder to work with, not easier. :: deep-module, shallow-module, interface, abstraction
idea: Hide information, and notice when it leaks :: Each design decision should be owned by one module. If two modules both know a file format or a data layout, they are coupled even when no code shows it. Splitting code by the order operations happen is a common way to leak. :: information-hiding, information-leakage, temporal-decomposition
idea: Make interfaces somewhat general :: Designing for a slightly broader need than today's use usually produces a simpler and deeper interface than a special-purpose one, and it keeps special cases out of the core of the module. :: deep-module, interface, abstraction
idea: Pull complexity downwards :: When something has to be complicated, let the implementation absorb the complexity so that every caller gets an easier life. Configuration parameters are often a way of handing a decision to someone who knows less than you do. :: pull-complexity-downwards, interface
idea: Define errors out of existence :: Many exceptions come from definitions that turn ordinary situations into failures. Change the meaning of the operation so the awkward case has a sensible result and nothing needs handling. :: define-errors-out-of-existence
idea: Design it twice :: Even when you are sure of your first idea, sketch a second, very different one and compare. The comparison exposes trade-offs that a single design never shows, and it works at every level from modules to methods. :: design-it-twice
idea: Comments and names carry what the code cannot :: Comments should hold intent, units, invariants and reasons, never a repeat of the code. Names should be precise and consistent. Writing the interface comment before the implementation turns it into a design tool. :: obvious-code, consistency, mysterious-name
chapter: 1 | Introduction | Sets the thesis: the real limit on software is how much people can understand, so design is the work of managing complexity.
- The book treats the human mind, not the machine, as the scarce resource in software, and it judges every technique by whether it makes a system easier to hold in your head.
- It names two defences: make code simpler and more obvious, and encapsulate complexity so that nobody has to face all of it at once.
- Software can be reshaped after it exists, unlike a bridge, so design is never finished and stays part of daily work for the life of a system.
- The ideas come from a Stanford course in which students built a system, had their designs reviewed and then rebuilt it, which is why the advice leans on concrete warning signs.
chapter: 2 | The nature of complexity | Defines complexity by what it feels like to work in a system and traces it to two causes.
- Complexity is anything in a system's structure that makes it hard to understand or modify. It is measured by the pain of the people working in it, not by lines of code.
- Three symptoms show it: a small change needs edits in many places, a task demands too much knowledge in your head, and you cannot tell what you need to change or know. The last is the worst because it hides risk.
- Two causes sit underneath. Dependencies tie one piece of code to another, and obscurity hides what code does or why.
- It builds up from hundreds of tiny compromises rather than one big mistake, so the only defence is a habit of refusing small messes.
chapter: 3 | Working code isn't enough | Contrasts the tactical habit of getting features working fast with the strategic habit of treating design as the real product.
- A tactical programmer fixes the task in front of them with the quickest change. Each shortcut looks harmless, but each adds a little complexity that the next person pays for.
- The tactical tornado is the fast, prolific developer who leaves a trail of damage that slower colleagues spend their time cleaning up, and who is often praised for speed.
- Strategic work treats a good structure as the goal and working code as the by-product, spending a steady modest share of effort on design. The book puts that at roughly a tenth to a fifth of the time.
- The investment starts paying back within months, so this is not a case for designing everything up front. The point is never to let "I'll clean it up later" become the plan.
chapter: 4 | Modules should be deep | Introduces the central picture of the book: judge a module by how much it does for the user against how much it asks of them.
- Every module, whether a class, a function or a service, has an interface that says what users must know and an implementation that holds the work. Interfaces include informal rules such as call order and side effects, not just signatures.
- A deep module offers a lot of functionality through a small interface. A shallow one has an interface nearly as complicated as its body, so it removes little thinking from the caller.
- The Unix file calls are the model of depth: a handful of operations conceal caching, permissions and disk layout. Chains of tiny classes that must be wrapped together, which he calls classitis, are the opposite.
- An abstraction is a simplified view that leaves out unimportant details. It fails by including details that do not matter or by omitting ones that do.
chapter: 5 | Information hiding (and leakage) | Each design decision should live inside one module, and the main failure is knowledge that quietly spreads between modules.
- A module should own the knowledge of how it does its job: formats, algorithms, data layouts. Hiding that knowledge shrinks the interface and lets the inside change without touching the outside.
- Leakage happens when two modules depend on the same decision, for example two classes that each understand a file format. The worst kind is not visible in any interface.
- Temporal decomposition, where code is split by the order in which steps run (read, modify, write), is a common cause of leakage. Group code by the knowledge it uses, not by the timeline.
- Fixes include merging the leaking pieces, or pulling the shared knowledge into a new module that both of them use.
chapter: 6 | General-purpose modules are deeper | Shows that a somewhat general interface is usually simpler than a special-purpose one.
- Build functionality to cover today's need, but shape the interface so that it is not tied to that one use. This tends to produce fewer, more powerful methods.
- A text editor class with simple insert and delete operations is easier to build on than one with a method for every key press or screen feature.
- Useful checks: what is the simplest interface that covers every current need, how many situations will each method serve, and is the API easy to use for what I need right now?
- Special-case logic belongs in the layer above, such as the user interface, not inside the general mechanism, which keeps the core clean.
chapter: 7 | Different layer, different abstraction | Layers should each offer a new abstraction, and when neighbours look alike something is being wasted.
- If adjacent layers have almost the same interface, the extra layer adds code and cost without simplifying anything.
- A pass-through method only forwards its arguments to another method with a similar signature. It suggests that responsibilities are divided badly. The fix is to expose the lower class, move the work or merge them.
- Decorators and similar wrappers tend to be shallow, so consider putting the feature into the underlying class or doing without the wrapper.
- Pass-through variables, handed down many calls just to reach one place, are a related smell. A shared context object can help, though it has its own costs.
chapter: 8 | Pull complexity downwards | Make the implementer carry the difficulty so that every user gets an easy life.
- A module has many users and one author, so it is better for the author to take on complexity than to push it into every caller.
- Configuration parameters often just hand a hard decision to someone who knows less than the author does, so compute sensible defaults automatically wherever you can.
- Do not take it too far. Pull down only complexity that is closely tied to the module's own purpose and that will make many other pieces simpler.
chapter: 9 | Better together or better apart? | Gives tests for deciding when pieces of code should be joined and when they should be split.
- Combine code that shares information, that is always used together, that would simplify the interface or that removes duplication.
- Split when you can pull out a general-purpose piece with its own clean interface. Special-case code mixed into a general mechanism is a warning sign.
- Long methods are fine when they are simple and do one clear job. Splitting only helps when each part gets a clean abstraction, and conjoined methods that cannot be read separately are worse than one longer one.
- The second edition compares this view with Clean Code's advice to keep methods very short.
chapter: 10 | Define errors out of existence | Reduces the amount of exception handling by changing definitions so that fewer situations count as errors.
- Exception handling spreads complexity, since every caller has to think about every failure, so the best answer is for fewer things to be errors at all.
- Redefine the operation so the awkward case has a sensible result, such as a slice that returns whatever overlaps the range, or deleting a file by removing its name now and its contents later.
- Mask low-level errors inside the module (like retransmitting a lost packet), aggregate many errors into one handler near the top, or crash on faults nobody could recover from.
- Do not hide errors that callers genuinely need to know about. The approach is for ordinary cases, not dangerous ones.
chapter: 11 | Design it twice | Compare at least two quite different designs before committing to one.
- Even when you feel sure of the first idea, sketch a second approach that is radically different, then weigh interface, ease of use and performance.
- The comparison exposes trade-offs that a single design hides, and it often lets you combine the best parts of both.
- It pays off even when you keep your first idea, because now you know why. It costs hours and can save weeks.
- It applies at every scale, from a module's interface down to a single method, and to things beyond code such as papers or talks.
chapter: 12 | Why write comments? The four excuses | Answers the standard reasons programmers give for skipping comments.
- "Good code documents itself" fails because much that matters, such as intent, the abstraction a module offers and the reasons behind choices, cannot be expressed in code.
- "I have no time" and "comments go stale" are answered by process: write them as you design, keep them next to what they describe and check them in code review.
- "The comments I have seen are worthless" is an argument for learning to write good ones.
- Without comments, the only way to know what a method promises is to read its implementation, which means the interface stops being an abstraction at all.
chapter: 13 | Comments should describe things that aren't obvious from the code | Explains what a useful comment adds, at the levels of precision, intuition and interface.
- Do not restate the code. If a comment could be guessed from the next line it is noise.
- Lower-level comments add precision: units, valid ranges, whether null is allowed, who owns a resource, what invariant holds.
- Higher-level comments add intuition: the reason a block exists and the big picture, written in terms of what rather than how.
- Interface comments describe what a class or method promises, and implementation comments explain the how and why inside. Keep them separate, and write dependencies that span modules in one place people will find.
chapter: 14 | Choosing names | Names are a small abstraction and deserve the same care as interfaces.
- A good name is precise. It narrows the possibilities for what the thing is, instead of being a general word such as data or status.
- Use the same name for the same thing everywhere, and do not use that name for anything else.
- If you cannot think of a precise, simple name, the entity probably does too much and the design needs another look.
- Short names such as loop counters are fine when the scope is tiny. The longer a name lives, the more it has to say.
chapter: 15 | Write the comments first | Use comments as a design tool by writing them before the code.
- Write the class comment, then the interface comments and signatures with empty bodies, and only then fill in the implementation.
- If a clean, short comment is hard to write, the abstraction is probably wrong, and you find out while it is still cheap to change.
- The result is better comments, because they come from intent rather than from memory of the details, and a smoother design process.
- The cost is small, since you would be thinking about the interface anyway. Writing it down just makes the thinking visible.
chapter: 16 | Modifying existing code | Stay strategic when changing code that is already there.
- Resist the smallest possible patch. Ask what design you would have if you had known about this change from the start, and move toward it a step at a time.
- When you change code, update the nearby comments in the same edit, keep documentation next to what it describes and avoid copies in several places.
- Higher-level comments rarely go stale, so lean on those. Review the diff before each commit to catch documentation you forgot.
- Commit messages describe a change. The design knowledge belongs in the code and its comments.
chapter: 17 | Consistency | Doing similar things the same way lets readers rely on what they have already learned.
- Consistency covers names, coding style, interface shapes, design patterns and invariants. Each shared convention reduces what a reader must keep in mind.
- Document the conventions, enforce them with tools and reviews, and follow the local style when you join a project.
- Change a convention only with a real benefit and the energy to apply it everywhere. A half-converted codebase is worse than either version.
- Do not force consistency on things that really differ. Reusing a pattern for something that works differently misleads the reader.
chapter: 18 | Code should be obvious | Code is obvious when a reader's first guess about it is right.
- The test is how little thought a reader needs. Obvious code gives up its meaning in a quick read, and non-obvious code makes you hunt for context.
- Good names, consistency, sensible whitespace and comments help, and so does leaving things out.
- Common traps are event-driven control flow where handlers are called from nowhere, generic containers such as pairs that hide the meaning of their parts, and code that breaks the reader's expectations.
- If a reviewer says it is not obvious, it is not, so fix the code instead of arguing the point.
chapter: 19 | Software trends | Tests popular ideas against the book's principles and finds a mix of value and risk.
- Object-oriented programming: interface inheritance is useful, but implementation inheritance ties subclasses tightly to their parents, so prefer composition.
- Agile: short cycles and feedback are good, but a feature-by-feature mindset pushes teams toward tactical habits with little design.
- Unit tests are valuable, especially for refactoring. Test-driven development concentrates on features rather than design, which the author argues against.
- Design patterns help when they fit, but applying more patterns does not make a design better. Getters and setters expose internals and are usually shallow.
chapter: 20 | Designing for performance | Keep performance work simple, measured and focused on the critical path.
- Do not make designs complicated for speed you have not measured. Simple code often runs fast because it has fewer layers and special cases.
- Your intuition about where the time goes is unreliable, so measure before changing anything and again afterwards.
- When something is on the critical path, design for the minimum work it needs and strip out everything else around it.
- A worked example from the author's own storage system shows a faster design that also came out simpler.
chapter: 21 | Decide what matters | New in the second edition: good design separates what is important from what is not, and reduces how much has to matter.
- A system gets simpler when fewer decisions and details demand attention, so look for ways to remove them or give them defaults.
- Identify what is truly important, such as the common path and the key operations, and make those prominent and easy.
- Push unimportant details out of sight with defaults, general mechanisms and hidden decisions, so that most users never meet them.
chapter: 22 | Conclusion | Pulls the book into one message: complexity is the enemy and good design is a matter of practice.
- Design is a skill built from noticing symptoms, which is why the book names red flags and asks you to treat each as a prompt to stop and reconsider.
- The strategic approach feels slower for a while and then becomes faster, and it makes programming more enjoyable.
- No rule replaces judgment. The principles are tools for deciding, and you improve by comparing designs and reviewing your own.
apply: Audit one Godot script for symptoms :: Pick a script of a few hundred lines from your game and count how many places a likely change would touch, which lines you had to puzzle over and what could break silently. Write the three findings in a file named for the script.
apply: Write the interface comment first :: For your next new class, write its public methods as comments and stubs, with one usage example, before any body exists. Give that to an agent as the spec and see how much shorter your prompt becomes.
apply: Ask an agent for a depth review :: Ask it to rank the modules of your project from shallowest to deepest with a reason for each. Disagree with at least one ranking and explain why.
apply: Remove one error path :: Find a function that returns an error code for an ordinary case, such as removing an item that is not there, and redefine it so the case simply works.
sheettitle: The 14 red flags
sheetintro: Each is a symptom, not a verdict. When you spot one, stop and ask whether the design can be made simpler. Use the list as a review checklist for your own code and for anything an agent hands back.
sheet: Shallow module :: The interface is about as complicated as the work behind it, so callers learn a lot and gain little.
sheet: Information leakage :: One design decision shows up in more than one module, so a change to it must be made in several places.
sheet: Temporal decomposition :: Code is split by when steps happen instead of by what knowledge they share.
sheet: Overexposure :: The API for a common feature forces callers to learn about rarely used features.
sheet: Pass-through method :: A method does almost nothing except hand its arguments to another with a similar signature.
sheet: Repetition :: Nearly the same code appears in many places, which hints that an abstraction is missing.
sheet: Special-general mixture :: A general-purpose mechanism contains code that exists only for one particular use.
sheet: Conjoined methods :: You cannot understand one method without reading the other, so the split is not real.
sheet: Comment repeats code :: The comment says nothing that the code beside it does not already say.
sheet: Implementation documentation contaminates interface :: An interface comment describes internals that callers should not need to know.
sheet: Vague name :: The name is so general that it hardly says what the thing is or does.
sheet: Hard to pick name :: If the right name will not come, the entity is probably muddled or doing two jobs.
sheet: Hard to describe :: A complete comment turns out long and awkward, which signals an unclear abstraction.
sheet: Nonobvious code :: A reader cannot work out what the code does, or why, from a quick read.
lessons: d-complexity, d-strategic, d-deep-modules, d-info-hiding, d-readable, d-defensive, a-architecture, h-taste
read: url:Author page for the book=https://web.stanford.edu/~ouster/cgi-bin/aposd.php; url:Software design book page (Ousterhout)=https://web.stanford.edu/~ouster/cgi-bin/book.php
