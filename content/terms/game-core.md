# kind: terms
# track: game-core

@ game-loop
name: Game loop
level: 1
short: The cycle that reads input, updates the world and draws a frame, repeated until you quit.
full: Everything in a game happens inside this loop. Each pass processes input, advances the simulation and renders. Engines hide it, but understanding it explains why work per frame must stay small and why time has to be measured rather than assumed.
related: delta-time, fixed-timestep, update-method, frame-budget
src: gpp:game-loop; godot:tutorials/scripting/idle_and_physics_processing
eng: unity=Update, FixedUpdate and LateUpdate on MonoBehaviour; unreal=Tick on Actors and Components

@ delta-time
name: Delta time
level: 1
short: The seconds elapsed since the previous frame, used to scale movement and timers.
full: Frames take different amounts of time, so moving a fixed distance per frame makes speed depend on frame rate. Multiplying by delta time makes movement frame-rate independent. In Godot it is the delta argument passed to the process functions.
related: game-loop, fixed-timestep, frame-pacing
src: godot:tutorials/scripting/idle_and_physics_processing; wiki:Delta_timing

@ fixed-timestep
name: Fixed timestep
level: 2
short: Running simulation, especially physics, in constant-size steps regardless of the frame rate.
full: Variable steps make physics unstable and results differ between machines. A fixed step, such as sixty ticks per second, is stable and repeatable. The loop accumulates elapsed time and runs as many fixed steps as needed, then draws with interpolation so motion looks smooth.
related: delta-time, game-loop, determinism, physics-interpolation
src: gpp:game-loop; godot:tutorials/physics/interpolation/physics_interpolation_introduction
eng: godot=_physics_process runs at the physics tick rate; unity=FixedUpdate; unreal=Chaos physics substepping

@ scene-tree
name: Scene tree
level: 1
short: Godot's hierarchy of nodes that makes up the running game.
full: A Godot game is a tree rooted at the viewport. Each node has one parent and any number of children, and receives callbacks such as ready and process as the engine walks the tree. Parents transform and own their children, so structure is also behavior.
related: scene-composition, signal, update-method, autoload
src: godot:tutorials/scripting/scene_tree; godot:getting_started/step_by_step/nodes_and_scenes

@ scene-composition
name: Scene composition
level: 1
short: Building things by combining small reusable scenes instead of one large hierarchy.
full: In Godot a scene is a saved tree of nodes that can be instanced inside other scenes. A bullet, an enemy and a door are each scenes, and a level assembles them. It is composition over inheritance as an engine feature and keeps each piece testable alone.
related: scene-tree, composition-over-inheritance, component-pattern, resource
src: godot:getting_started/step_by_step/instancing; godot:tutorials/best_practices/scene_organization
eng: unity=Prefabs and nested prefabs; unreal=Blueprints and level instances

@ signal
name: Signal
level: 1
short: Godot's built-in way for a node to announce an event without knowing who listens.
full: A node emits a signal, such as a button pressed or health changed, and other nodes connected to it react. The emitter stays ignorant of its listeners, so they can change independently. Call down the tree, signal up, is a common guideline.
related: observer-pattern, event-queue, coupling, scene-tree
src: godot:getting_started/step_by_step/signals
eng: unity=C# events and UnityEvent; unreal=Delegates and event dispatchers

@ observer-pattern
name: Observer pattern
level: 2
short: Objects subscribe to another object and are notified when it changes.
full: It decouples the thing that changes from the things that care, such as an achievement system listening for kills. The costs are indirection, since flow is harder to follow, and lifetime bugs when listeners are not removed. Signals are Godot's built-in version.
related: signal, event-queue, coupling, dependency
src: gpp:observer; wiki:Observer_pattern

@ component-pattern
name: Component pattern
level: 2
short: Split an entity into independent components, each owning one aspect such as movement or health.
full: Instead of a deep class hierarchy of enemy types, an enemy is a bundle of reusable parts. New types come from new combinations rather than new subclasses. It keeps files focused and lets designers assemble behavior. Godot's nodes are components, with child nodes as the parts.
related: scene-composition, composition-over-inheritance, entity-component-system, cohesion
src: gpp:component

@ entity-component-system
name: Entity component system
level: 3
short: A data-oriented design where entities are ids, components are plain data and systems process them in bulk.
full: Systems loop over all entities that have certain components, which keeps data in tight arrays and uses the CPU cache well. It scales to huge numbers of similar objects and separates data from logic. For small games it adds ceremony, and Godot's node approach is usually simpler.
related: component-pattern, data-locality, composition-over-inheritance, cache-miss
src: wiki:Entity_component_system
eng: unity=DOTS and Entities; unreal=Mass Entity framework

@ state-machine
name: State machine
level: 1
short: A model where an object is always in exactly one state, with defined transitions between states.
full: A character can be idle, running, jumping or stunned, and each state decides what input means and what comes next. Writing states explicitly prevents the tangle of boolean flags that breeds impossible combinations. It is the backbone of player control, enemy AI and animation.
related: state-machine-animation, behavior-tree, replace-conditional-with-polymorphism, character-body
src: gpp:state; wiki:Finite-state_machine

@ command-pattern
name: Command pattern
level: 2
short: Turn an action into an object that can be stored, queued, undone or replayed.
full: Instead of calling jump directly, input produces a jump command. That lets you rebind keys, record and replay input, queue actions for AI, and implement undo. It separates deciding what to do from doing it.
related: event-queue, input-buffering, determinism, state-machine
src: gpp:command; wiki:Command_pattern

@ object-pool
name: Object pool
level: 2
short: Reuse a fixed set of pre-made objects instead of creating and destroying them constantly.
full: Spawning bullets or particles by allocating each time can cause hitches. A pool creates them up front, hands one out when needed and takes it back when done. It trades memory for steady frame times. Reset state carefully when an object is reused.
related: allocation-churn, frame-budget, data-locality, hitching
src: gpp:object-pool; wiki:Object_pool_pattern

@ event-queue
name: Event queue
level: 3
short: Decouple when something happens from when it is handled by putting messages in a queue.
full: Senders post events and receivers process them later, at a time of their choosing, such as once per frame. It smooths out spikes and avoids deep call chains, but it makes timing less obvious and debugging harder. Audio systems commonly use one.
related: observer-pattern, signal, command-pattern, double-buffer
src: gpp:event-queue

@ service-locator
name: Service locator
level: 3
short: A global lookup that returns the current implementation of a service, such as audio or logging.
full: Code asks the locator for audio instead of creating it, so implementations can be swapped for a null version in tests. It is more flexible than a plain singleton but still a hidden dependency. Use sparingly and prefer passing dependencies explicitly.
related: autoload, dependency-injection, coupling, seam
src: gpp:service-locator; wiki:Service_locator_pattern

@ autoload
name: Autoload
level: 2
short: A Godot script or scene loaded automatically at startup and reachable from anywhere.
full: Autoloads act as singletons for things that really are global, such as settings, save data or an audio manager. They are convenient and also easy to overuse, since anything can reach in and change them. Keep them few, and have them hold services rather than game logic.
related: service-locator, scene-tree, coupling, serialization
src: godot:tutorials/scripting/singletons_autoload; godot:tutorials/best_practices/autoloads_versus_regular_nodes
eng: unity=Static classes, singletons or ScriptableObjects; unreal=Game Instance and Subsystems

@ update-method
name: Update method
level: 2
short: Each object has an update function that the loop calls once per frame.
full: It is the simplest way to give many objects behavior: the loop walks a list and calls update on each. In Godot that is the process callback. It is easy to use and easy to abuse, since hundreds of idle objects still cost time each frame.
related: game-loop, delta-time, frame-budget, scene-tree
src: gpp:update-method

@ double-buffer
name: Double buffer
level: 3
short: Keep two copies of state, write to one while others read the other, then swap.
full: It prevents code from seeing half-updated data and is how graphics avoid showing partly drawn frames. The same idea resolves order-dependence in simulations, where each object should react to the previous state rather than to neighbors already updated this frame.
related: event-queue, determinism, game-loop
src: gpp:double-buffer; wiki:Multiple_buffering

@ spatial-partition
name: Spatial partition
level: 3
short: Organize objects by position, using a grid or tree, so nearby queries are fast.
full: Checking every pair of objects for collision or every enemy for sight grows with the square of the count. A grid, quadtree or octree lets you consider only neighbors. Engines use partitions internally for physics and culling, and you meet them when building your own large simulations.
related: raycast, frustum-culling, big-o, collision-layers
src: gpp:spatial-partition; wiki:Space_partitioning

@ flyweight
name: Flyweight
level: 3
short: Share the data that many objects have in common instead of storing it in each one.
full: A forest of ten thousand trees needs one mesh and one material, with a small per-tree record of position and size. Splitting shared and unique data saves memory and cache space. Resources and multimeshes in Godot are practical examples.
related: resource, multimesh, data-locality, texture-memory
src: gpp:flyweight; wiki:Flyweight_pattern

@ data-locality
name: Data locality
level: 3
short: Keep data that is used together close together in memory so the CPU cache stays effective.
full: Modern CPUs are far faster than memory, so reading scattered objects stalls the processor. Arranging data in contiguous arrays, as ECS does, makes iteration quick. The effect only matters for hot loops over many objects, so profile before restructuring.
related: cache-miss, entity-component-system, profiling, update-method
src: gpp:data-locality; wiki:Locality_of_reference

@ dirty-flag
name: Dirty flag
level: 2
short: Mark derived data as stale when its inputs change, and recompute it only when needed.
full: A transform or a pathfinding grid that is expensive to rebuild can be cached, with a flag set whenever something it depends on changes. The work then happens once, lazily, instead of on every change. The classic bug is forgetting to set the flag.
related: cache-miss, frame-budget, observer-pattern
src: gpp:dirty-flag; wiki:Dirty_bit

@ rigid-body
name: Rigid body
level: 1
short: A physics object moved by forces and collisions rather than directly by your code.
full: You set mass, shape and forces and let the solver move it, as with crates, balls and debris. Setting its position directly fights the simulation. Use rigid bodies for things that should react physically, and character bodies for things you control.
related: character-body, collision-layers, fixed-timestep, physics-interpolation
src: godot:tutorials/physics/rigid_body; wiki:Rigid_body
eng: unity=Rigidbody; unreal=Physics simulation on Primitive Components

@ character-body
name: Character body
level: 1
short: A physics body you move with code, which stops and slides along obstacles.
full: Player characters usually need exact control, not realistic momentum. A character body takes your intended velocity, moves and reports what it hit, and you decide how to respond, such as sliding along walls or standing on slopes. It trades realism for predictability.
related: rigid-body, collision-layers, state-machine, coyote-time
src: godot:tutorials/physics/using_character_body_2d; godot:tutorials/physics/kinematic_character_2d
eng: unity=CharacterController; unreal=Character Movement Component

@ collision-layers
name: Collision layers and masks
level: 2
short: Two bit sets per object: which layers it lives on and which layers it detects.
full: A bullet may exist on a projectile layer and only look for enemies and walls. Layers keep unrelated objects from testing each other, which saves time and avoids bugs. Plan names for your layers early; changing them later is tedious.
related: raycast, spatial-partition, character-body, rigid-body
src: godot:tutorials/physics/physics_introduction
eng: unity=Layers and the layer collision matrix; unreal=Collision channels and presets

@ raycast
name: Raycast
level: 1
short: Shoot an invisible line through the world and find the first thing it hits.
full: Raycasts power line of sight, ground checks, hitscan weapons and mouse picking. They are cheap compared with full collision, but doing hundreds per frame adds up. Use collision layers to limit what they test and cast from the physics step.
related: collision-layers, spatial-partition, perception, character-body
src: godot:tutorials/physics/ray-casting; wiki:Ray_casting

@ transform
name: Transform
level: 1
short: An object's position, rotation and scale, usually relative to its parent.
full: Local transforms are relative to the parent and global ones are relative to the world, and mixing them up causes many bugs. Under the hood, a transform is a matrix that moves points between coordinate spaces. Child nodes inherit the parent's transform, which is how rigs and vehicles work.
related: quaternion, dot-product, scene-tree, gimbal-lock
src: godot:tutorials/math/matrices_and_transforms; godot:tutorials/3d/using_transforms

@ quaternion
name: Quaternion
level: 3
short: A four-number representation of 3D rotation that avoids gimbal lock and interpolates smoothly.
full: Euler angles are easy to read but can lose a degree of freedom and rotate unevenly between two orientations. Quaternions combine rotations cleanly and support spherical interpolation. You rarely write their components by hand; you use engine functions and avoid mixing them with Euler angles.
related: gimbal-lock, transform, procedural-animation, interpolation
src: godot:tutorials/3d/using_transforms; wiki:Quaternion

@ gimbal-lock
name: Gimbal lock
level: 3
short: Losing a rotational degree of freedom when two Euler axes line up.
full: With three nested rotations, pointing the middle axis straight up or down makes the first and third rotate the same way, so the object cannot rotate freely. Cameras and aircraft hit it. Quaternions or basis-based rotation avoid the problem.
related: quaternion, transform, camera-follow
src: wiki:Gimbal_lock

@ dot-product
name: Dot product
level: 2
short: A number measuring how much two directions point the same way.
full: For unit vectors it is one when aligned, zero when perpendicular and minus one when opposite. It decides whether an enemy is in front of you, how bright a surface is under a light, and how much of a velocity points along a slope. It is the most used operation in gameplay and shader math.
related: cross-product, perception, normal-map, fresnel
src: godot:tutorials/math/vector_math; wiki:Dot_product

@ cross-product
name: Cross product
level: 2
short: A vector perpendicular to two others, whose length reflects how far apart they point.
full: It gives surface normals from two edges, rotation axes and left-or-right tests. The result depends on operand order and on handedness, which is why a flipped sign sometimes sends an object the wrong way. Godot uses a right-handed system.
related: dot-product, transform, normal-map
src: godot:tutorials/math/vector_math; wiki:Cross_product

@ resource
name: Resource
level: 2
short: Godot's saved data object, used for shared or reusable data such as items, stats and materials.
full: Resources are files you can edit in the inspector, load once and share between many nodes. A weapon stats resource can be reused by every enemy that carries that weapon. They hold data and small helpers, not scene state, and they keep design values out of code.
related: data-driven-design, flyweight, serialization, scene-composition
src: godot:tutorials/scripting/resources; godot:tutorials/best_practices/data_preferences
eng: unity=ScriptableObjects; unreal=Data Assets

@ data-driven-design
name: Data-driven design
level: 2
short: Put game rules and numbers in data files or resources so they can change without editing code.
full: Enemy stats, level layouts and dialogue live in editable data, and the code interprets them. Designers can tune without a programmer and new content needs no new code. The risk is building a poor programming language in data, so keep logic in code and values in data.
related: resource, serialization, interface, reversibility
src: gpp:type-object

@ determinism
name: Determinism
level: 3
short: Running the same inputs always produces the same results.
full: Deterministic simulation allows replays, networked lockstep and reliable bug reports. It requires fixed time steps, seeded random numbers, a fixed update order and care with floating point differences. Many engines are not fully deterministic across machines, so decide early whether you need it.
related: fixed-timestep, command-pattern, double-buffer, seeded-randomness
src: godot:tutorials/math/random_number_generation

@ serialization
name: Serialization
level: 2
short: Turning in-memory game state into data that can be saved and loaded later.
full: Save files, network messages and level data all need it. Decide what the state is, version the format so old saves still load, and never trust loaded data blindly. In Godot, resources, JSON and binary files are the usual routes.
related: resource, data-driven-design, autoload, threat-modeling
src: godot:tutorials/io/saving_games

@ seeded-randomness
name: Seeded randomness
level: 2
short: A pseudo-random generator started from a known number, so the same seed repeats the same sequence.
full: Procedural levels, loot tables and replays all depend on it. Store the seed with a save or a bug report and you can recreate exactly what the player saw. Use separate generators for separate systems so a change in one does not reshuffle another.
related: determinism, procedural-animation, serialization
src: godot:tutorials/math/random_number_generation

@ physics-interpolation
name: Physics interpolation
level: 3
short: Smoothing the drawn position between fixed physics steps so motion looks fluid at any frame rate.
full: Physics may tick at sixty hertz while the screen refreshes at one hundred and forty-four, which makes objects visibly stutter. Interpolation draws each object between its previous and current physics positions. Godot can do this for you once enabled, but code that teleports or moves objects outside the physics step must tell it.
related: fixed-timestep, frame-pacing, rigid-body, camera-follow
src: godot:tutorials/physics/interpolation/physics_interpolation_introduction
