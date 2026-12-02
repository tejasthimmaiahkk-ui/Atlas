# kind: challenges

@ ch-first-shader
name: A scrolling shader with uniforms
track: shaders-vfx
engine: godot
level: 1
goal: Write a scrolling-texture shader with uniforms, then drive it from the inspector and from a script.
why: Every later shader is a variation on this one: inputs from outside, a little maths, a colour out.
step: Create a MeshInstance3D with a plane and give it a ShaderMaterial with a new spatial shader.
step: Set ALBEDO from a texture uniform and a colour uniform declared with the source_color hint.
step: Scroll the UV by TIME multiplied by a speed uniform.
step: Pulse the emission with a sine of TIME and an intensity uniform.
step: Change the speed and the pulse from a script when a key is pressed.
pass: The shader compiles with no warnings.
pass: Speed, tint and pulse are uniforms you can edit in the inspector.
pass: The script changes at least one uniform at runtime with set_shader_parameter.
pass: The texture repeats without a visible seam.
hint: In Godot 4 repeating is a hint on the sampler uniform, such as repeat_enable, rather than a property of the texture alone.
stretch: Rebuild the same effect as a visual shader and compare how readable each version is.
terms: shader, uniform, uv-scrolling, visual-shader, fragment-shader
lessons: s-first-shader

@ ch-material-study
name: Three materials, two programs
track: shaders-vfx
engine: both
level: 2
goal: Build three PBR materials in Blender, recreate them in Godot and tune until they look alike under the same lighting. Use worn metal, wet stone and woven fabric.
why: Matching across tools teaches you what each PBR input really does, and where the two renderers differ.
step: In Blender build each material with a Principled BSDF using base colour, roughness, metallic and a normal map.
step: Export the maps, or bake them.
step: Build each material in Godot as a StandardMaterial3D with the same maps.
step: Light both scenes with a similar environment and one directional light.
step: Compare side by side and adjust until every difference is explained.
pass: The three materials match closely enough that you have to look for differences.
pass: Albedo has no baked shadows and the normal map has the right orientation.
pass: You document at least one difference you could not remove and why.
hint: If the lighting on a normal map looks inverted, check whether the map came from a tool that uses the other green channel convention.
stretch: Add a clearcoat or subsurface layer and see which properties survive the move.
terms: pbr, albedo, roughness, metallic, normal-map
lessons: s-pbr

@ ch-post-look
name: Three looks for one scene
track: shaders-vfx
engine: godot
level: 2
goal: Create three different looks for one 3D scene using only environment settings, and switch between them with a key.
why: Building looks side by side is the fastest way to learn what each post-processing setting really does.
step: Build or take a small scene with a few lights and materials.
step: Make look A realistic and neutral, with a filmic tone map and subtle glow.
step: Make look B a warm dusk, with colour adjustments, fog and stronger glow.
step: Make look C cold, desaturated and gritty.
step: Switch between the three with a key and compare.
pass: There are three environment resources with distinct tone mapping, glow and adjustment settings.
pass: A key switches between them.
pass: You captured a screenshot of each.
pass: A short paragraph says what each setting did to the mood.
hint: Change one setting at a time and look at the result for ten seconds before the next.
stretch: Add a custom full-screen shader for film grain or a vignette.
terms: tone-mapping, bloom, color-grading, hdr, post-processing
lessons: s-post

@ ch-dissolve-shader
name: A dissolve with a glowing edge
track: shaders-vfx
engine: godot
level: 2
goal: Build a dissolve shader with a noise texture, a threshold uniform and a glowing edge, and trigger it from gameplay.
why: It is the classic first real effect because it ties together uniforms, noise, discard, emission and animation.
step: Add a noise texture to a ShaderMaterial.
step: In the fragment shader sample the noise and discard pixels below the threshold.
step: Add a thin band just above the threshold that writes to emission.
step: Animate the threshold from zero to one with a tween that sets the shader parameter.
step: Trigger the dissolve when an enemy dies and free the node when it finishes.
pass: The surface dissolves smoothly with a visible glowing edge.
pass: Threshold and edge width are uniforms.
pass: The dissolve is started from gameplay code and the node is freed at the end.
pass: Two enemies sharing the same material do not dissolve together.
hint: Materials are shared between instances of a scene, so use an instance uniform or give each enemy its own copy of the material.
stretch: Start the dissolve at the point of the hit, using distance from a world position.
terms: dissolve-effect, procedural-noise, uniform, emission, tween
lessons: s-dissolve

@ ch-water-vertex
name: Stylized water
track: shaders-vfx
engine: godot
level: 3
goal: Build a stylized water surface with vertex waves, depth-based foam and scrolling normal maps.
why: Water combines vertex animation, depth reading and texture scrolling, and it is a common need in games.
step: Create a plane with enough subdivisions for smooth waves.
step: In the vertex shader add two or three sine waves with different directions and speeds, controlled by uniforms.
step: Scroll two normal maps in opposite directions to make ripples.
step: Read the depth texture and add foam where geometry meets the water.
step: Tint the water by depth.
pass: Waves are driven by uniforms.
pass: The surface moves without gaps or tears.
pass: Foam appears where objects meet the water.
pass: Colour deepens with depth.
pass: Frame time stays within your budget on your target machine.
hint: Reading depth needs a sampler declared with the depth texture hint, and the screen-reading shaders page shows how.
stretch: Make a floating object sample the same wave function in a script so it bobs on the surface.
terms: vertex-displacement, depth-buffer, procedural-noise, uv-scrolling
lessons: s-vertex

@ ch-hit-spark-vfx
name: A layered hit effect
track: shaders-vfx
engine: godot
level: 2
goal: Build a hit effect from four separate particle layers, flash, sparks, smoke and debris, and keep overdraw under control.
why: Effects are ensembles with timing, and this exercise teaches you to build one layer at a time.
step: Make the flash with one particle, a very short life, an additive look and a scale curve.
step: Make about 20 sparks with velocity, gravity and a colour curve from white to orange.
step: Make a few smoke puffs with a longer life, soft edges and growth and fade.
step: Make a handful of small debris meshes with gravity.
step: Spawn the whole effect at a hit point, free it when it ends and check the viewport's overdraw view.
pass: Each layer has its own timing and curves.
pass: The total particle count per hit is under 50.
pass: The effect frees itself.
pass: The overdraw view shows no solid blocks of bright colour.
pass: The effect reads clearly at the intended camera distance.
hint: Build and tune one layer alone first, then add the next.
stretch: Pool the effect nodes instead of instancing a new one each time.
terms: particle-system, emitter, curve-over-lifetime, soft-particles, overdraw, particle-trails
lessons: s-particles

@ ch-toon-outline
name: Toon shading with two outlines
track: shaders-vfx
engine: godot
level: 3
goal: Write a toon shader with banded lighting and a rim light, then add an outline in two different ways.
why: Comparing two outline methods on the same models shows the trade-offs better than any description.
step: Write a spatial shader with a light function that snaps the lighting into three bands.
step: Add a rim from one minus the dot product of the normal and the view direction.
step: Add an inverted-hull outline as a second pass drawn with front faces culled.
step: Add a screen-space outline that uses depth and normals in a full-screen pass.
step: Compare the two on a sphere, a cube and a character.
pass: The bands are crisp and adjustable by uniform.
pass: The rim is visible and controlled.
pass: Both outline methods work.
pass: A short note says where each fails, and which one you would ship.
hint: The hull method needs smooth normals, so sharp-edged cubes tear apart.
stretch: Keep the outline thickness constant on screen whatever the distance.
terms: toon-shading, outline-shader, rim-lighting, fresnel, post-processing
lessons: s-stylized

@ ch-shockwave-distortion
name: Shockwave distortion
track: shaders-vfx
engine: godot
level: 3
goal: Create a screen-space shockwave that distorts the image in an expanding ring when something explodes.
why: It is a compact way to learn screen reading, aspect ratio handling and shader timing.
step: Add a full-screen shader that samples the screen texture.
step: Pass in the ring centre in screen coordinates, radius, width and strength as uniforms.
step: Offset the sampling coordinates of pixels near the ring by a function of their distance from it.
step: Animate the radius and fade the strength with a tween.
step: Trigger it at an explosion, converting the world position to a screen position.
pass: The ring expands and fades.
pass: The distortion is limited to a band around the ring.
pass: The ring stays circular at different aspect ratios.
pass: You measured the cost of the effect in the profiler and recorded it.
hint: Multiply the horizontal offset by the aspect ratio to keep the ring round.
stretch: Make it respect depth so that objects in front of the wave are not distorted.
terms: refraction-distortion, post-processing, uniform, tween
lessons: s-screen

@ ch-tween-ui
name: Polish a menu with tweens
track: behavior-feel
engine: godot
level: 1
goal: Polish a simple menu using only tweens: pop-in, hover feedback and a count-up number.
why: It is the cheapest way to learn easing, and menus are where a game's polish is first judged.
step: Make a menu with three buttons and a score label.
step: Pop the buttons in by scaling from 0.8 to 1 with a back easing, staggered.
step: On hover, squash and stretch each button slightly and return it on exit.
step: Count the score up from zero to a target over a second with an ease-out.
step: Add a quick down and up scale on press, plus a sound.
pass: Every motion is a tween with an explicit transition and ease type.
pass: No motion is linear.
pass: Retriggering a tween replaces the old one and never stacks.
pass: Feedback durations are between 0.08 and 0.4 seconds, so the menu feels responsive.
hint: Create a new tween each time and kill the previous one, or interactions will fight.
stretch: Build a small reusable helper with pop, shake and flash functions.
terms: tween, easing, squash-and-stretch, juice
lessons: b-motion

@ ch-platformer-feel
name: Tune a platformer character by feel
track: behavior-feel
engine: godot
level: 2
goal: Build a platformer character with coyote time, jump buffering, variable jump height and tunable acceleration, then tune it by feel.
why: These small rules are the difference between a character that fights you and one that feels like part of your hands.
step: Make a basic character body with run and jump.
step: Add coyote time of about a tenth of a second after leaving a ledge.
step: Add a jump buffer of about a tenth of a second.
step: Cut the upward velocity when the jump button is released early.
step: Add acceleration, braking and stronger gravity while falling.
step: Export every number and make three presets: floaty, snappy and heavy.
pass: Each feature can be toggled so you can feel its absence.
pass: All the numbers are exported.
pass: The three presets feel clearly different.
pass: Another person tried it and you recorded what they said.
hint: Decide whether you count time in physics frames or in seconds, and use the same unit everywhere.
stretch: Add wall slide and wall jump using the same buffering rules.
terms: coyote-time, input-buffering, variable-jump-height, acceleration-curve, character-body
lessons: b-controller

@ ch-impact-juice
name: Layered impact feedback
track: behavior-feel
engine: godot
level: 2
goal: Add layered feedback to a melee hit, and toggle each layer to learn what it contributes.
why: You cannot tune juice by reading about it. You learn it by switching layers on and off and watching the same hit change.
step: Start with a hit that only subtracts health.
step: Add a hit stop of three to five frames on the attacker and the target.
step: Add a trauma-based screen shake that decays.
step: Add a squash on the target and a white flash.
step: Add particles and a sound with a random pitch.
step: Add debug keys that toggle each layer.
pass: There are five layers and each one can be switched off separately.
pass: Hit stop does not freeze the interface or the audio.
pass: The shake decays smoothly and is capped.
pass: You wrote one line on what each layer added.
pass: An option reduces or disables the shake.
hint: Slowing the whole game with Engine.time_scale affects everything, so restore it from a timer that ignores time scale, including if the player dies during the pause.
stretch: Scale the strength of each layer with the damage dealt.
terms: hit-stop, screen-shake, squash-and-stretch, juice, audio-feedback
lessons: b-impact

@ ch-camera-rig
name: A camera rig that feels right
track: behavior-feel
engine: godot
level: 2
goal: Build a camera rig with a dead zone, frame-rate independent smoothing, look-ahead and a separate shake layer.
why: The camera is what every other effect is seen through, so a poor one spoils everything.
step: Make the camera follow the player with smoothing.
step: Replace a fixed lerp factor with an exponential form that uses delta.
step: Add a dead zone in which the player can move without moving the camera.
step: Add a look-ahead in the direction of velocity, smoothed.
step: Add a trauma-based shake applied as an offset that does not change the follow target.
pass: The camera feels the same at 30, 60 and 144 frames per second.
pass: There is no jitter at constant speed.
pass: The look-ahead returns to centre when the player stops.
pass: The camera returns to exactly the follow position after a shake.
hint: lerp with a constant such as 0.1 each frame depends on frame rate. Use one minus the exponential of minus speed times delta.
stretch: Add room limits with smooth transitions.
terms: camera-follow, camera-lookahead, interpolation, spring-damper, screen-shake
lessons: b-camera

@ ch-animation-tree
name: Locomotion with an AnimationTree
track: behavior-feel
engine: godot
level: 2
goal: Build a locomotion blend space and action states in an AnimationTree, driven only by parameters from code.
why: Separating what the character does from how it looks is the key to animation that does not turn into a tangle.
step: Take or make three clips: idle, walk and run. Sprite animations work as well as skeletal ones.
step: Create an AnimationTree with a state machine at its root.
step: Put a blend space with the three clips inside a locomotion state and drive it by speed.
step: Add jump and attack states with transitions and blend times.
step: Drive everything from code through parameters, with no direct animation player calls.
pass: Locomotion blends smoothly by speed.
pass: Transitions have conditions and blend times.
pass: Code sets parameters only.
pass: An attack can interrupt locomotion and return to it correctly.
hint: The playback object of a state machine has a travel function that finds a path to a named state.
stretch: Make an upper-body-only attack by filtering the blend to certain bones.
terms: state-machine-animation, animation-blending, root-motion, state-machine
lessons: b-animation

@ ch-spring-tail
name: A spring-driven tail
track: behavior-feel
engine: godot
level: 3
goal: Add secondary motion to a character with a chain of springs, so a tail or antenna follows with lag and overshoot.
why: It shows procedural animation at its simplest, and the same springs drive cameras, UI and cloth-like details.
step: Create a chain of five nodes attached to a character.
step: Simulate each node as a spring and damper toward a target defined by the one before it.
step: Expose stiffness and damping as parameters.
step: Integrate in the physics process with a fixed step.
step: Tune three presets: stiff, bouncy and heavy.
pass: The chain follows with visible lag and overshoot, then settles.
pass: Velocity does not explode at low frame rates.
pass: The tuning values are exposed.
pass: The three presets look distinct.
hint: If it explodes, lower the time step or raise the damping, because stiff springs need small steps.
stretch: Make the chain react to the same wind value used by your grass.
terms: spring-damper, follow-through, procedural-animation, fixed-timestep
lessons: b-procedural-anim

@ ch-patrol-ai
name: An enemy that patrols, sees and searches
track: behavior-feel
engine: godot
level: 2
goal: Build an enemy that patrols between points on a navigation mesh, sees the player with a view cone and line of sight, chases, and gives up after losing sight.
why: It combines navigation, perception, state and debugging, which is most of everyday enemy AI.
step: Bake a navigation mesh for a small level.
step: Give the enemy a navigation agent and move it between patrol points.
step: Add vision: a distance check, an angle check with the dot product and a raycast for line of sight.
step: On sight, chase the player and update the target only a few times a second.
step: On losing sight, go to the last seen position, wait, then return to patrol.
step: Draw the view cone, the current state and the target in a debug view.
pass: States are explicit: patrol, chase and search.
pass: The enemy does not see through walls.
pass: Path updates are rate-limited.
pass: The enemy gives up after a timeout.
hint: Cast the ray from eye height rather than the feet, so low obstacles do not block sight by mistake.
stretch: Add hearing with noise events that have a radius.
terms: pathfinding, navmesh, perception, steering-behaviors, dot-product, raycast
lessons: b-navigation

@ ch-behavior-tree
name: A small behavior tree
track: behavior-feel
engine: godot
level: 3
goal: Implement a small behavior tree for an enemy in GDScript, with selector, sequence and leaf nodes and a visible active path.
why: Building one yourself removes the mystery, and you will recognise the same shape in any engine's AI tools.
step: Define a base node with a tick function that returns success, failure or running.
step: Implement a sequence and a selector.
step: Write leaves for can-see-player, move-to-player, attack and patrol.
step: Compose a selector of a sequence of seeing, moving and attacking, followed by patrol.
step: Show the active path on screen.
pass: The tree is built from reusable nodes rather than nested conditions.
pass: The running result is handled correctly.
pass: Changing the tree layout changes behavior without editing the leaves.
pass: The active path is displayed.
hint: Keep leaves tiny so they read like words.
stretch: Add a cooldown decorator and an inverter.
terms: behavior-tree, state-machine, perception
lessons: b-decisions
