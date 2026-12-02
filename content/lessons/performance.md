# kind: lessons
# track: performance

@ p-measure
name: Measure before you optimise
level: 1
summary: Performance work starts with a budget and a measurement. At 60 frames per second you have about 16.7 milliseconds for everything in a frame: logic, physics, culling and drawing. Find which part is over budget with the profiler before you change anything.

Optimising without measuring fixes the wrong thing, adds complexity and often changes nothing. Knuth's warning about premature optimization is about exactly this: guess nothing, measure, change one thing, measure again.
outcomes: Calculate a frame budget for a target frame rate; Read the profiler to find the slowest function; State a performance question as a hypothesis you can test
prereq: g-game-loop
terms: frame-budget, profiling, bottleneck, premature-optimization, big-o, hitching
read: godot:tutorials/performance/general_optimization|General optimization; godot:tutorials/scripting/debug/the_profiler|The profiler; godot:tutorials/scripting/debug/custom_performance_monitors|Custom performance monitors
challenge: ch-profile-hunt

@ p-cpu-gpu
name: CPU-bound or GPU-bound?
level: 2
summary: A game can be slow because the CPU cannot prepare frames fast enough or because the GPU cannot draw them. The fix is different for each, so diagnose first. Lowering the resolution speeds up a GPU-bound game and does little for a CPU-bound one.

Learn the main GPU costs, which are pixel work (fill rate and overdraw), vertex work and bandwidth, and the main CPU costs, which are scripts, physics and preparing draw calls. Frame pacing and vsync then decide how smooth the result feels.
outcomes: Tell a CPU-bound scene from a GPU-bound one with one experiment; Name the three biggest GPU costs; Explain why a steady 45 frames per second can feel better than an unsteady 60
prereq: p-measure
terms: bottleneck, fill-rate, overdraw, draw-call, frame-pacing, vsync
read: godot:tutorials/performance/cpu_optimization|CPU optimization; godot:tutorials/performance/gpu_optimization|GPU optimization; godot:tutorials/rendering/jitter_stutter|Fixing jitter and stutter

@ p-draw-calls
name: Draw calls, batching and instancing
level: 2
summary: Every separate object the renderer must set up costs CPU time, whatever its triangle count. Batching, instancing and MultiMesh cut draw calls by drawing many copies of one mesh in a single go, which is how a forest of ten thousand trees stays cheap.

Shared meshes and materials are what make this possible, so asset decisions made in Blender affect performance in the engine. One material for many props beats a unique material for each.
outcomes: Explain what a draw call is and what makes two objects batchable; Replace thousands of nodes with one MultiMesh; Reduce the material count of a scene without hurting its look
prereq: p-cpu-gpu
terms: draw-call, instancing, multimesh, batching, rendering-server, texture-atlas
read: godot:tutorials/performance/using_multimesh|Optimizing with MultiMeshes; godot:tutorials/3d/using_multi_mesh_instance|Using MultiMeshInstance; godot:tutorials/performance/optimizing_3d_performance|Optimizing 3D performance; godot:tutorials/performance/using_servers|Optimization using servers
challenge: ch-multimesh-grass

@ p-culling-lod
name: Culling and level of detail
level: 2
summary: The cheapest triangle is the one you never draw. Frustum culling skips what is outside the camera's view, occlusion culling skips what is hidden behind other objects, and level of detail swaps in simpler meshes with distance.

Godot's visibility ranges and automatic mesh LOD give you the controls. The art side, making sensible LODs in Blender, decides how good they look. Set a triangle budget for each type of asset and check it.
outcomes: Explain the difference between frustum and occlusion culling; Set up distance-based LODs with a cross-fade; Define a triangle budget per asset type and measure against it
prereq: p-draw-calls
terms: frustum-culling, occlusion-culling, level-of-detail, visibility-ranges, draw-distance, triangle-budget
read: godot:tutorials/3d/visibility_ranges|Visibility ranges (HLOD); godot:tutorials/3d/mesh_lod|Mesh level of detail (LOD); godot:tutorials/3d/occlusion_culling|Occlusion culling
challenge: ch-lod-culling

@ p-textures
name: Texture memory and compression
level: 2
summary: Textures usually dominate video memory. A 4096 by 4096 texture with four 8-bit channels takes about 64 MB uncompressed, and mipmaps add roughly a third more, so a few careless assets can fill a mobile GPU. GPU texture compression cuts that by a factor of four to eight for a small loss in quality.

Mipmaps improve quality and speed at a distance, atlases reduce state changes and streaming loads only what is near. Keep texel density consistent so no asset wastes pixels.
outcomes: Estimate the memory cost of a texture from its size and format; Pick a compression mode for colour, normal and data textures; Find the biggest textures in a scene and decide what to shrink
prereq: p-measure
terms: texture-memory, texture-compression, mipmaps, texture-atlas, texture-streaming, texel-density
read: godot:tutorials/assets_pipeline/importing_images|Importing images; godot:tutorials/rendering/texture_streaming|Texture streaming
challenge: ch-texture-budget

@ p-cache
name: Cache, allocation and data layout
level: 3
summary: Modern CPUs are fast and memory is slow, so how data is laid out often matters more than the algorithm. Walking an array of tightly packed values is much quicker than chasing pointers, because the cache loads neighbours for free, and a cache miss can cost hundreds of cycles.

The second cost is allocation churn. Creating and freeing many small objects every frame causes hitches, so pool objects, reuse arrays and prefer packed arrays for large numeric data. Always confirm with the profiler, since script overhead can dominate long before the cache does.
outcomes: Explain why a flat array can beat a list of objects for the same work; Find allocation churn in a profile; Choose between a pool and a packed array for a hot loop
prereq: p-measure, g-patterns-2
terms: cache-miss, data-locality, allocation-churn, object-pool, big-o
read: gpp:data-locality|Data locality; url:Latency numbers every programmer should know=https://gist.github.com/jboner/2841832

@ p-hitches
name: Hitches, loading and threads
level: 3
summary: Players forgive a low but steady frame rate more than a single long frame. Hitches come from loading assets on the main thread, compiling shaders the first time an effect appears, and allocation spikes.

The fixes are to preload and warm up effects behind a loading screen, load in the background and move heavy work to threads, carefully, since most scene-tree APIs are not thread-safe. Godot's pipeline pre-compilation exists for the shader case.
outcomes: Find the cause of a one-off long frame with the profiler; Warm up an effect so its first use does not stall; Load a scene in the background without blocking the game
prereq: p-cpu-gpu
terms: hitching, shader-compilation-stutter, async-loading, threading, texture-streaming, frame-pacing
read: godot:tutorials/performance/pipeline_compilations|Pipeline compilations; godot:tutorials/io/background_loading|Background loading; godot:tutorials/performance/using_multiple_threads|Using multiple threads; godot:tutorials/performance/thread_safe_apis|Thread-safe APIs

@ p-lighting
name: The cost of light and shadow
level: 3
summary: Lighting is where visual quality and frame time fight hardest. Each real-time light that casts shadows renders the scene again from its point of view, and dynamic global illumination adds a continuous cost on top.

Bake what does not move into lightmaps, restrict shadows to the lights that need them, pick the renderer that matches your hardware and use resolution scaling and anti-aliasing options to win back GPU time.
outcomes: Estimate which lights in a scene are the most expensive; Choose between baked and dynamic global illumination for a given game; Recover GPU time with resolution scaling without ruining the image
prereq: p-cpu-gpu, s-lighting
terms: shadow-cost, global-illumination, lightmap-baking, renderer-choice, anti-aliasing, resolution-scaling
read: godot:tutorials/3d/lights_and_shadows|Lights and shadows; godot:tutorials/3d/global_illumination/using_lightmap_gi|Using LightmapGI; godot:tutorials/rendering/renderers|Renderers; godot:tutorials/3d/resolution_scaling|3D resolution scaling

@ p-sim-cost
name: Physics and navigation cost
level: 3
summary: Physics and pathfinding scale worse than rendering. More bodies mean more pairs to check and more agents mean more path queries. Simple collision shapes, sleeping bodies, fewer interacting layers and spatial partitioning keep them in check.

For navigation, reduce how often agents ask for a path, share paths where you can and keep navigation meshes simple. Decide early how many active agents the design really needs, because that number shapes the architecture.
outcomes: Simplify collision shapes without changing how the game plays; Reduce navigation queries with a cheaper update schedule; Set a cap on active agents and design around it
prereq: p-measure, g-physics
terms: collision-shape-cost, navigation-cost, spatial-partition, big-o, pathfinding
read: godot:tutorials/navigation/navigation_optimizing_performance|Optimizing navigation performance; godot:tutorials/physics/troubleshooting_physics_issues|Troubleshooting physics issues; godot:tutorials/physics/using_jolt_physics|Using Jolt physics

@ p-scalability
name: Scalability and target hardware
level: 4
summary: Decide the weakest device you will support and the frame rate you promise, then build a quality ladder: resolution scale, shadow quality, draw distance, effect density and anti-aliasing. Test on real hardware, because emulators and fast development machines hide the problems.

Treat performance as a feature with an owner. Set a budget per scene, add an automated frame-time check that fails when a budget is broken and keep a log of what each optimisation bought you.
outcomes: Define a minimum spec and a frame-rate promise; Build quality presets and measure what each one costs; Add an automated frame-time check to your test run
prereq: p-lighting, p-culling-lod
terms: resolution-scaling, anti-aliasing, draw-distance, renderer-choice, frame-budget, vsync
read: godot:tutorials/rendering/multiple_resolutions|Multiple resolutions; godot:tutorials/3d/3d_antialiasing|3D antialiasing; godot:tutorials/performance/index|Performance
