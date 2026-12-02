# kind: book

@ pragprog
title: The Pragmatic Programmer
author: David Thomas and Andrew Hunt
year: 1999
edition: 20th anniversary edition, 2019
pitch: A collection of short topics, 53 in the second edition, on the working habits of effective programmers. They cover attitude, tools, design, defensive coding, testing and teamwork, and each one ends with exercises. The book also gathers its advice into a hundred numbered tips you can scan.

The second edition rewrote much of the first for a world of version control, concurrency and continuous delivery, but the tone is the same: practical, humorous and focused on what you can do tomorrow.
why: Ousterhout is about structure and this book is about conduct. Its habits become the human's side of the bargain in AI-assisted work: you stay responsible for what ships, you keep feedback loops short, you do not program by coincidence, and you fire a thin tracer through the system before you build the rest.

Many of its ideas have become the default advice for working with agents, such as keeping decisions reversible and treating a prototype as something you throw away.
brief: This is a book of short, self-contained topics about how effective programmers behave from day to day. It starts with attitude: you own your work and your career, you fix small decay before it spreads, you keep learning and you communicate clearly. It then moves through design habits, the basic tools, defensive coding, flexible architecture, concurrency, the moment-to-moment craft of coding and finally the people side of projects.

Two threads hold it together. The first is that software is soft, so code has to stay easy to change, which is why the book keeps returning to duplication, independence between parts and reversible decisions. The second is feedback: small steps, thin end-to-end slices, tests, assertions and the willingness to stop the moment something is wrong. The hundred numbered tips are the memorable summary, but the topics explain why each one works.

Chapters group the 53 topics, and each chapter note below says which topics it covers.
idea: Take responsibility :: Care about the result and your craft. When something goes wrong, bring options instead of excuses, and fix broken windows before the neglect spreads. :: broken-windows, accountability
idea: Software entropy and good-enough software :: Disorder grows unless you fight it a little every day. At the same time, perfection is not the goal, and quality is something you agree with the people who will use the software. :: broken-windows, technical-debt, good-enough-software
idea: Do not repeat knowledge :: DRY is about knowledge, not text. Every fact should have one authoritative home, and two functions that look alike may be fine if they encode different facts. :: dry-principle
idea: Keep parts orthogonal and decisions reversible :: Independent components make changes local, and assuming that any decision may need to change leads you to hide it behind a boundary. :: orthogonality, reversibility, coupling
idea: Tracer bullets and prototypes :: Tracer code is a thin but real path through all layers that you keep and grow. A prototype is a disposable experiment to answer one question. Knowing which you are building avoids a prototype that quietly becomes the product. :: tracer-bullet, prototype
idea: Crash early, assert and use contracts :: State what a function requires and promises, check the things that should be impossible and let a broken program stop where the fault is instead of limping on. :: design-by-contract, assertive-programming
idea: Do not program by coincidence :: If you cannot say why something works, you cannot say when it will stop. Understand the code you rely on and test your assumptions. This is the same discipline you need when reviewing code an agent wrote. :: comprehension-debt, verification-gap
idea: Debug as problem solving :: Reproduce the failure, do not panic, form a hypothesis, test it and look for the cause in your code before blaming the compiler. Explain the problem aloud when you are stuck. :: hypothesis-driven-debugging, rubber-duck-debugging, bisection, minimal-reproduction
idea: Dig for requirements :: Requirements are rarely handed over complete. They are found by asking why, working with users and writing them down as problems, not solutions. :: requirements-discovery, problem-framing, domain-knowledge
chapter: 1 | A Pragmatic Philosophy | Attitude first: ownership, honesty about problems, fighting decay, good-enough quality, continuous learning and clear communication. Topics 1 to 7.
- Topic 1, It's your life: your career is yours to shape. If you dislike the situation you can change it or change yourself, and complaining is not a plan.
- Topic 2, The cat ate my source code: take responsibility. When something goes wrong, bring options and a fix rather than excuses.
- Topic 3, Software entropy: neglect invites more neglect. One unrepaired broken window in the code teaches everyone that decay is acceptable, so fix or board up problems early.
- Topic 4, Stone soup and boiled frogs: start something small and let others join in, and keep an eye on the big picture so slow, gradual damage does not creep past you.
- Topic 5, Good-enough software: quality is a requirement you agree with users, not something to maximise without limit. Know when to stop polishing.
- Topics 6 and 7, Your knowledge portfolio and Communicate: invest in learning on a regular schedule, like a diversified portfolio, and remember that an idea nobody understands is worth little, so know your audience.
chapter: 2 | A Pragmatic Approach | Core design habits: make change easy, give each fact one home, keep parts independent and decisions reversible, and learn early with tracers and prototypes. Topics 8 to 15.
- Topic 8, The essence of good design: good design is design that is easy to change, so ask of each decision whether it makes later change easier.
- Topic 9, DRY: every piece of knowledge should have one authoritative home. It covers docs, schemas and data as well as code, and the harm is duplicated knowledge, not repeated text.
- Topic 10, Orthogonality: keep components independent so a change in one does not ripple into others. A quick test is how many modules would be affected if one requirement changed.
- Topic 11, Reversibility: there are no final decisions, so hide vendors, databases and platforms behind boundaries and keep your options open.
- Topics 12 and 13, Tracer bullets and Prototypes and post-it notes: a tracer is a thin working path through every layer that you keep and grow. A prototype is a disposable experiment aimed at one risk, and you throw it away.
- Topics 14 and 15, Domain languages and Estimating: let code and configuration speak the vocabulary of the problem, and build the habit of estimating with ranges and revising against real progress.
chapter: 3 | The Basic Tools | The craftsperson's kit: text, shell, editor, version control, debugging and notes. Topics 16 to 22.
- Topic 16, The power of plain text: knowledge stored as plain text outlives programs, works with every tool and is easy to compare and search.
- Topics 17 and 18, Shell games and Power editing: the command line composes and automates what point-and-click cannot, and fluent editing removes friction between thought and text.
- Topic 19, Version control: put everything in it, not just source, and treat it as the base for builds, deployment and team workflow.
- Topic 20, Debugging: fix the problem, not the blame. Stay calm, reproduce, form a hypothesis, narrow it down by bisecting, logging or explaining it aloud to a rubber duck, and suspect your own code before the library's.
- Topics 21 and 22, Text manipulation and Engineering daybooks: learn a scripting language for chores, and keep a running notebook of what you tried and expected, which helps with decisions and with debugging.
chapter: 4 | Pragmatic Paranoia | You cannot write perfect code, so build in defences and fail loudly. Topics 23 to 27.
- Topic 23, Design by contract: state what a routine requires, what it guarantees and what always holds, and be strict in what you accept.
- Topic 24, Dead programs tell no lies: when something impossible happens, stop. A crashed program does less damage than one that carries on with bad data.
- Topic 25, Assertive programming: use assertions for things that should never happen, and never as a replacement for handling real errors.
- Topic 26, How to balance resources: whoever acquires a resource should release it, in reverse order. Use the language's scoping features so cleanup cannot be forgotten.
- Topic 27, Don't outrun your headlights: take steps no bigger than your feedback can cover. If you cannot see the result of a step, it is too big.
chapter: 5 | Bend, or Break | Code must flex as requirements move: decouple, react to events, shape programs as data pipelines, prefer composition and keep settings external. Topics 28 to 32.
- Topic 28, Decoupling: tell objects what to do instead of reaching into them, avoid long call chains and shared globals, and keep the coupling between modules thin.
- Topic 29, Juggling the real world: model workflows as events, state machines, publish and subscribe, or streams, instead of sprawling conditionals.
- Topic 30, Transforming programming: think of a program as input flowing through a series of transformations, which keeps state small and steps easy to test.
- Topic 31, Inheritance tax: inheritance couples the child to the parent, so reach for interfaces, delegation or mixins to share behavior instead.
- Topic 32, Configuration: keep what varies between environments outside the code, and make it possible to change without rebuilding.
chapter: 6 | Concurrency | Real programs do several things at once, so design for it and avoid shared mutable state. Topics 33 to 36.
- Topic 33, Breaking temporal coupling: find ordering you do not actually need, often by drawing the workflow, and free those steps to run together.
- Topic 34, Shared state is incorrect state: unsynchronised access to shared data corrupts it, and random failures are often a race. Give each shared resource a single owner and make updates atomic.
- Topic 35, Actors and processes: independent units with private state that talk only by messages, handling one at a time, avoid most locking problems.
- Topic 36, Blackboards: independent workers post and read facts on a shared board, which decouples who produces from who consumes.
chapter: 7 | While You Are Coding | The moment-to-moment craft: judgment, understanding, speed, change, tests, safety and names. Topics 37 to 44.
- Topic 37, Listen to your lizard brain: unease about a design is data. Pause, step back and look for what bothers you before pressing on.
- Topic 38, Programming by coincidence: code that works for reasons you cannot state will fail for reasons you cannot predict, so know why it works and test your assumptions.
- Topic 39, Algorithm speed: estimate how cost grows with input size and measure with realistic data.
- Topic 40, Refactoring: code is grown, not built. Restructure early and often, in small steps with tests, separate from feature work.
- Topics 41 and 42, Test to code and Property-based testing: tests give design feedback as well as safety, and stating properties that must always hold lets a generator find the cases you did not think of.
- Topic 43, Stay safe out there: security is part of coding. Keep attack surfaces small, grant least privilege, choose safe defaults, encrypt sensitive data, apply updates and avoid inventing your own cryptography.
- Topic 44, Naming things: good names reveal intent and speak the domain's language. If naming is hard, the abstraction is probably wrong.
chapter: 8 | Before the Project | Get the right start: dig out requirements, break through apparent impossibilities, work with others and stay agile. Topics 45 to 48.
- Topic 45, The requirements pit: requirements are rarely given, they are dug out by asking why and working with users. State them as problems to solve, not as solutions, and keep a shared glossary.
- Topic 46, Solving impossible puzzles: when stuck, list the real constraints and question the assumed ones. Often the box is not where you thought.
- Topic 47, Working together: pairing and mob programming spread knowledge and catch mistakes, so treat collaboration as a working method.
- Topic 48, The essence of agility: agility is a loop, not a brand. Find where you are, take a small step toward where you want to be, check the result, adjust and repeat.
chapter: 9 | Pragmatic Projects | Scale the same habits up to teams: no broken windows, no cargo cults, automation and pride. Topics 49 to 53.
- Topic 49, Pragmatic teams: the principles that apply to individuals apply to teams, including DRY, orthogonality, automation and speaking to the outside world.
- Topic 50, Coconuts don't cut it: copying another company's ritual without its reasons is cargo cult thinking, so find what works for your team and adapt it.
- Topic 51, Pragmatic starter kit: three legs hold a project up, which are version control, regular automated testing and full automation of builds and releases.
- Topic 52, Delight your users: understand what users and the business are trying to achieve and aim past the feature list.
- Topic 53, Pride and prejudice: take pride in your work and put your name on it, with the humility to respect other people's.
apply: Keep a broken-windows list :: Write down the five things in your game that you know are wrong and are too small to fix today. Fix one at the start of each work session before you begin the new feature.
apply: Build a tracer for your next system :: Before building a whole inventory or dialogue system, make the thinnest path that touches input, logic, display and saving for one item, and keep it running while you grow it.
apply: Add assertions at one boundary :: Pick a module with several callers and assert its inputs and invariants at the entry. Run the game and see what you learn about how it is really used.
apply: Keep an engineering daybook :: Write a few lines a day on what you tried, what you expected and what happened. It is the cheapest debugging and learning tool in the book, and a useful context to hand an agent.
sheettitle: Habits at a glance
sheetintro: The book's hundred tips boil down to a short set of habits. Use this as a pre-flight check before a risky change, or as a rubric when you review what an agent has done.
sheet: Easier to change :: Test every design choice by asking whether it makes the next change easier or harder.
sheet: DRY :: One authoritative home for each piece of knowledge. Copies of text are fine, copies of facts are not.
sheet: Orthogonality :: Change one thing and only one thing should move.
sheet: Reversibility :: Assume today's database, vendor or engine will change and put a boundary around it.
sheet: Tracer bullet :: A thin end-to-end path that you keep and grow, used to get early feedback.
sheet: Prototype :: A throwaway experiment for one question. Label it so it never quietly becomes the product.
sheet: Broken window :: Fix small decay at once, or mark it visibly, before it licenses more.
sheet: Good enough :: Agree the quality bar with the users, then stop.
sheet: Crash early :: Stop at the first impossible state rather than limp on with bad data.
sheet: Assertions :: Check what must never happen. Do not use them to handle ordinary errors.
sheet: Contracts :: Spell out what a routine needs, what it promises and what stays true.
sheet: Balance resources :: Release what you acquire, in reverse order, in the same place you acquired it.
sheet: Headlights :: Never take a step larger than your feedback can verify.
sheet: Temporal coupling :: Hunt for ordering you do not need and let those steps run in parallel.
sheet: No coincidence :: Do not rely on code that works for reasons you cannot explain.
sheet: Property-based tests :: State what must always hold and let a generator hunt for counter-examples.
sheet: Starter kit :: Version control, automated tests, and automated build and release.
lessons: d-pragmatic, d-defensive, d-strategic, h-debugging, h-framing, a-vertical-slices
read: url:Publisher page and contents=https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/
