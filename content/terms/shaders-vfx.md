# kind: terms
# track: shaders-vfx

@ shader
name: Shader
level: 1
short: A small program that runs on the GPU to decide how vertices move and how pixels are colored.
full: Shaders are how every surface, light effect and post-process gets its look. They run in parallel for thousands of vertices or millions of pixels at once, which is why they are fast and why they cannot easily share state. Godot has its own shading language modeled on GLSL, and you can also build shaders from nodes.
ai: Models mix up Godot 3 and Godot 4 shader syntax, for example hint_color which became source_color, and the old SCREEN_TEXTURE built-in. Check against the 4.x reference.
related: vertex-shader, fragment-shader, uniform, visual-shader, shader-compilation-stutter
src: godot:tutorials/shaders/introduction_to_shaders; wiki:Shader
eng: unity=Shader Graph, HLSL and ShaderLab; unreal=Material Editor and HLSL; blender=Shader Editor nodes

@ vertex-shader
name: Vertex shader
level: 2
short: The stage that runs once per vertex and decides where it ends up on screen.
full: It can move, bend or scale geometry before it is drawn, which is how wind in grass, waves in water and flags in the breeze work without changing the mesh. Whatever it computes can be passed to the fragment stage. Because it runs per vertex, detail is limited by how many vertices the mesh has.
related: fragment-shader, vertex-displacement, varying, rasterization
src: godot:tutorials/shaders/shader_reference/spatial_shader; godot:tutorials/shaders/your_first_shader/your_first_3d_shader

@ fragment-shader
name: Fragment shader
level: 2
short: The stage that runs once per covered pixel and decides its final color.
full: This is where textures are sampled, lighting is applied and most visual effects live. It runs for every pixel an object covers, so complex math here multiplies by screen resolution and overdraw. Optimize it first when the GPU is the bottleneck.
related: vertex-shader, fill-rate, overdraw, uniform, pbr
src: godot:tutorials/shaders/shader_reference/spatial_shader

@ uniform
name: Uniform
level: 1
short: A value you pass into a shader from outside, such as a color, a texture or a time.
full: Uniforms are the controls on a shader. In Godot they show up in the inspector and can be changed from scripts or animations, which is how you fade a dissolve or flash a hit. They are constant across a draw call. Global uniforms share one value across many shaders.
related: shader, dissolve-effect, uv-scrolling, curve-over-lifetime
src: godot:tutorials/shaders/shader_reference/shading_language

@ varying
name: Varying
level: 3
short: A value computed per vertex that is interpolated across the triangle and read per pixel.
full: Varyings carry data from the vertex stage to the fragment stage, such as world position, a wind mask or custom color. The GPU blends the vertex values smoothly across the surface. They are the bridge between the two stages.
related: vertex-shader, fragment-shader, vertex-displacement
src: godot:tutorials/shaders/shader_reference/shading_language

@ rasterization
name: Rasterization
level: 3
short: Turning triangles into the grid of pixels they cover on screen.
full: The GPU projects each triangle to the screen, finds the pixels inside it and runs the fragment shader for each. It is the fast, approximate method real-time games use, as opposed to ray tracing. Understanding it explains overdraw, aliasing and why depth ordering needs a buffer.
related: vertex-shader, fragment-shader, depth-buffer, overdraw
src: wiki:Rasterisation

@ pbr
name: Physically based rendering
level: 1
alias: PBR
short: A shading approach that models how real materials reflect light, so they look right under any lighting.
full: Instead of faking highlights per scene, you describe a material with measurable properties such as base color, roughness and metalness, and the renderer handles the light. Materials then stay consistent from sunlight to caves. The standard workflow is shared by Blender, Godot, Unity and Unreal, which makes asset transfer predictable.
related: albedo, roughness, metallic, normal-map, fresnel
src: godot:tutorials/3d/standard_material_3d; wiki:Physically_based_rendering
eng: unity=Standard and Lit shaders; unreal=Default Lit material; blender=Principled BSDF

@ albedo
name: Albedo
level: 1
short: The base color of a surface, without lighting or shadows painted in.
full: Albedo should be flat, evenly lit color information. Baked-in shadows or highlights in it fight with real-time lighting and look wrong when the light moves. Keep values in a plausible range, since pure black and pure white do not exist in the real world.
related: pbr, roughness, metallic, emission
src: godot:tutorials/3d/standard_material_3d

@ roughness
name: Roughness
level: 1
short: How blurry a surface's reflections are, from mirror-smooth to fully diffuse.
full: A low value gives sharp, small highlights like polished metal or wet stone. A high value spreads light out like chalk. Roughness variation, such as scratches and smudges, is a major source of realism and often matters more than the color.
related: metallic, pbr, specular-highlight, normal-map
src: godot:tutorials/3d/standard_material_3d

@ metallic
name: Metallic
level: 1
short: Whether a surface behaves like a metal, which reflects tinted light and has no diffuse color.
full: Real materials are almost always either metal or not, so the value is usually zero or one, with in-between values for transitions such as dirt on metal. Metals take their reflection color from the albedo. Mixing up the maps is a common cause of materials that look plastic or dull.
related: roughness, albedo, pbr, fresnel
src: godot:tutorials/3d/standard_material_3d

@ normal-map
name: Normal map
level: 2
short: A texture that fakes fine surface bumps by changing the direction the light thinks a surface faces.
full: It stores a direction per pixel, so a flat low-poly wall can look like carved stone under light. It does not change the silhouette. Baked from a high-detail model, it is the main way to get detail cheaply. The green channel convention differs between tools, and a wrong one makes lighting look inverted.
related: pbr, texture-compression, cross-product, triplanar-mapping
src: wiki:Normal_mapping; godot:tutorials/3d/standard_material_3d

@ emission
name: Emission
level: 1
short: Light given off by the surface itself, used for screens, lava and glowing details.
full: Emission adds color regardless of lighting. By itself it does not light neighbors in real-time rendering, but bloom makes it glow, and global illumination can make it cast light. Values above one, in high dynamic range, are what give bright emissive details their punch.
related: bloom, hdr, global-illumination, albedo
src: godot:tutorials/3d/standard_material_3d

@ ambient-occlusion
name: Ambient occlusion
level: 2
short: Darkening of creases and contact areas where ambient light would be blocked.
full: Corners, cracks and the spots where objects meet the ground get less light and look grounded when shaded dark. It can be baked into a texture or computed on screen at runtime. It adds depth cheaply but is not true shadowing, and too much looks dirty.
related: lightmap-baking, global-illumination, post-processing, depth-buffer
src: wiki:Ambient_occlusion; godot:tutorials/3d/environment_and_post_processing

@ fresnel
name: Fresnel effect
level: 2
short: Surfaces reflect more at grazing angles than when viewed head-on.
full: Look at a lake straight down and you see through it; look across it and you see sky. The effect is built into physically based shading and is also used on its own for rim glows and force fields, using the dot product of the view direction and the surface normal. A cheap approximation by Schlick is widely used.
related: dot-product, rim-lighting, pbr, specular-highlight
src: wiki:Fresnel_equations; wiki:Schlick's_approximation

@ rim-lighting
name: Rim lighting
level: 2
short: A bright edge along the silhouette of an object, used to separate it from the background.
full: It comes from lights behind the subject, or is faked in a shader with a Fresnel-like term. It adds drama and readability to characters and pickups. Subtle rims look professional; strong ones look like a cheap glow.
related: fresnel, toon-shading, outline-shader, emission
src: godot:tutorials/3d/standard_material_3d

@ specular-highlight
name: Specular highlight
level: 2
short: The bright spot where a light reflects directly towards the viewer.
full: Its size and sharpness follow roughness. Highlights tell the eye what a material is made of: tight and bright for glass, broad and soft for leather. Stylized shaders often replace them with hard-edged shapes.
related: roughness, fresnel, pbr, toon-shading
src: wiki:Specular_highlight

@ tone-mapping
name: Tone mapping
level: 2
short: Squeezing the wide range of brightness a scene can have into what a display can show.
full: Lighting is computed in high dynamic range, where the sun can be thousands of times brighter than shadows. Tone mapping compresses that for the screen with a curve that rolls off highlights gracefully. The curve you pick, such as Filmic or ACES, strongly shapes the mood and color of the whole game.
related: hdr, bloom, color-grading, post-processing
src: wiki:Tone_mapping; godot:tutorials/3d/environment_and_post_processing

@ hdr
name: High dynamic range
level: 2
short: Rendering with brightness values beyond the 0 to 1 range of a normal screen.
full: Keeping lighting values above white lets bright lights stay bright through blur and bloom and lets exposure change naturally. The final image is tone mapped back to displayable values. HDR rendering is why glowing materials can exceed white and still look smooth.
related: tone-mapping, bloom, emission, post-processing
src: godot:tutorials/3d/high_dynamic_range; wiki:High-dynamic-range_rendering

@ bloom
name: Bloom
level: 1
alias: glow
short: A soft halo around very bright areas that mimics light spilling in a camera or eye.
full: Bright pixels are blurred and added back to the image, which makes lights, sparks and magic feel intense. In Godot it is called glow and is part of the environment. It works best with true high dynamic range values and a restrained threshold, because overuse smears everything.
related: emission, hdr, post-processing, tone-mapping
src: godot:tutorials/3d/environment_and_post_processing; wiki:Bloom_(shader_effect)
eng: unity=Bloom in the Volume system; unreal=Bloom in Post Process Volume

@ color-grading
name: Color grading
level: 2
short: Adjusting colors across the whole image to set mood, like a film colorist.
full: Contrast, saturation, tints and curves give a game a consistent look, such as warm dusk or cold sterile corridors. A color lookup table lets artists grade in an image editor and import the result. Grade last, after tone mapping, and keep it subtle enough to keep colors readable.
related: tone-mapping, post-processing, hdr, taste
src: wiki:Color_grading; godot:tutorials/3d/environment_and_post_processing

@ post-processing
name: Post-processing
level: 1
short: Effects applied to the finished image, such as bloom, color grading, blur or vignette.
full: After the scene is drawn, full-screen passes modify it. Each pass costs a full-screen's worth of pixels, so use the few that matter. In Godot you add built-in effects through the environment or write your own with a full-screen quad and a screen texture.
related: bloom, color-grading, tone-mapping, fill-rate, refraction-distortion
src: godot:tutorials/shaders/custom_postprocessing; godot:tutorials/3d/environment_and_post_processing
eng: unity=Volumes and Renderer Features; unreal=Post Process Volume; blender=Compositor

@ depth-buffer
name: Depth buffer
level: 2
short: A per-pixel record of how far the nearest surface is, used to decide what is in front.
full: When two surfaces overlap, the GPU keeps the nearer one by comparing depth. The buffer also powers effects that need to know distances, such as soft particles, fog and ambient occlusion. Limited precision causes z-fighting, where two close surfaces flicker.
related: rasterization, soft-particles, ambient-occlusion, volumetric-fog
src: wiki:Z-buffering

@ screen-space-reflections
name: Screen-space reflections
level: 3
short: Reflections computed from what is already visible on screen.
full: The renderer marches along the reflected ray through the depth buffer and reuses pixels it has already drawn. It gives convincing wet floors cheaply, but cannot reflect anything off screen or behind objects, so reflection probes fill the gaps. Edge artifacts are the usual cost.
related: reflection-probe, depth-buffer, roughness, post-processing
src: godot:tutorials/3d/environment_and_post_processing

@ volumetric-fog
name: Volumetric fog
level: 2
short: Fog that fills 3D space and interacts with lights, producing visible shafts of light.
full: Light passing through the medium scatters, which creates god rays and moody atmosphere. Godot computes it in a grid of cells in front of the camera, so cost depends on the volume's resolution and range. Local fog volumes let you add pockets of mist where the art needs them.
related: global-illumination, shadow-cost, post-processing, depth-buffer
src: godot:tutorials/3d/volumetric_fog

@ particle-system
name: Particle system
level: 1
short: A generator of many small, short-lived objects for fire, smoke, sparks and magic.
full: An emitter spawns particles with random starting values, and each particle then follows rules for its lifetime, such as velocity, size and color. Thousands are updated on the GPU at once. A good effect layers several systems, with a flash, a burst, smoke and sparks, each with its own timing.
related: emitter, curve-over-lifetime, soft-particles, particle-trails, overdraw
src: godot:tutorials/3d/particles/creating_a_3d_particle_system; wiki:Particle_system
eng: unity=Particle System and VFX Graph; unreal=Niagara; blender=Particle system and Geometry Nodes

@ emitter
name: Emitter
level: 1
short: The source of particles, defining where, how fast and in what shape they appear.
full: Emission shape, rate, burst count, spread and initial velocity decide the character of an effect. One-shot emitters suit explosions and impacts, while continuous ones suit fire and rain. Inheriting velocity from a moving object keeps trails attached.
related: particle-system, curve-over-lifetime, particle-trails
src: godot:tutorials/3d/particles/properties

@ curve-over-lifetime
name: Curve over lifetime
level: 2
short: A graph that changes a particle's size, color or speed across its life.
full: Good effects are rarely constant. Smoke grows and fades, sparks shrink and cool from white to orange to dark. Editing these curves is where much of the craft is, and the same idea drives easing in animation.
related: particle-system, easing, uniform, emitter
src: godot:tutorials/3d/particles/process_material_properties

@ billboard
name: Billboard
level: 2
short: A flat quad that always turns to face the camera.
full: Particles, distant trees and health bars use billboards to look solid from any angle at the cost of a single quad. Variants lock rotation to the vertical axis for trees. Close up, the flatness gives them away, which is why large smoke sprites need soft edges.
related: particle-system, soft-particles, overdraw
src: godot:tutorials/3d/standard_material_3d

@ soft-particles
name: Soft particles
level: 2
short: Fading a particle out as it nears another surface so it does not cut a hard line.
full: A smoke sprite intersecting a wall shows a sharp edge. By comparing the particle's depth with the scene depth, the shader fades the sprite near the intersection. Godot offers this as proximity fade on materials. It costs a depth lookup per pixel.
related: depth-buffer, particle-system, overdraw, billboard
src: godot:tutorials/3d/standard_material_3d

@ particle-trails
name: Particle trails
level: 2
short: Ribbons that follow each particle's path, for streaks, magic and speed lines.
full: Instead of drawing only the head of a particle, the system draws a strip through its recent positions. Fading width and color along the strip gives comets, sword swipes and glowing wisps. Trails multiply geometry per particle, so keep counts modest.
related: particle-system, emitter, curve-over-lifetime
src: godot:tutorials/3d/particles/trails

@ decal
name: Decal
level: 2
short: A texture projected onto nearby surfaces, used for bullet holes, blood, dirt and signs.
full: Because decals project onto whatever geometry lies inside their box, they wrap complex shapes without custom meshes and can carry albedo, normal and emission. They are cheap per decal but add cost where many overlap, and they cull by distance.
related: normal-map, albedo, overdraw
src: godot:tutorials/3d/using_decals
eng: unity=Decal Projector in URP and HDRP; unreal=Decal Actor

@ dissolve-effect
name: Dissolve effect
level: 2
short: Making a surface vanish progressively using a noise texture and a threshold.
full: Compare a noise value per pixel with a progress uniform: pixels below it are discarded, and a thin band near the threshold glows. Animate the uniform from zero to one and an object burns away or teleports in. It is the standard first shader project because it teaches uniforms, noise and discard together.
related: procedural-noise, uniform, emission, fragment-shader
src: godot:tutorials/shaders/shader_reference/shading_language

@ toon-shading
name: Toon shading
level: 2
short: Lighting that snaps to a few flat bands of tone, giving a cel-animated look.
full: Instead of smooth gradients, light intensity is quantized into steps, often with hard-edged highlights and shadows. Combined with outlines and flat colors it produces a hand-drawn style. It is a stylistic choice that also hides low-resolution textures.
related: outline-shader, rim-lighting, specular-highlight, taste
src: wiki:Cel_shading

@ outline-shader
name: Outline shader
level: 2
short: Drawing an edge line around objects, by an inflated back-face copy or by edge detection on the screen.
full: The inverted hull method draws the mesh again, slightly enlarged and flipped, in a flat color. Screen-space methods detect edges from depth and normals and draw lines over the image. Hull outlines are cheap and break on sharp corners; screen-space outlines handle any mesh but cost a full-screen pass.
related: toon-shading, post-processing, depth-buffer, rim-lighting
src: godot:tutorials/3d/standard_material_3d

@ refraction-distortion
name: Refraction and distortion
level: 3
short: Warping what is behind an object, as in heat haze, water, glass and shockwaves.
full: The shader reads the already-drawn screen, offsets the lookup coordinates by a noise or normal texture, and draws the result back. It needs the screen texture, which in Godot 4 is a hinted uniform. A little goes a long way, and the edges of the effect need fading to avoid hard seams.
ai: Older tutorials use SCREEN_TEXTURE directly, which no longer works the same way in Godot 4.
related: post-processing, procedural-noise, uv-scrolling, normal-map
src: godot:tutorials/shaders/screen-reading_shaders

@ vertex-displacement
name: Vertex displacement
level: 3
short: Moving a mesh's vertices in the shader to animate wind, waves or bulges.
full: Offsetting each vertex by a function of time and position, with sine waves or noise, bends grass, ripples water and makes flags flutter without bones. A vertex color or texture can mask which parts move. It is very cheap and a core technique for large natural scenes.
related: vertex-shader, procedural-noise, multimesh, uv-scrolling
src: godot:tutorials/performance/vertex_animation/animating_thousands_of_fish; godot:tutorials/shaders/making_trees

@ procedural-noise
name: Procedural noise
level: 2
short: Smoothly varying random patterns, such as Perlin and simplex noise, used to make natural-looking variation.
full: Noise drives clouds, terrain, dissolves, wobble and fire. Layering several scales, called octaves, gives richer detail. It can be generated in the shader or baked into a texture. Scrolling it over time animates a flow.
related: dissolve-effect, vertex-displacement, uv-scrolling, refraction-distortion
src: wiki:Perlin_noise; wiki:Simplex_noise

@ uv-scrolling
name: UV scrolling
level: 1
short: Animating a texture by shifting its coordinates over time.
full: Adding time to the UV coordinates makes a texture slide across a surface, which is enough for flowing water, conveyor belts, energy fields and moving clouds. Two layers scrolling at different speeds hide repetition. It is often the first animated shader people write.
related: uniform, procedural-noise, refraction-distortion, uv-unwrap
src: wiki:UV_mapping

@ triplanar-mapping
name: Triplanar mapping
level: 3
short: Texturing a surface by projecting along three axes and blending, so no UVs are needed.
full: It avoids stretched textures on terrain and caves where UV unwrapping is awkward, and lets rocks share one material at any orientation. The cost is three texture samples per pixel and visible blending on some shapes.
related: normal-map, uv-unwrap, fragment-shader, texture-memory
src: godot:tutorials/3d/standard_material_3d

@ subsurface-scattering
name: Subsurface scattering
level: 3
short: Light that enters a material, scatters inside and exits nearby, as in skin, wax and leaves.
full: Without it, skin looks like hard plastic. The effect softens shadows and gives a warm glow where light is thin, such as ears against a backlight. It is approximated in real time with blurred or transmitted light and costs extra per pixel.
related: pbr, roughness, fresnel
src: wiki:Subsurface_scattering; godot:tutorials/3d/standard_material_3d

@ compute-shader
name: Compute shader
level: 3
short: A general-purpose GPU program, not tied to drawing, for massively parallel work.
full: It can simulate thousands of agents, generate noise and terrain, or process textures and buffers far faster than the CPU. Data goes in and out through buffers, and results can feed rendering. It is a larger step in complexity and needs a modern renderer.
related: shader, particle-system, threading, bottleneck
src: godot:tutorials/shaders/compute_shaders

@ visual-shader
name: Visual shader
level: 1
short: Building a shader by connecting nodes in a graph instead of writing code.
full: Nodes for texture, math and lighting are wired together and compile to real shader code. It is a fast way to learn and prototype, and artists can use it without programming. For anything intricate, code is easier to read, version and review.
related: shader, uniform, pbr, dissolve-effect
src: godot:tutorials/shaders/visual_shaders
eng: unity=Shader Graph; unreal=Material Editor; blender=Shader Editor

@ global-illumination
name: Global illumination
level: 2
short: Light that bounces off surfaces and tints and brightens everything around it.
full: Real light bounces, so a red wall casts a red glow on the floor. Games approximate it in several ways: baked lightmaps for static scenes, voxel grids, signed distance fields, or screen-space methods. Each trades quality, dynamic response, setup time and cost differently.
related: lightmap-baking, reflection-probe, ambient-occlusion, shadow-cost, renderer-choice
src: godot:tutorials/3d/global_illumination/introduction_to_global_illumination; wiki:Global_illumination

@ reflection-probe
name: Reflection probe
level: 2
short: A captured snapshot of the surroundings used to give nearby shiny objects reflections.
full: The probe renders the scene into a cube map from its position, and shiny surfaces within its box sample it. It is cheap and works for off-screen content that screen-space reflections cannot see, but reflections are only correct near the probe, so place them where they matter.
related: screen-space-reflections, global-illumination, roughness, pbr
src: godot:tutorials/3d/global_illumination/reflection_probes
