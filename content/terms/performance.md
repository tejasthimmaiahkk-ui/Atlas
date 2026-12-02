# kind: terms
# track: performance

@ frame-budget
name: Frame budget
level: 1
short: The time each frame may take: about 16.7 milliseconds at 60 frames per second.
full: Everything the game does, from scripts to physics to rendering, must fit inside the budget or the frame rate drops. At 120 frames per second it is 8.3 milliseconds. Treat it like money: assign each system an allowance, measure what it spends and cut where you overspend.
ai: Agents suggest optimizations without a budget in mind. Ask what the measured cost is before accepting a change.
related: profiling, bottleneck, frame-pacing, game-loop, update-method
src: godot:tutorials/performance/general_optimization

@ profiling
name: Profiling
level: 1
short: Measuring where time and memory actually go, instead of guessing.
full: Intuition about performance is usually wrong. A profiler shows which functions, draw steps or allocations dominate, so you fix the real cost. Godot has a script profiler, a visual profiler for CPU and GPU render time, and monitors for memory and objects. Measure, change one thing, measure again.
ai: Models love to propose clever speed-ups for code that is not the bottleneck. Profile first.
related: bottleneck, premature-optimization, frame-budget, observability, hitching
src: godot:tutorials/scripting/debug/the_profiler; godot:tutorials/performance/general_optimization; wiki:Profiling_(computer_programming)

@ bottleneck
name: Bottleneck
level: 1
short: The one part of the pipeline that limits the frame rate, usually CPU or GPU.
full: If the CPU takes longer to prepare a frame than the GPU takes to draw it, you are CPU-bound, and cutting pixels will not help. If the GPU is slower, reducing scripts will not help. Find which side waits, optimize that side, then find the next limit.
related: profiling, draw-call, fill-rate, overdraw, threading
src: godot:tutorials/performance/cpu_optimization; godot:tutorials/performance/gpu_optimization

@ draw-call
name: Draw call
level: 1
short: One instruction from the CPU asking the GPU to draw a batch of geometry.
full: Each call has overhead for validation and state changes, so thousands of separate objects can bind the CPU even when each is cheap to draw. Reduce calls by sharing materials, using instancing and merging static geometry. Modern GPUs prefer fewer, larger batches.
related: instancing, multimesh, bottleneck, texture-atlas
src: godot:tutorials/performance/optimizing_3d_performance

@ instancing
name: GPU instancing
level: 2
short: Drawing many copies of one mesh in a single call, each with its own transform.
full: Grass blades, rocks, bullets and crowds can all be one mesh drawn thousands of times. The GPU receives the mesh once and a list of per-instance data. It is the main way to render large counts cheaply, at the cost of every instance sharing mesh and material.
related: multimesh, draw-call, flyweight, level-of-detail
src: wiki:Geometry_instancing; godot:tutorials/3d/using_multi_mesh_instance

@ multimesh
name: MultiMesh
level: 2
short: Godot's resource for drawing thousands of copies of a mesh in one call.
full: A MultiMeshInstance holds an array of transforms and optional per-instance colors or custom data. It suits foliage, debris and particles that never need individual nodes. Instances cannot be culled one by one, so split large fields into chunks that can be skipped when off screen.
related: instancing, draw-call, frustum-culling, flyweight
src: godot:tutorials/performance/using_multimesh; godot:classes/class_multimesh
eng: unity=GPU instancing and Graphics.DrawMeshInstanced; unreal=Instanced Static Mesh component

@ occlusion-culling
name: Occlusion culling
level: 3
short: Skipping objects hidden behind other objects so they are never drawn.
full: Frustum culling only removes what is outside the camera view; occlusion culling also removes what is behind walls. Godot renders simple occluder shapes on the CPU and tests objects against them. It pays off in dense indoor or city scenes and costs setup time and CPU work.
related: frustum-culling, draw-distance, level-of-detail, overdraw
src: godot:tutorials/3d/occlusion_culling; wiki:Hidden-surface_determination

@ frustum-culling
name: Frustum culling
level: 2
short: Not drawing objects that lie outside the camera's field of view.
full: The view volume is a truncated pyramid, and any object whose bounds fall entirely outside it is skipped. Engines do this automatically using bounding boxes, so wrong or oversized bounds can defeat it. Culling is per object, which is why one huge mesh cannot be partly culled.
related: occlusion-culling, multimesh, spatial-partition, draw-call
src: wiki:Viewing_frustum

@ level-of-detail
name: Level of detail
level: 2
short: Using simpler versions of a model as it gets farther from the camera.
full: A character at fifty meters does not need ten thousand triangles. LOD swaps in cheaper meshes by distance or screen size, cutting vertex work with little visible loss. Godot can generate mesh LODs automatically at import, and you can also author them in Blender. Switching distances need tuning to avoid visible popping.
related: visibility-ranges, triangle-budget, draw-distance, decimation
src: godot:tutorials/3d/mesh_lod; wiki:Level_of_detail_(computer_graphics)
eng: unity=LOD Group; unreal=Nanite virtualized geometry or LOD settings

@ visibility-ranges
name: Visibility ranges
level: 3
short: Godot's per-object distance settings that fade objects in and out, used for hierarchical LOD.
full: Set when each object appears and disappears with distance, and you can merge many small props into one cheap proxy for faraway views. This is hierarchical LOD. Fade margins and dithering hide the swap.
related: level-of-detail, draw-distance, draw-call
src: godot:tutorials/3d/visibility_ranges

@ overdraw
name: Overdraw
level: 2
short: Shading the same screen pixel several times because layers overlap.
full: Transparent particles, foliage cards and stacked UI each add cost per pixel. Big smoke sprites close to the camera are a classic cause. The cost grows with screen resolution, so it is a GPU fill problem that smaller or fewer layers fix.
related: fill-rate, particle-system, bottleneck, soft-particles
src: godot:tutorials/performance/gpu_optimization; wiki:Fillrate|Fillrate (pixels drawn per second, and overdraw)

@ fill-rate
name: Fill rate
level: 2
short: How many pixels the GPU can shade per second, which limits resolution and effect cost.
full: Heavy fragment shaders, large transparent areas and high resolution all consume fill rate. If lowering resolution speeds the game up a lot, you are fill-bound. Fixes include simpler shaders, resolution scaling and fewer overlapping layers.
related: overdraw, resolution-scaling, fragment-shader, bottleneck
src: godot:tutorials/performance/gpu_optimization

@ triangle-budget
name: Triangle budget
level: 2
short: A planned limit on polygon counts for each asset class and for the whole scene.
full: Setting budgets such as a hero character at thirty thousand triangles and a prop at a few hundred keeps artists and engineers aligned. Modern GPUs handle millions, but shadows, skinning and many small objects multiply cost. Budgets are checked in the asset pipeline, not discovered late.
related: level-of-detail, topology, decimation, asset-validation
src: godot:tutorials/performance/optimizing_3d_performance

@ texture-memory
name: Texture memory
level: 2
short: The video memory textures occupy, which usually dominates a game's memory use.
full: An uncompressed 4096 by 4096 texture with mipmaps takes about 85 megabytes. A scene with many of them can exhaust memory on mobile or low-end GPUs. Compress, reduce sizes where detail is not visible, share atlases and avoid duplicate copies.
related: texture-compression, mipmaps, texture-atlas, texture-streaming
src: godot:tutorials/assets_pipeline/importing_images

@ texture-compression
name: Texture compression
level: 2
short: GPU-native formats that shrink textures to a fraction of their size and are decoded in hardware.
full: Desktop GPUs use block formats such as BC7, and mobile GPUs use ETC2 or ASTC. Godot imports with VRAM compression to cut memory and bandwidth. The trade-off is small quality loss, with particular care for normal maps and gradients.
related: texture-memory, mipmaps, normal-map, texture-atlas
src: godot:tutorials/assets_pipeline/importing_images; wiki:Texture_compression

@ mipmaps
name: Mipmaps
level: 2
short: Pre-shrunk copies of a texture used when the surface is far away or small on screen.
full: They avoid shimmering and aliasing and make memory access faster, at about a third more memory. Without them, distant textures sparkle. The GPU picks the level based on how many texels fall on a pixel. Disable them only for UI or pixel art that is always drawn at scale one.
related: texture-memory, texture-compression, anti-aliasing
src: wiki:Mipmap

@ texture-atlas
name: Texture atlas
level: 2
short: Packing many small textures into one larger image so they can share a material.
full: Objects using the same atlas can be drawn together, cutting draw calls and state changes. It is common for sprites, UI and modular props. Watch for bleeding at the edges between packed regions and for mipmaps blending neighbors.
related: draw-call, texture-memory, uv-unwrap, batching
src: wiki:Texture_atlas

@ batching
name: Batching
level: 2
short: Combining many small draw operations into fewer, larger ones.
full: For 2D, engines merge sprites that share a texture and material into one call automatically. For 3D, you batch by sharing materials, merging static meshes or using instancing. The rule is to keep similar things together and avoid switching state between them.
related: draw-call, instancing, texture-atlas, multimesh
src: godot:tutorials/performance/optimizing_3d_performance

@ cache-miss
name: Cache miss
level: 3
short: The CPU waiting for data that is not in its fast cache and must come from slow main memory.
full: Memory access is far slower than arithmetic, so scattered data makes processors idle. Iterating over objects spread across the heap causes misses; iterating over a packed array does not. It is the reason data-oriented designs beat naive object graphs in hot loops.
related: data-locality, entity-component-system, update-method, profiling
src: wiki:CPU_cache

@ allocation-churn
name: Allocation churn
level: 2
short: Creating and discarding many short-lived objects every frame.
full: Constantly allocating arrays, dictionaries or nodes adds CPU work and can cause hitches. In scripts, create things once and reuse them, or keep them in pools. Look for allocations inside process functions and in loops that run per enemy per frame.
ai: Generated GDScript often builds new arrays and dictionaries inside per-frame functions. Hoist them out.
related: object-pool, hitching, update-method, frame-budget
src: godot:tutorials/performance/cpu_optimization

@ hitching
name: Hitching
level: 2
short: Occasional long frames that cause visible stutter even when the average frame rate is high.
full: Players notice spikes more than averages. Causes include loading assets mid-game, compiling shaders for the first time, garbage creation and physics spikes. Look at frame-time graphs rather than frames per second, and move heavy work to loading screens or background threads.
related: shader-compilation-stutter, async-loading, allocation-churn, frame-pacing, profiling
src: godot:tutorials/rendering/jitter_stutter

@ shader-compilation-stutter
name: Shader compilation stutter
level: 3
short: A hitch the first time a material or effect is drawn because its pipeline must be compiled.
full: GPUs need compiled pipelines for each combination of mesh, material and state. If one is first needed during play, the frame stalls. Engines mitigate this with precompilation at load and fallback shaders. Warm up effects during a loading screen.
related: hitching, shader, async-loading
src: godot:tutorials/performance/pipeline_compilations

@ frame-pacing
name: Frame pacing
level: 3
short: Delivering frames at an even rhythm, which matters more for smoothness than raw frame rate.
full: Sixty frames per second with uneven spacing looks worse than a steady thirty. Mismatched refresh rates, unstable delta time and uneven physics steps cause judder. Vsync, frame limiters and physics interpolation help keep intervals regular.
related: vsync, physics-interpolation, delta-time, hitching
src: godot:tutorials/rendering/jitter_stutter

@ vsync
name: Vertical sync
level: 2
short: Waiting for the display's refresh before showing a new frame, which prevents screen tearing.
full: Without it the screen can show parts of two frames at once. With it, frames wait for the display, which can add latency and halve the frame rate when you miss a refresh. Adaptive and variable-refresh displays reduce the downside.
related: frame-pacing, frame-budget, resolution-scaling
src: wiki:Vertical_synchronization

@ resolution-scaling
name: Resolution scaling
level: 2
short: Rendering the 3D scene at a lower resolution and upscaling it to the screen.
full: Because pixel cost drives GPU load, rendering at seventy percent can raise the frame rate a lot with moderate quality loss. UI stays sharp because it draws at full resolution. Godot offers bilinear scaling and AMD FidelityFX upscalers that recover detail better than plain stretching.
related: fill-rate, anti-aliasing, frame-budget, bottleneck
src: godot:tutorials/3d/resolution_scaling

@ anti-aliasing
name: Anti-aliasing
level: 2
short: Techniques that smooth jagged edges, each with a different cost and look.
full: Multisample anti-aliasing smooths geometry edges at a memory and fill cost. Temporal anti-aliasing blends across frames and also tames shader shimmer but can blur and ghost. Fast approximate anti-aliasing is cheap and soft. Choose based on art style, platform and budget.
related: mipmaps, fill-rate, resolution-scaling
src: godot:tutorials/3d/3d_antialiasing; wiki:Multisample_anti-aliasing

@ shadow-cost
name: Shadow cost
level: 2
short: Shadows require extra render passes, so they are among the most expensive lighting features.
full: Each shadow-casting light re-renders part of the scene into a shadow map. Directional lights use several cascades, and omni lights draw six faces. Reduce cost with fewer shadowed lights, shorter shadow distance, smaller maps, and baked shadows for static objects.
related: lightmap-baking, draw-distance, global-illumination, bottleneck
src: godot:tutorials/3d/lights_and_shadows; wiki:Shadow_mapping

@ renderer-choice
name: Renderer choice
level: 2
short: Picking between Forward+, Mobile and Compatibility renderers by platform and feature needs.
full: Forward+ is the full-featured desktop renderer. Mobile is tuned for phones and tablets with fewer features and lower cost. Compatibility uses older graphics APIs for the widest hardware and web support. The choice is made early because it limits effects and affects performance.
related: bottleneck, shadow-cost, global-illumination
src: godot:tutorials/rendering/renderers

@ lightmap-baking
name: Lightmap baking
level: 3
short: Precomputing lighting into textures offline so it costs almost nothing at runtime.
full: Static lights and bounce lighting are calculated in the editor and stored per surface. The runtime just samples a texture, giving high quality at low cost. The trade-offs are bake time, extra texture memory, and that lit objects cannot move.
related: global-illumination, shadow-cost, uv-unwrap, texture-memory
src: godot:tutorials/3d/global_illumination/using_lightmap_gi; wiki:Lightmap

@ draw-distance
name: Draw distance
level: 1
short: How far from the camera objects are rendered before being skipped.
full: Setting the camera's far plane and per-object visibility limits removes distant objects from the frame. Hiding the cut with fog or fade helps. It is one of the cheapest levers for large worlds, but it must match the design so important landmarks stay visible.
related: visibility-ranges, level-of-detail, occlusion-culling, frustum-culling
src: godot:tutorials/3d/visibility_ranges

@ texture-streaming
name: Texture streaming
level: 3
short: Loading only the texture detail the camera currently needs, instead of all of it at once.
full: High-resolution mip levels are brought into memory when an object is close, and dropped when it is far. It lets a game use far more texture data than fits in video memory. It adds complexity and can show blurry pop-in if loading cannot keep up.
related: texture-memory, mipmaps, async-loading
src: godot:tutorials/rendering/texture_streaming

@ async-loading
name: Asynchronous loading
level: 2
short: Loading assets in the background while the game keeps running.
full: Loading a big scene on the main thread freezes the game. Requesting the load in a thread and polling for completion keeps frames flowing, typically under a progress indicator. Instancing the loaded scene can itself be costly, so spread that work out too.
related: hitching, threading, texture-streaming, resource
src: godot:tutorials/io/background_loading

@ threading
name: Threading
level: 3
short: Running work on more than one CPU thread to use multiple cores.
full: Offloading heavy computation such as pathfinding or procedural generation keeps the main thread free. The hard part is safety: engine objects are often not thread-safe, so results are handed back at defined points. Threads help only when the work is large enough and truly independent.
ai: Agents add threads to fix slowness that is really a bad algorithm. Measure before parallelizing.
related: async-loading, bottleneck, rendering-server, big-o
src: godot:tutorials/performance/using_multiple_threads; godot:tutorials/performance/thread_safe_apis

@ rendering-server
name: Servers
level: 3
short: Godot's low-level APIs for rendering, physics and audio, which bypass nodes for speed.
full: Behind the node tree sit servers that do the real work. Talking to them directly avoids per-node overhead and is useful for tens of thousands of simple objects. It is more code and gives up conveniences, so it is a late-stage optimization.
related: multimesh, threading, update-method
src: godot:tutorials/performance/using_servers

@ collision-shape-cost
name: Collision shape cost
level: 2
short: Primitive shapes are far cheaper to test than detailed mesh shapes.
full: Boxes, spheres and capsules collide quickly and robustly, while triangle-mesh and complex convex shapes cost much more. Use simple shapes approximating the visual mesh, and keep moving bodies on primitives. Concave mesh shapes suit static level geometry only.
related: rigid-body, collision-layers, collision-mesh
src: godot:tutorials/physics/collision_shapes_3d

@ navigation-cost
name: Navigation cost
level: 3
short: Pathfinding cost grows with map size, agent count and how often paths are recomputed.
full: Many agents requesting paths every frame can swamp the CPU. Reduce update rates, share paths, use coarser navigation meshes and limit avoidance to nearby agents. Godot's navigation server can run queries in threads.
related: pathfinding, big-o, threading, navmesh
src: godot:tutorials/navigation/navigation_optimizing_performance

@ big-o
name: Big O notation
level: 2
short: A way to describe how the cost of an algorithm grows as the input grows.
full: Checking every enemy against every other enemy is quadratic: double the enemies, quadruple the work. Spatial partitions bring it near linear. Big O tells you whether a design will survive scale, though constants still matter for small inputs.
related: spatial-partition, premature-optimization, navigation-cost, profiling
src: wiki:Big_O_notation

@ premature-optimization
name: Premature optimization
level: 1
short: Speeding up code before you know it matters, which costs clarity and often changes nothing.
full: Knuth's warning is about optimizing the wrong thing. First make it correct and clear, then measure, then fix the few hot spots that matter. Choosing a sensible algorithm early is not premature; hand-tuning code nobody ran a profiler on is.
ai: Agents offer micro-optimizations that make code harder to read for no measurable gain. Ask for numbers.
related: profiling, big-o, tactical-programming, obvious-code
src: wiki:Program_optimization
