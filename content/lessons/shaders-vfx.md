# kind: lessons
# track: shaders-vfx

@ s-pipeline
name: The graphics pipeline
level: 1
summary: A frame passes through a pipeline. The vertex stage places geometry, rasterization turns triangles into pixels, the fragment stage colours them and the depth buffer decides what is visible. Shaders are the programmable stages, so learning to read the pipeline is learning to read the engine.

This mental model explains much of the vocabulary elsewhere in the course. Overdraw is fragments shaded and then covered, a draw call is a batch sent into the pipeline and a bottleneck is whichever stage is slowest.
outcomes: Name the main pipeline stages in order; Explain what the depth buffer does and why transparent objects are awkward; Say which stage a given effect, such as waves or a rim light, belongs to
terms: rasterization, vertex-shader, fragment-shader, depth-buffer, shader, draw-call
read: godot:tutorials/shaders/introduction_to_shaders|Introduction to shaders; url:Hello Triangle (Learn OpenGL)=https://learnopengl.com/Getting-started/Hello-Triangle; url:The Book of Shaders=https://thebookofshaders.com

@ s-first-shader
name: Your first shaders
level: 1
summary: Write a spatial shader that sets a colour and scrolls a texture, then wire the same values to uniforms so you can drive them from the inspector or from a script. Visual shaders show the same maths as nodes and are a good way to see what is happening.

Know the Godot 4 conventions that older tutorials get wrong. The shader type is declared at the top, colour uniforms use the source_color hint and reading the screen needs a hinted sampler. Then pick one small effect and finish it.
outcomes: Write a shader with a colour uniform and a scrolling texture; Drive a uniform from GDScript and from an animation; Read a visual shader and say what code it stands for
prereq: s-pipeline, g-math
terms: shader, uniform, varying, visual-shader, uv-scrolling, fragment-shader
read: godot:tutorials/shaders/your_first_shader/your_first_3d_shader|Your first 3D shader; godot:tutorials/shaders/your_first_shader/your_first_2d_shader|Your first 2D shader; godot:tutorials/shaders/shader_reference/shading_language|Shading language; godot:tutorials/shaders/visual_shaders|Visual shaders
challenge: ch-first-shader

@ s-pbr
name: Physically based materials
level: 2
summary: PBR describes a surface with a few measurable properties: base colour, roughness, metalness, a normal map for fine detail and optionally emission. Light does the rest, so the same asset looks right in a cave and in daylight.

Most bad-looking materials come from a few mistakes: shadows baked into the albedo, metal and roughness maps swapped, or a normal map with the wrong green channel. Learn to read each map, and judge a material by looking at one channel at a time.
outcomes: Explain what each PBR input controls; Diagnose a flat or plastic-looking material; Build the same material in Blender and in Godot and make them match
prereq: s-first-shader
terms: pbr, albedo, roughness, metallic, normal-map, emission, specular-highlight, fresnel
read: godot:tutorials/3d/standard_material_3d|Standard Material 3D and ORM Material 3D; blender:render/shader_nodes/shader/principled|Principled BSDF; wiki:Physically_based_rendering
challenge: ch-material-study

@ s-lighting
name: Lighting and global illumination
level: 2
summary: Light types, shadows, ambient occlusion and bounce lighting set the mood of a scene. Global illumination supplies the bounce. Godot offers baked lightmaps for static scenes, voxel GI and SDFGI for dynamic ones, and reflection probes for shiny surfaces.

There is no single best option, because each trades quality, flexibility, memory and speed. Choose by what moves in your game and what hardware you target, and fake it with a few well-placed lights when the budget is tight.
outcomes: Choose a global illumination method for a described game; Place a reflection probe so a metal object reflects its surroundings; Explain what ambient occlusion adds that shadows do not
prereq: s-pbr
terms: global-illumination, reflection-probe, ambient-occlusion, screen-space-reflections, subsurface-scattering, lightmap-baking
read: godot:tutorials/3d/global_illumination/introduction_to_global_illumination|Introduction to global illumination; godot:tutorials/3d/global_illumination/using_lightmap_gi|Using lightmap global illumination; godot:tutorials/3d/global_illumination/reflection_probes|Reflection probes; godot:tutorials/3d/lights_and_shadows|Lights and shadows

@ s-post
name: Post-processing and the look
level: 2
summary: The final look of a game is largely decided after the scene is drawn. Tone mapping squeezes high dynamic range into what a display can show, bloom adds glow around bright areas and colour grading sets palette and mood. Fog and volumetric light add depth.

Apply effects in a deliberate order and in moderation: tone map first, keep bloom restrained, grade last. Build two or three looks for the same scene and compare them side by side, which is the fastest way to develop taste.
outcomes: Explain why high dynamic range needs tone mapping; Tune bloom so it supports the image without smearing it; Produce and compare three distinct looks for one scene
prereq: s-pbr
terms: hdr, tone-mapping, bloom, color-grading, post-processing, volumetric-fog
read: godot:tutorials/3d/environment_and_post_processing|Environment and post-processing; godot:tutorials/3d/high_dynamic_range|High dynamic range; godot:tutorials/3d/volumetric_fog|Volumetric fog
challenge: ch-post-look

@ s-dissolve
name: Noise, dissolve and procedural motion
level: 2
summary: A noise texture compared with a threshold is one of the most useful tricks in shaders. Sweep the threshold and a surface dissolves, burns or fades. The same noise, scrolled and layered, drives clouds, water, heat shimmer and magic.

This lesson is where uniforms, emission and discard come together. Drive the threshold from a tween or an animation so effects respond to gameplay.
outcomes: Build a dissolve with a glowing edge; Layer two scrolling noise samples to hide repetition; Drive a shader uniform from a tween
prereq: s-first-shader
terms: procedural-noise, dissolve-effect, uniform, uv-scrolling, emission, tween
read: godot:tutorials/shaders/shader_reference/spatial_shader|Spatial shader reference; url:Noise (The Book of Shaders)=https://thebookofshaders.com/11/; wiki:Perlin_noise
challenge: ch-dissolve-shader

@ s-vertex
name: Vertex animation
level: 3
summary: Moving vertices in the shader animates thousands of objects for almost nothing. Sine waves bend grass and ripple water, noise adds irregularity and vertex colours act as masks so only the tips of leaves move.

Godot's own example animates thousands of fish with a MultiMesh and a vertex shader. The cost is that physics and gameplay do not see the movement, so keep it for visuals.
outcomes: Bend a mesh with a time-based vertex offset; Use a vertex colour as a mask for where motion applies; Explain why vertex animation is invisible to physics
prereq: s-dissolve
terms: vertex-displacement, vertex-colors, vertex-shader, multimesh, billboard, varying
read: godot:tutorials/performance/vertex_animation/animating_thousands_of_fish|Animating thousands of fish; godot:tutorials/shaders/making_trees|Making trees
challenge: ch-water-vertex

@ s-particles
name: Particle systems and effects
level: 2
summary: A good effect is a small ensemble: a flash for impact, a burst of sparks, a puff of smoke, maybe a light and a sound, each with its own timing. GPU particles update thousands of items cheaply, and curves over lifetime shape size, colour and speed.

Overdraw is the usual enemy, because many large transparent quads layered on top of each other burn fill rate. Use soft particles, fewer and larger sprites and shorter lifetimes, and check the effect in a busy scene.
outcomes: Build a multi-layer hit effect from separate emitters; Shape size and colour with curves over lifetime; Find and reduce overdraw in a particle-heavy scene
prereq: s-first-shader
terms: particle-system, emitter, curve-over-lifetime, billboard, soft-particles, particle-trails, overdraw
read: godot:tutorials/3d/particles/creating_a_3d_particle_system|Creating a 3D particle system; godot:tutorials/3d/particles/properties|Particle system properties; godot:tutorials/3d/particles/process_material_properties|Process material properties; godot:tutorials/3d/particles/trails|Particle trails
challenge: ch-hit-spark-vfx

@ s-stylized
name: Stylized rendering
level: 3
summary: Stylization is choosing what to leave out. Toon shading snaps light into bands, outlines add ink, rim light separates a character from the background and flat shapes replace realistic highlights.

A coherent style is worth more than technical realism. Decide a small set of rules for lighting, outlines and colour, then write them down so every asset, whether you or an agent made it, follows the same ones.
outcomes: Build a banded toon shader with a rim light; Add an outline by two different methods and compare them; Write a half-page style rule sheet for your game
prereq: s-pbr, s-post
terms: toon-shading, outline-shader, rim-lighting, fresnel, specular-highlight, taste
read: godot:tutorials/shaders/your_first_shader/your_second_3d_shader|Your second 3D shader; wiki:Cel_shading
challenge: ch-toon-outline

@ s-screen
name: Screen-space effects and decals
level: 3
summary: Some effects need to read what has already been drawn: heat haze and glass refraction, shockwaves, outlines from depth and normals, or fog that thickens near the ground. Godot lets a shader sample the screen and the depth buffer to do this.

Decals project textures onto surfaces to add damage, dirt and signs without new geometry. Both techniques are cheap to try and easy to overdo, so tune them against the performance budget.
outcomes: Sample the screen texture to distort what is behind an object; Use the depth buffer to fade an effect near surfaces; Add decals for damage without extra meshes
prereq: s-post, s-dissolve
terms: refraction-distortion, depth-buffer, decal, post-processing, outline-shader, triplanar-mapping
read: godot:tutorials/shaders/screen-reading_shaders|Screen-reading shaders; godot:tutorials/shaders/custom_postprocessing|Custom post-processing; godot:tutorials/3d/using_decals|Using decals
challenge: ch-shockwave-distortion

@ s-compute
name: Compute shaders and GPU simulation
level: 4
summary: Compute shaders run general programs on the GPU, outside the drawing pipeline. They can simulate flocks, fluids, cellular automata and procedural textures in parallel, far beyond what the CPU can manage.

They also need a modern renderer, careful buffer handling and a way to read results back without stalling. Treat them as an advanced tool: when a profile shows thousands of identical computations, this is the step after MultiMesh.
outcomes: Explain what a compute shader can do that a fragment shader cannot; Describe how data moves between the CPU and a compute shader; Decide whether a simulation belongs on the GPU
prereq: s-vertex, s-particles
terms: compute-shader, flocking, particle-system, bottleneck, threading
read: godot:tutorials/shaders/compute_shaders|Using compute shaders; godot:tutorials/shaders/shader_reference/particle_shader|Particle shader reference
