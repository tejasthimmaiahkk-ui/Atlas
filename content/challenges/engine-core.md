# kind: challenges
# track: game-core
# engine: godot

@ ch-fixed-timestep
name: Feel the frame-rate bug
track: game-core
engine: godot
level: 2
goal: See what happens when movement is tied to frame rate, fix it, and then see what happens when physics and rendering run at different rates.
why: Frame-rate dependence is one of the most common game bugs, and it is invisible on your own machine.
step: Make a node that moves along a line by adding a fixed amount in _process with no delta.
step: Set Engine.max_fps to 30, 60 and 144 in turn and time how long it takes to cross a fixed distance.
step: Fix it with delta and measure again.
step: Move a second body in _physics_process, set Physics Ticks Per Second to 30 in the project settings and watch the stutter on a faster display.
step: Turn on physics interpolation in the project settings and compare.
pass: A table of crossing times at three frame caps shows large differences before the fix and differences of a few percent after.
pass: The physics experiment shows visible stutter without interpolation and smooth motion with it.
pass: You can explain both results in two sentences.
hint: Setting Engine.max_fps in _ready is the quickest way to cap the frame rate.
stretch: Show the render rate and the physics rate side by side in a debug label.
terms: delta-time, fixed-timestep, physics-interpolation, game-loop
lessons: g-game-loop

@ ch-scene-composition
name: One health component, three things
track: game-core
engine: godot
level: 1
goal: Build a health component scene and a hurtbox scene, and use them on a player, an enemy and a crate without writing new code for each.
why: Composition is how Godot scales, and this is the smallest example where you can feel the difference from inheritance.
step: Create a HealthComponent node with an exported maximum, a damage method and signals for health changed and died.
step: Create a Hurtbox area that finds the health component and forwards damage to it.
step: Add both to the player, the enemy and the crate scenes.
step: Connect the died signal in each root to a different reaction: game over, a drop and breaking apart.
step: Add one damage source that works on all three without knowing which one it hit.
pass: The three scenes share the same two component scenes.
pass: No component refers to a specific parent type.
pass: Each root decides its own reaction to the died signal.
pass: The damage source only talks to the hurtbox.
hint: Call down with methods and signal up with signals.
stretch: Add a knockback component and check whether the health component needed to change.
terms: scene-composition, component-pattern, signal, observer-pattern
lessons: g-scene-tree

@ ch-state-machine
name: Replace flags with a state machine
track: game-core
engine: godot
level: 2
goal: Replace a flag-based player script with a node-based state machine with Idle, Run, Jump and Fall states.
why: Flags multiply until nobody can say which combinations are legal. A state machine makes the legal ones explicit.
step: Write the version with booleans for jumping and on the ground, and note where the bugs hide.
step: Create a state machine node with child state nodes, each with enter, exit and physics update behavior.
step: Move behavior into the states and let each state request the next state.
step: Add a Dash state without editing the other states except to add a transition into it.
step: Show the current state's name on screen.
pass: No booleans remain that duplicate what the state already says.
pass: Dash was added by changing at most two existing files.
pass: The current state is visible on screen.
pass: The state machine class knows nothing about specific states.
hint: Keep the current state name on screen at all times. It finds bugs fast.
stretch: Keep a history of the last five states for debugging.
terms: state-machine, command-pattern, observer-pattern
lessons: g-patterns-1

@ ch-object-pool
name: Does a bullet pool pay off?
track: game-core
engine: godot
level: 3
goal: Measure whether an object pool helps a bullet-heavy scene, and learn what it costs you in correctness.
why: Pools are often added by habit. Measuring them teaches you when they matter and when they are noise.
step: Build a spawner that fires 200 bullets per second by instancing a scene and freeing it after two seconds.
step: Record average frame time and any hitches with the profiler, and the object count and memory in the Monitors.
step: Build a pool that preallocates bullets, resets all state on reuse and takes them back when done.
step: Record the same numbers.
step: Forget to reset the velocity on purpose and watch the bug that appears.
pass: A table has the numbers before and after.
pass: The pool resets all state on reuse.
pass: The object count stays flat in the pooled version.
pass: Your written verdict says whether the pool was worth it at this scale.
hint: At modest counts the gain may be small. If that is what you measure, say so.
stretch: Try 2000 per second and find where the pool starts to matter.
terms: object-pool, allocation-churn, profiling, flyweight
lessons: g-patterns-2

@ ch-data-driven-items
name: Weapons as data
track: game-core
engine: godot
level: 2
goal: Define weapons as custom Resource files, and add a new weapon by creating a file, with no code changes.
why: Data-driven content is how teams, modders and agents add things safely, and it is the base of saving and loading.
step: Create a WeaponData resource class with exported name, damage, cooldown, icon and projectile scene.
step: Make three .tres files with different values.
step: Write a weapon node that takes a WeaponData and behaves according to it.
step: Create a fourth weapon with different numbers and a different projectile and use it without editing any script.
step: Save which weapon is equipped by its resource path or id and restore it on load.
pass: All behavior differences come from data.
pass: The fourth weapon needed no code changes.
pass: Saving and loading restores the equipped weapon.
pass: WeaponData does not reference the player.
hint: Resources are shared by default, so call duplicate if one instance needs to change state independently.
stretch: Add a startup check that validates every WeaponData file and reports the bad ones.
terms: resource, data-driven-design, serialization, flyweight
lessons: g-data

@ ch-replay-test
name: Record and replay a run
track: game-core
engine: godot
level: 3
goal: Record player input in a small game with a fixed seed and replay it to get the same final state, then use the replay as an automatic regression test.
why: A deterministic replay gives you reproducible bugs, and it gives an agent a way to check gameplay without a human.
step: Choose a small game or room that has random elements.
step: Create a random number generator that you own and route all gameplay randomness through it, with a fixed seed.
step: Record the inputs for every physics frame into an array and save it.
step: Replay by feeding the saved inputs instead of real input.
step: Compute a hash of key state, such as positions and score, at checkpoints and at the end, and compare across replays.
pass: The same seed and inputs give the same hash across ten replays.
pass: Changing the seed or one input changes the hash.
pass: The replay runs headless.
pass: A failing replay prints the first checkpoint where the hash diverged.
hint: Nothing in gameplay may use the global random functions, wall-clock time or the rendering delta.
stretch: Run the replay as a check step in an agent loop or a CI job.
terms: determinism, seeded-randomness, fixed-timestep, serialization
lessons: g-determinism

@ ch-profile-hunt
name: Find the bottleneck, one change at a time
track: performance
engine: godot
level: 2
goal: Build a stress scene, find its bottleneck with the profiler and monitors, and fix it one change at a time with measured results.
why: This is the whole performance method in one exercise: measure, hypothesise, change one thing, measure again.
step: Build a scene with 2000 animated sprites or 500 meshes that each run a small script.
step: Record average frame time, draw calls and process time in a table.
step: Decide from the profiler and the monitors whether the scene is CPU-bound or GPU-bound, and test your guess by changing the window resolution.
step: Make exactly one change, measure and record. Repeat at least four times.
step: Write a paragraph on what mattered and what did not.
pass: There are at least five measurements in the table.
pass: Each change has a hypothesis written before it was made.
pass: At least one change did not help, and it is recorded anyway.
pass: You can say CPU-bound or GPU-bound and show the evidence.
hint: If the frame time moves when you change the resolution, the scene was GPU-bound.
stretch: Export a release build and compare, because the editor adds its own overhead.
terms: profiling, frame-budget, bottleneck, premature-optimization, draw-call
lessons: p-measure

@ ch-multimesh-grass
name: Fifty thousand blades of grass
track: performance
engine: godot
level: 3
goal: Render 50,000 grass blades or rocks with a MultiMeshInstance3D, compare with individual mesh nodes and add visibility ranges.
why: Instancing is the biggest single saving for scenery, and chunking it shows how culling and instancing work together.
step: Spawn 5,000 individual meshes in a field and record frame time and draw calls.
step: Replace them with one MultiMesh of the same count and record again.
step: Raise it to 50,000 and record.
step: Add per-instance variation in scale, rotation and colour.
step: Split the field into chunks, each its own MultiMesh with a visibility range, so distant chunks are skipped.
pass: Draw calls drop from thousands to a handful.
pass: Results are recorded for all three counts.
pass: Instances visibly vary.
pass: Chunks disappear beyond the range.
pass: You can say what the CPU still pays for.
hint: Set the transform format and any colour or custom data options before you set the instance count.
stretch: Animate the grass with a vertex shader driven by a wind uniform.
terms: multimesh, instancing, draw-call, visibility-ranges
lessons: p-draw-calls

@ ch-lod-culling
name: Make LODs and measure them
track: performance
engine: both
level: 3
goal: Make three levels of detail for a Blender asset, import them, and measure what LOD and visibility ranges save in a crowded scene.
why: LOD is where art decisions and performance decisions meet, and only measurement tells you whether the effort paid.
step: Take or model a detailed prop of about 20,000 triangles.
step: Create two lower versions with the Decimate modifier at roughly half and a seventh of the triangles, and check silhouettes.
step: Export and import them in Godot, and compare Godot's automatic mesh LOD with your hand-made versions.
step: Place 200 copies and record the primitive count and frame time.
step: Add visibility ranges with a fade, and record again.
pass: Three LODs exist with documented triangle counts.
pass: The scene was measured with and without LOD.
pass: The visible pop is hidden by the fade or by the chosen distances.
pass: You have a recommendation for the distances you will use.
hint: Judge each LOD at the distance where it will be used, not zoomed in.
stretch: Add a flat billboard as the farthest level.
terms: level-of-detail, decimation, triangle-budget, visibility-ranges, frustum-culling
lessons: p-culling-lod, pl-topology

@ ch-texture-budget
name: Audit and shrink texture memory
track: performance
engine: both
level: 2
goal: Audit a scene's video memory, shrink it with sensible import settings and record the savings.
why: Texture memory is the most common reason a game that runs well on a PC fails on a phone.
step: Pick a scene with at least ten textures.
step: Record the video and texture memory in the Monitors.
step: List the textures by size and type, and note the ones that are bigger than they appear on screen.
step: Change import settings: VRAM compression, mipmaps, the normal map mode and the size limit. Atlas the small props.
step: Compare the look and the numbers.
pass: A before and after table has the memory per texture.
pass: At least three textures were reduced with no visible loss at the normal viewing distance.
pass: Normal maps use the correct compression mode.
pass: You kept one texture large and can say why.
hint: Compression artifacts show first on gradients and normal maps, so compare at the size the player will see.
stretch: Write a script that scans the project for textures above a size budget.
terms: texture-memory, texture-compression, mipmaps, texel-density
lessons: p-textures
