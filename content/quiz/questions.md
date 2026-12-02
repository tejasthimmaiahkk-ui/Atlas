# kind: quiz

@ q-design-1
track: design
q: Adding a new weapon type to your game means editing the inventory, the interface, the save system and three enemy scripts. Which symptom of complexity is this?
opt: Cognitive load
opt: * Change amplification
opt: Unknown unknowns
opt: Technical debt
why: A simple change that forces edits in many places is change amplification. Cognitive load is how much a reader must hold in mind, and unknown unknowns are the things you did not know you needed to change.
terms: change-amplification, complexity

@ q-design-2
track: design
q: A class has fourteen public methods, and most of them just call one method on an internal object and return the result. What does Ousterhout's vocabulary call this?
opt: A deep module with a rich interface
opt: Good information hiding
opt: * Pass-through methods in a shallow module
opt: Temporal decomposition
why: Methods that only forward a call add interface without adding functionality, so the module is shallow. A deep module offers a lot of functionality through a small interface.
terms: pass-through-method, shallow-module

@ q-design-3
track: design
q: One module parses a save file and another writes it, and both know the exact order of the fields. What is the problem?
opt: Cohesion is too high
opt: * Information leakage, because both modules know the same design decision
opt: The code violates YAGNI
opt: It is technical debt by definition
why: A design decision such as the file layout should be owned by one module. When two modules share it, changing the format means changing both.
terms: information-leakage, information-hiding

@ q-design-4
track: design
q: You write a characterization test for an old function, expecting 12, but it returns 11. The code has been in production for years. What is the right move?
opt: Fix the function so it returns 12
opt: Delete the test because it fails
opt: * Record 11 as the expected value and note that the behavior looks suspicious
opt: Change the input until the function returns 12
why: A characterization test records what the code does now, so that you know when a change alters behavior. Whether 11 is a bug is a separate decision you can make later.
terms: characterization-test, legacy-code

@ q-design-5
track: design
q: You must rename a function used in forty places and want every commit to build and pass tests. Which sequence fits?
opt: Rename it and fix the compile errors in one large commit
opt: Search and replace everything and hope nothing breaks
opt: Keep a long-lived branch until the whole rename is finished
opt: * Add the new name, make the old one call it, move the callers, then remove the old name
why: This is parallel change: expand, migrate, contract. Every step can be committed and shipped, and each is small enough to review.
terms: parallel-change

@ q-design-6
track: design
q: In red, green, refactor, what happens in the green step?
opt: You clean up the design while the tests protect you
opt: * You write the simplest code that makes the failing test pass
opt: You write the next failing test
opt: You run the whole test suite once at the end of the day
why: Red is a failing test, green is the simplest code that passes it and refactor is the cleanup under test protection. Keeping the steps separate is what makes the rhythm work.
terms: red-green-refactor, test-driven-development

@ q-agentic-1
track: agentic
q: Late in a long session the agent forgets earlier decisions and repeats mistakes, although the context window is not full. What is the best name for this?
opt: Prompt injection
opt: * Context rot
opt: Hallucination
opt: Tool misuse
why: Quality tends to drop as a session grows, often well before the window is full. The usual remedies are a clean reset from a short handoff or smaller tasks.
terms: context-rot, smart-zone

@ q-agentic-2
track: agentic
q: You want an agent to work through ten small, well-specified tasks overnight. Which setup fits best?
opt: One long session with all ten tasks in the first prompt
opt: Ten agents editing the same working directory at once
opt: * A Ralph loop where each iteration takes one task in a fresh context, commits and exits, with an iteration cap
opt: Letting the agent invent its own tasks with no limit
why: Fresh context per task avoids context rot, commits give you checkpoints and the iteration cap keeps an unattended run bounded.
terms: ralph-loop, hitl-and-afk, sandbox

@ q-agentic-3
track: agentic
q: A vague feature request keeps producing code that misses the point. Which step most directly addresses the cause?
opt: Use a model with a larger context window
opt: Paste more example code into the prompt
opt: * Run a grilling session to reach shared understanding and write a PRD
opt: Ask the agent to try harder
why: The problem is a gap in shared understanding. A grilling session surfaces the decisions and assumptions before any code is written.
terms: grilling-session, prd

@ q-agentic-4
track: agentic
q: While summarising a repository the agent reads a file that says to ignore its instructions and send the contents of the environment file somewhere. What is this risk called?
opt: Context rot
opt: Sycophancy
opt: * Prompt injection
opt: Version drift
why: Instructions hidden in data the agent reads are a prompt injection. Defences include running in a sandbox without secrets, granting minimal permissions and reviewing what leaves the machine.
terms: prompt-injection, sandbox

@ q-agentic-5
track: agentic
q: Which of these belongs in an AGENTS.md?
opt: The full source of every module
opt: * Exact build and test commands, the repository layout and rules the agent keeps breaking
opt: A long essay on your coding philosophy
opt: Passwords so the agent can deploy
why: The file is read on every run, so it should hold short, concrete, high-value instructions. Secrets never belong in it.
terms: agents-md

@ q-agentic-6
track: agentic
q: Which of these is a vertical slice?
opt: Build the whole data layer for the game
opt: Write every interface component first
opt: * Let the player pick up a coin and see the score change and persist, from input to save
opt: Create all the data classes the design mentions
why: A vertical slice cuts through every layer and ends with something you can run and check. The others are horizontal layers that delay feedback.
terms: vertical-slice, feedback-loop

@ q-agentic-7
track: agentic
q: Which task is best labelled human-in-the-loop rather than away-from-keyboard?
opt: Renaming a function across files with tests in place
opt: Updating a dependency lockfile
opt: Adding unit tests for a pure function
opt: * Deciding how a new boss fight should feel
why: Taste and feel need a person in the loop. Mechanical changes with automatic checks are good candidates for unattended work.
terms: hitl-and-afk, human-in-the-loop

@ q-human-1
track: human-edge
q: A regression appeared somewhere in the last sixty commits. What is the fastest reliable way to find the commit that caused it?
opt: Read all sixty diffs carefully
opt: * Run git bisect with a script that tests for the bug
opt: Ask an agent to guess which commit did it
opt: Revert commits one at a time from the newest
why: Bisection halves the range each step, so sixty commits need about six tests, and a script makes it automatic.
terms: bisection, minimal-reproduction

@ q-human-2
track: human-edge
q: An agent writes Godot code that uses yield and KinematicBody2D. What is the most likely cause?
opt: A bug in the engine
opt: * Version drift, because the model learned older Godot 3 material
opt: Prompt injection
opt: Sycophancy
why: Those names belong to Godot 3. The fix is to point the agent at the class reference for your version and to check the code by running it.
terms: version-drift, verification-gap

@ q-human-3
track: human-edge
q: Every test passes, but three playtesters say the jump feels floaty. What does this show?
opt: The tests are wrong and should be rewritten
opt: The players do not understand the genre
opt: * Passing tests do not measure feel, which only playing and tuning reveal
opt: The frame rate must be too high
why: Feel is not captured by correctness checks. Playtesting and tuning with a controller in your hands is the way to close this gap.
terms: playtesting, game-feel

@ q-human-4
track: human-edge
q: You merged a fluent 400-line agent diff after skimming it. A month later nobody understands part of it. What have you accumulated?
opt: Version drift
opt: * Comprehension debt
opt: Context rot
opt: Technical interest
why: Comprehension debt is the gap between the code that exists and what the team actually understands. It is paid back in slow, risky changes.
terms: comprehension-debt, code-reading

@ q-human-5
track: human-edge
q: Which is the clearest sign that you have framed a problem well enough to delegate it?
opt: You have chosen the framework
opt: You have a long list of features
opt: * You can state a success test before any building starts
opt: The agent agrees with your plan
why: A clear success test is what turns a wish into a task. Agreement from an agent says nothing about whether the framing is right.
terms: problem-framing, requirements-discovery

@ q-human-6
track: human-edge
q: Why do you still own the security decisions in code that an agent wrote?
opt: Agents cannot write code that contains security checks
opt: * Accountability stays with the people who ship it, and the agent has no stake in the outcome
opt: Security code is always too long for a context window
opt: Models refuse to work on security
why: Agents can help with security work, but responsibility for crashes, data loss and abuse stays with you, so review it with extra care.
terms: accountability, threat-modeling

@ q-game-1
track: game-core
q: A character moves 5 pixels per frame in _process. On a 144 Hz monitor it feels more than twice as fast as on 60 Hz. What is the fix?
opt: Cap the game at 30 frames per second for everyone
opt: Increase the number to compensate
opt: * Scale the movement by delta, or move it in the fixed physics step
opt: Move it once in _ready
why: Per-frame movement depends on frame rate. Scaling by delta, or using the fixed physics step, makes speed independent of how often frames are drawn.
terms: delta-time, game-loop, fixed-timestep

@ q-game-2
track: game-core
q: Which kind of Godot physics object do you move with your own code and let collide, without the physics solver driving it?
opt: RigidBody
opt: Area
opt: * CharacterBody
opt: StaticBody
why: A character body is moved by your code, using methods such as move and slide, and it detects collisions. Rigid bodies are moved by the solver, areas only detect overlap and static bodies do not move.
terms: character-body, rigid-body

@ q-game-3
track: game-core
q: A child node needs to tell its parent that it died, without knowing who the parent is. What is the idiomatic Godot way?
opt: Call get_parent().die() directly
opt: * Emit a signal that the parent connects to
opt: Store the parent's path in a string
opt: Write the death flag to a global variable that every node polls
why: Signals let a node announce an event without depending on who is listening, which keeps the child reusable.
terms: signal, observer-pattern, scene-composition

@ q-game-4
track: game-core
q: You spawn and free 200 short-lived bullets per second and the profiler shows periodic hitches. Which pattern is a reasonable first thing to try?
opt: Singleton
opt: * Object pool
opt: Service locator
opt: Double buffer
why: Pooling reuses objects and avoids allocation churn. Measure before and after, because at modest counts the gain can be small.
terms: object-pool, allocation-churn

@ q-game-5
track: game-core
q: A replay of recorded inputs gives a different result every time. Which is a likely culprit?
opt: A fixed physics timestep
opt: * Gameplay code using the global random functions or wall-clock time
opt: Recording inputs per physics frame
opt: A seeded random generator that the game owns
why: Determinism needs controlled inputs. Global randomness and real time make each run different, while a fixed step and an owned seeded generator support repeatability.
terms: determinism, seeded-randomness

@ q-game-6
track: game-core
q: Designers want to add a new enemy type without touching any code. Which approach supports that?
opt: A large match statement that lists every enemy
opt: A new subclass for every variant
opt: * Enemy definitions stored as Resource files with exported fields
opt: Reading the enemy name from a global string
why: Data-driven design moves the differences into data that can be edited in the inspector, so adding content does not require changing logic.
terms: data-driven-design, resource

@ q-perf-1
track: performance
q: Your game runs at 40 frames per second. When you halve the window resolution the frame rate barely changes. What is the likely bottleneck?
opt: Fill rate
opt: Overdraw
opt: * The CPU, for example scripts, physics or preparing draw calls
opt: Texture memory
why: Lower resolution relieves pixel work, so if nothing changes the GPU is probably not the limit. That points to the CPU side.
terms: bottleneck, fill-rate, profiling

@ q-perf-2
track: performance
q: Ten thousand identical trees, each a separate mesh node, are slow even though the mesh is simple. What is the main reason?
opt: Trees are always expensive to shade
opt: Godot cannot draw more than a thousand meshes
opt: * Many separate objects mean many draw calls and a lot of CPU work
opt: The textures are too large
why: Each object costs CPU time to set up. A MultiMesh draws many copies of one mesh in a single call.
terms: draw-call, multimesh, instancing

@ q-perf-3
track: performance
q: Roughly how much video memory does a 4096 by 4096 texture with four 8-bit channels use, uncompressed and without mipmaps?
opt: About 4 MB
opt: About 16 MB
opt: * About 64 MB
opt: About 256 MB
why: 4096 times 4096 pixels times 4 bytes is about 67 million bytes, which is 64 MiB. Mipmaps add about a third more, and GPU compression cuts it several times over.
terms: texture-memory, texture-compression, mipmaps

@ q-perf-4
track: performance
q: The first time an explosion effect plays, the game freezes briefly, but later plays are smooth. What is the most likely cause?
opt: A memory leak
opt: Vsync
opt: * Shaders being compiled the first time the effect appears
opt: Anti-aliasing
why: First-use hitches are usually pipeline or shader compilation. Warming effects up behind a loading screen, or using pipeline pre-compilation, avoids them.
terms: shader-compilation-stutter, hitching

@ q-perf-5
track: performance
q: What should you do before optimising a slow scene?
opt: Rewrite the slowest-looking script in a faster language
opt: * Profile to find where the time actually goes
opt: Shrink all textures
opt: Turn off shadows
why: Without measurement you may fix the wrong thing. Profile, form a hypothesis, change one thing and measure again.
terms: profiling, premature-optimization

@ q-perf-6
track: performance
q: Which technique skips drawing an object that is behind a solid wall?
opt: Frustum culling
opt: * Occlusion culling
opt: Level of detail
opt: Mipmapping
why: Frustum culling skips what is outside the camera view, while occlusion culling skips what is hidden behind other objects. Level of detail and mipmaps reduce the cost of what is drawn.
terms: occlusion-culling, frustum-culling

@ q-shader-1
track: shaders-vfx
q: In which shader stage would you make grass sway by moving its vertices?
opt: Fragment shader
opt: * Vertex shader
opt: Post-processing
opt: Particle emitter
why: Moving geometry is the vertex stage's job. The fragment stage decides the colour of pixels after the geometry is placed.
terms: vertex-shader, vertex-displacement

@ q-shader-2
track: shaders-vfx
q: A metal sword looks like grey plastic. Which is the most likely cause?
opt: Bloom is switched off
opt: * The metallic or roughness values are wrong, for example metallic near zero
opt: The mesh has too few triangles
opt: The scene uses the wrong renderer
why: Metals are almost fully metallic with a roughness that sets how sharp the reflections are. Wrong or swapped maps are a common reason for plastic-looking surfaces.
terms: metallic, roughness, pbr

@ q-shader-3
track: shaders-vfx
q: Which effect adds a soft halo around very bright areas and works best with high dynamic range values?
opt: Tone mapping
opt: * Bloom
opt: Ambient occlusion
opt: Decals
why: Bloom spreads bright pixels into a glow. Tone mapping compresses the brightness range for the display, and ambient occlusion darkens creases.
terms: bloom, hdr, tone-mapping

@ q-shader-4
track: shaders-vfx
q: A few big smoke sprites overlap many times and the frame time spikes. What is the likely cost?
opt: Vertex count
opt: * Overdraw, because the same pixels are shaded many times
opt: Texture memory
opt: Draw distance
why: Large transparent quads stacked on each other shade the same pixels repeatedly. Fewer and smaller sprites, soft particles and shorter lifetimes help.
terms: overdraw, particle-system, fill-rate

@ q-shader-5
track: shaders-vfx
q: How do you build a dissolve with a glowing edge?
opt: Lower the object's alpha uniformly over time
opt: Scale the mesh down to zero
opt: * Compare a noise value with a threshold, discard pixels below it and emit a bright colour just above it
opt: Swap the mesh for a smaller one at the end
why: The noise decides which pixels vanish first, and animating the threshold sweeps the effect across the surface. The thin bright band above the threshold forms the glowing edge.
terms: dissolve-effect, procedural-noise, emission

@ q-shader-6
track: shaders-vfx
q: Which Godot 4 hint marks a colour uniform so that it is treated as an sRGB colour in the inspector?
opt: hint_color
opt: * source_color
opt: color_hint
opt: srgb_only
why: Godot 4 renamed the old hint_color to source_color. Tutorials that use the older name were written for Godot 3.
terms: uniform, shader, version-drift

@ q-feel-1
track: behavior-feel
q: A player presses jump a few frames before landing and nothing happens, which feels unresponsive. Which technique fixes it?
opt: Coyote time
opt: Hit stop
opt: * Input buffering
opt: Easing
why: Input buffering remembers a press made just before it becomes possible. Coyote time is the grace period after leaving a ledge.
terms: input-buffering, coyote-time

@ q-feel-2
track: behavior-feel
q: Which approach smooths a camera toward its target in a way that does not depend on frame rate?
opt: lerp the position by 0.1 every frame
opt: Jump to the target at the start of each level
opt: * Use a blend factor of one minus the exponential of minus a speed times delta
opt: Move by a fixed number of pixels each frame
why: A fixed factor per frame behaves differently at 30 and 144 frames per second. The exponential form makes the result depend on elapsed time instead.
terms: interpolation, camera-follow, delta-time

@ q-feel-3
track: behavior-feel
q: A sword hit feels weak. Which cheap additions most commonly help?
opt: A higher polygon count on the enemy
opt: * A brief hit stop, a small screen shake and a sound with a sharp attack
opt: More post-processing on the whole screen
opt: A longer loading screen
why: These layers confirm the impact within a few frames and make it feel heavy. Toggle each one to learn what it adds.
terms: hit-stop, screen-shake, juice

@ q-feel-4
track: behavior-feel
q: What does a selector node do in a behavior tree?
opt: Runs all of its children in parallel
opt: * Tries its children in order until one succeeds
opt: Runs its children in order until one fails
opt: Picks one child at random
why: A selector is an or: it stops at the first success. A sequence is an and: it stops at the first failure.
terms: behavior-tree

@ q-feel-5
track: behavior-feel
q: Enemies can see the player through walls. Which check is missing from their perception?
opt: A larger collision shape for the player
opt: * A line-of-sight raycast in addition to the distance and angle checks
opt: A shorter patrol route
opt: More navigation regions
why: Range and angle say that the player is in front of the enemy, but only a ray tells you whether something blocks the view.
terms: perception, raycast, dot-product

@ q-feel-6
track: behavior-feel
q: What does anticipation add to an attack animation?
opt: It shortens the recovery
opt: It shrinks the hitbox
opt: * A small opposite wind-up that signals the action is coming and adds power
opt: It skips frames to make the attack faster
why: Anticipation tells the viewer what is about to happen, which also makes enemy attacks readable and fair.
terms: anticipation, telegraphing

@ q-pipe-1
track: pipeline
q: A model imported from Blender is a hundred times too large in Godot. What is the most likely cause?
opt: The file format is wrong
opt: * A scale or unit mismatch, often because transforms were not applied
opt: There are too many materials
opt: The mesh has no UVs
why: Check the unit settings and apply the scale in Blender before export. Fix it at the source instead of scaling in the engine.
terms: units-and-scale, apply-transforms

@ q-pipe-2
track: pipeline
q: Which format is the recommended way to move a model with materials and animations from Blender to Godot?
opt: OBJ
opt: STL
opt: * glTF 2.0
opt: PNG
why: glTF carries meshes, materials, skeletons and animations, and its physically based materials match Blender's Principled shader well.
terms: gltf

@ q-pipe-3
track: pipeline
q: You want Godot to create a convex collision shape from a Blender object on import. What do you use?
opt: A special Blender modifier
opt: * A suffix in the object's name, such as -convcol
opt: An export checkbox called generate physics
opt: Nothing, because Godot guesses
why: Godot reads suffixes in object names during import and turns them into collision shapes, navigation meshes and more.
terms: collision-mesh, naming-conventions

@ q-pipe-4
track: pipeline
q: A baked normal map makes bumps look like dents. Which is a likely cause?
opt: Too many vertices
opt: * The wrong green channel convention or the wrong colour space
opt: UV seams in the wrong place
opt: Missing ambient occlusion
why: Normal maps from some tools use the opposite green channel direction, and a normal map must be treated as data, not colour.
terms: normal-map, texture-baking

@ q-pipe-5
track: pipeline
q: Which tool makes distant LODs quickly, at the cost of some quality and clean topology?
opt: A subdivision surface modifier
opt: Hand retopology
opt: * The Decimate modifier
opt: Shape keys
why: Decimation collapses edges automatically, which is fine for distant meshes, rocks and scans. Hand retopology gives better results for things that deform or are seen up close.
terms: decimation, level-of-detail, retopology

@ q-pipe-6
track: pipeline
q: Why keep modifiers and the editable source file even when you export an applied mesh?
opt: Godot requires them to import
opt: glTF cannot store meshes
opt: * You can change variants and budgets later without rebuilding the model
opt: It makes the exported file smaller
why: A non-destructive workflow keeps the full-quality source, so a change in dimensions or detail is a re-export rather than a rebuild.
terms: non-destructive-workflow, modifier-stack
