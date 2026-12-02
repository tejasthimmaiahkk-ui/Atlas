# kind: lessons
# track: game-core

@ g-game-loop
name: The game loop and time
level: 1
summary: Every game is a loop that reads input, updates the world and draws. The engine runs it for you, but you choose where your code lives. Godot calls _process once per rendered frame and _physics_process at a fixed rate, and confusing the two is the root of many bugs.

Delta time makes motion independent of frame rate, and a fixed timestep makes a simulation stable and repeatable. Learn both, and learn why rendering may need interpolation when the two run at different rates.
outcomes: Explain when to use _process and when to use _physics_process; Write frame-rate independent movement using delta; Describe what interpolation fixes when physics and rendering run at different rates
terms: game-loop, delta-time, fixed-timestep, update-method, physics-interpolation
read: gpp:game-loop|Game loop (Game Programming Patterns); godot:tutorials/scripting/idle_and_physics_processing|Idle and physics processing; url:Fix Your Timestep (Gaffer on Games)=https://gafferongames.com/post/fix_your_timestep/
challenge: ch-fixed-timestep

@ g-scene-tree
name: Scenes, nodes and composition
level: 1
summary: A Godot game is a tree of nodes, saved as reusable scenes that can contain other scenes. Build complex things by composing small, single-purpose nodes instead of inheriting from one large class, and let nodes talk upward with signals while calling downward directly.

Good scene structure is the engine-level version of the design lessons: each scene is a module with a narrow interface. Autoloads give you global services but, like any global, should be used sparingly.
outcomes: Build an enemy from reusable child scenes; Connect a signal instead of reaching into a parent; Decide when an autoload is justified
terms: scene-tree, scene-composition, signal, autoload, component-pattern, observer-pattern
read: godot:getting_started/introduction/key_concepts_overview|Overview of Godot's key concepts; godot:tutorials/best_practices/scene_organization|Scene organization; godot:tutorials/best_practices/autoloads_versus_regular_nodes|Autoloads versus regular nodes
challenge: ch-scene-composition

@ g-math
name: Game math essentials
level: 2
summary: Most gameplay maths is vectors. The dot product tells you how aligned two directions are, which is how you test whether an enemy is facing you. The cross product gives a perpendicular direction, which tells you which way to turn and how surfaces are oriented.

Transforms combine position, rotation and scale, and quaternions rotate without the gimbal lock that Euler angles can suffer. You do not need the proofs, but you do need to recognize which tool answers which question.
outcomes: Use the dot product to build a field-of-view check; Use the cross product to decide which way to turn; Explain why quaternions avoid gimbal lock
prereq: g-game-loop
terms: transform, dot-product, cross-product, quaternion, gimbal-lock, interpolation
read: godot:tutorials/math/vector_math|Vector math; godot:tutorials/math/vectors_advanced|Advanced vector math; godot:tutorials/math/matrices_and_transforms|Matrices and transforms; url:Essence of linear algebra (3Blue1Brown)=https://www.3blue1brown.com/topics/linear-algebra

@ g-patterns-1
name: Patterns I: state, command, observer
level: 2
summary: Game Programming Patterns by Robert Nystrom is a free book that names the solutions game programmers keep reinventing. Start with three. A state machine keeps a character's behavior from becoming a thicket of flags, a command turns an action into an object you can queue, undo or replay, and an observer lets one thing react to another without knowing about it.

In Godot, signals are observers, node-based states are the state pattern and input events are close to commands. Knowing the pattern names also makes your prompts to an agent shorter and more exact.
outcomes: Replace a flag-heavy character script with a state machine; Explain how a command object enables undo and replay; Choose between a signal and a direct call
prereq: g-scene-tree, g-game-loop
terms: state-machine, command-pattern, observer-pattern, event-queue, signal
read: gpp:state|State; gpp:command|Command; gpp:observer|Observer; gpp:event-queue|Event queue
challenge: ch-state-machine

@ g-patterns-2
name: Patterns II: memory and updates
level: 3
summary: Four patterns keep a game smooth as it grows. An object pool reuses objects instead of creating and freeing them. A flyweight shares the data many objects have in common. A dirty flag defers expensive recomputation until its result is needed. Double buffering stops readers from seeing half-finished updates.

All four trade a little complexity for a predictable frame time. Add them when a profile shows the need, not before, because each also adds a way to introduce bugs, such as a pooled object that keeps stale state.
outcomes: Add a pool to a system that spawns many short-lived objects; Explain what a dirty flag saves and what it risks; Recognize where a spatial partition would cut the cost of neighbour queries
prereq: g-patterns-1
terms: object-pool, flyweight, dirty-flag, double-buffer, spatial-partition, data-locality
read: gpp:object-pool|Object pool; gpp:flyweight|Flyweight; gpp:dirty-flag|Dirty flag; gpp:double-buffer|Double buffer; gpp:spatial-partition|Spatial partition
challenge: ch-object-pool

@ g-ecs
name: Components, ECS and data-oriented design
level: 3
summary: A component system splits what an entity is into pieces it owns: movement, health, rendering. An entity-component-system goes further, storing components of the same kind together and running systems over them in bulk. That layout is faster for thousands of similar things because the data sits together in memory.

Godot's scene tree is not an ECS, and for most games it does not need to be. Know the idea, use composition in the tree for most things, and reach for server APIs or data-oriented structures when a profile says thousands of agents are the problem.
outcomes: Explain the difference between a component pattern and an ECS; Say when a flat array of data beats a tree of nodes; Describe why a service locator is a global in disguise
prereq: g-patterns-1
terms: entity-component-system, component-pattern, data-locality, service-locator, cache-miss
read: gpp:component|Component; gpp:data-locality|Data locality; gpp:service-locator|Service locator; wiki:Entity_component_system

@ g-physics
name: Physics bodies and collision
level: 2
summary: Godot gives you three kinds of physics object: rigid bodies the simulation moves, character bodies you move with code and let collide, and areas that only detect overlap. Picking the right one avoids a great deal of fighting with the engine.

Collision layers and masks decide who sees whom, and raycasts answer what is in that direction, for line of sight, ground checks and bullets. Keep collision shapes simple, because they cost more than they look.
outcomes: Choose between a rigid body, a character body and an area for a given mechanic; Set up layers and masks so only the right things collide; Use a raycast for a ground check or line-of-sight test
prereq: g-game-loop, g-math
terms: rigid-body, character-body, collision-layers, raycast, physics-interpolation, collision-shape-cost
read: godot:tutorials/physics/physics_introduction|Physics introduction; godot:tutorials/physics/using_character_body_2d|Using CharacterBody2D; godot:tutorials/physics/ray-casting|Ray-casting; godot:tutorials/physics/troubleshooting_physics_issues|Troubleshooting physics issues

@ g-data
name: Resources and data-driven design
level: 2
summary: Put numbers and content in data, not in code. A Godot Resource is a typed, editable data object that saves to disk and shows in the inspector, so weapon stats, enemy definitions and dialogue can be changed without touching a script.

Data-driven design is what lets designers, modders and agents add content safely: a new enemy becomes a new resource file, not a change to logic. It also makes saving and loading easier, because the data is already structured.
outcomes: Define a custom Resource type and edit instances in the inspector; Add a new item to a game without changing any logic; Choose what belongs in a save file and what can be rebuilt
prereq: g-scene-tree
terms: resource, data-driven-design, serialization, autoload, flyweight
read: godot:tutorials/scripting/resources|Resources; godot:tutorials/best_practices/data_preferences|Data preferences; godot:tutorials/io/saving_games|Saving games
challenge: ch-data-driven-items

@ g-determinism
name: Determinism, randomness and replay
level: 3
summary: A deterministic simulation gives the same result from the same inputs. That makes bugs reproducible, enables replays and rollback networking, and lets an agent verify gameplay with a recorded input script instead of a human.

Determinism needs a fixed timestep, seeded random numbers you control and no hidden dependence on frame rate or on the order of a dictionary. Floating point can still differ across platforms in rare cases, so decide how strict you need to be.
outcomes: Make a game system produce identical results from a seed and an input log; Replace global random calls with a seeded generator you own; Use a state hash to detect when a replay diverges
prereq: g-data, g-game-loop
terms: determinism, seeded-randomness, fixed-timestep, serialization, event-queue
read: godot:tutorials/math/random_number_generation|Random number generation; url:Deterministic lockstep (Gaffer on Games)=https://gafferongames.com/post/deterministic_lockstep/
challenge: ch-replay-test
