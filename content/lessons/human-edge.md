# kind: lessons
# track: human-edge

@ h-framing
name: Framing the problem
level: 1
summary: AI is strongest when the problem is already well defined and weakest when nobody has said what good means. Framing is the human work of finding the real problem behind a request, asking who it is for and what would count as success, and writing it down so other people can challenge it.

Practise by restating a feature request twice, once as a problem and once as a test. If you cannot do both, you are not ready to delegate it.
outcomes: Restate a vague request as a problem, a user and a success test; Ask discovery questions that expose hidden requirements; Recognize when domain knowledge, not code, is the missing piece
terms: problem-framing, requirements-discovery, domain-knowledge, trade-off-thinking
read: book:pragprog

@ h-debugging
name: Debugging like a scientist
level: 2
summary: Agents are good at guessing a fix and poor at knowing why a bug happens. A human who can form a hypothesis, build a minimal reproduction and bisect to the cause is still the fastest route to the truth.

Make the bug small, make it repeatable, then change one thing at a time. Explaining the problem aloud to a rubber duck, or to an agent that is only allowed to ask questions, often finds the bug before the experiment does.
outcomes: Build a minimal reproduction from a large failing project; Use git bisect to find the commit that introduced a bug; Write down a hypothesis, the experiment that would disprove it and the result
prereq: h-framing
terms: hypothesis-driven-debugging, minimal-reproduction, bisection, rubber-duck-debugging, observability
read: book:pragprog; url:git bisect documentation=https://git-scm.com/docs/git-bisect
challenge: ch-bisect-bug

@ h-reading
name: Reading code and reviewing AI output
level: 2
summary: You will read far more code than you write. Reading is a skill with technique: start from an entry point, follow one path, trust names less than behavior and use the debugger or logging to test your mental model.

Reviewing agent output adds a trap. The code looks fluent and consistent, so errors hide in assumptions, missing edge cases and quiet coupling. Comprehension debt and skill atrophy are what you pay when you merge what you do not understand.
outcomes: Trace a feature through an unfamiliar codebase in thirty minutes; Review a diff with a checklist for assumptions, edge cases and coupling; Notice when you are approving code you do not understand
prereq: h-framing
terms: code-reading, comprehension-debt, skill-atrophy, verification-gap, cognitive-load
read: book:legacy; book:aposd
challenge: ch-review-ai-diff

@ h-verify
name: Verifying what the model tells you
level: 2
summary: Models write confident code against APIs that changed years ago. Version drift is the gap between what the model learned and the version you actually run: Godot 3 syntax in a Godot 4 project, a Blender call that was renamed, a library that no longer exists.

The habit is to check against the primary source: the engine's class reference, the changelog, the compiler. Point the agent at the documentation for your version, ask it to cite the page it used and run the code instead of trusting the explanation.
outcomes: Spot Godot 3 patterns in generated GDScript; Check an API against the class reference for your engine version; Give an agent the right documentation instead of correcting it repeatedly
prereq: h-reading
terms: version-drift, hallucination, verification-gap, sycophancy, blender-python-api
read: godot:getting_started/introduction/learning_new_features|Learning new features
challenge: ch-version-drift

@ h-playtest
name: Seeing and feeling what code cannot tell you
level: 2
summary: Some truths only appear when a person plays. A character can pass every test and still feel sluggish, a shader can compile and look wrong, an animation can match the spec and read badly. This is the visual feedback gap: an agent cannot see or feel the result unless you close the loop for it.

Playtesting means watching someone else play without helping, noting where they hesitate and treating confusion as your bug. Pair it with screenshots, captured clips and numeric telemetry so the next agent run has something concrete to work from.
outcomes: Run a silent playtest and record where players hesitate; Capture a screenshot or clip as feedback for an agent working on visuals; Turn it feels off into a measurable tuning target
prereq: h-framing
terms: playtesting, visual-feedback-gap, game-feel, feedback-loop, telegraphing
read: book:gamefeel
challenge: ch-playtest-session

@ h-taste
name: Taste and design stamina
level: 3
summary: Taste is the trained ability to feel that a design is better before you can prove it. It comes from reading great code, building things that live long enough to hurt you and having the patience to keep improving a design after the first version works.

Models can produce many plausible designs, but choosing between them depends on trade-offs specific to your project: team, deadline, genre, hardware. Design stamina is staying with the problem long enough to find the simpler shape.
outcomes: Compare two working designs and argue for one in terms of trade-offs; Predict the second-order effects of a design choice a year later; Keep a short log of designs you admire and why
prereq: h-reading, d-deep-modules
terms: taste, design-stamina, trade-off-thinking, second-order-effects, accountability
read: book:aposd; book:pragprog

@ h-production
name: Production reality: observability and security
level: 3
summary: Code that runs on your machine tells you little about code in players' hands. Observability, meaning logs, metrics and traces you can query, is how you learn what actually happened. Threat modeling asks who could abuse the system and how, before they do.

Agents have no stake in your reputation. You carry the accountability for crashes, data loss and exploited cheats, so these are the places to slow down and apply your own judgment.
outcomes: Add structured logs and a few counters that answer a real question; Sketch a threat model for a save file or an online leaderboard; Decide which parts of a project you will never delegate unreviewed
prereq: h-debugging
terms: observability, threat-modeling, accountability, serialization, determinism
read: url:OWASP threat modeling=https://community.owasp.org/Threat_Modeling; wiki:Threat_model
