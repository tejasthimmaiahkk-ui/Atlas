# kind: challenges
# track: pipeline

@ ch-first-export
name: A door from Blender to Godot
engine: both
level: 1
goal: Export a prop from Blender as glTF and confirm it arrives in Godot at the right size, orientation and origin.
why: This round trip is the foundation of the whole art pipeline, and small errors in it multiply across every asset.
step: Model a door 0.9 metres wide and 2 metres high with its origin at the hinge.
step: Apply scale and rotation.
step: Export it as a binary glTF file.
step: Import it in Godot and place it next to a 1.8 metre capsule that stands in for the player.
step: Rotate the door around its origin to check the hinge.
pass: The door is about 2 metres high next to the capsule.
pass: The origin is at the hinge.
pass: The scale is one on every axis in Godot.
pass: Materials arrive with the right colours.
pass: You wrote down the exporter settings you used.
hint: In Blender, apply scale with the apply menu and check that the scale reads one in the side panel.
stretch: Try FBX as well and compare what changes.
terms: gltf, apply-transforms, pivot-origin, units-and-scale
lessons: pl-export

@ ch-collision-import
name: Collision and navigation from names
engine: both
level: 2
goal: Use naming suffixes so Godot generates collision and navigation from your Blender scene automatically.
why: It moves gameplay setup into the art file, where it is versioned with the asset and repeatable.
step: Model a small room with walls, a floor and a pillar.
step: Add simple collision shapes named with the importer's suffixes, such as -col or -convcol. The import documentation lists them.
step: Add a navigation mesh object with the matching suffix.
step: Import the scene and look at the nodes Godot generated.
step: Walk a character body into the walls and across the floor, and send an agent across the navigation mesh.
pass: Collision is generated with no manual editing in Godot.
pass: The collision shapes are simpler than the visual meshes.
pass: A navigation agent can find a path across the floor.
pass: Your naming scheme is documented in a short table.
hint: The page on node type customization when importing lists every suffix and what it does.
stretch: Make a rigid-body prop through a suffix as well.
terms: collision-mesh, naming-conventions, navmesh
lessons: pl-conventions

@ ch-uv-bake
name: Bake a normal map from a sculpt
engine: blender
level: 3
goal: Bake a normal map and ambient occlusion from a high-poly sculpt onto a low-poly mesh, and use them in Godot.
why: Baking is how a few thousand triangles carry the detail of millions, and it fails in instructive ways.
step: Sculpt or take a detailed rock or head to use as the high-poly source.
step: Retopologize it to roughly one or two thousand triangles.
step: Unwrap the low-poly mesh with no overlaps and some margin.
step: Bake the normal map and ambient occlusion in Cycles, with the high-poly as the selected source and the low-poly as the active target.
step: Import the low-poly mesh and the maps in Godot and check them under a moving light.
pass: The low-poly mesh shows the detail under a moving light.
pass: There are no visible seams at the UV borders.
pass: Your baking settings are recorded.
pass: The triangle count is compared with the high-poly source.
pass: The normal map is set to a non-colour colour space.
hint: If the bake shows streaks or dark patches, raise the extrusion distance or use a cage.
stretch: Pack ambient occlusion, roughness and metallic into one texture.
terms: texture-baking, normal-map, uv-unwrap, retopology, ambient-occlusion
lessons: pl-baking

@ ch-rig-export
name: Rig a character and export three clips
engine: both
level: 3
goal: Rig a simple character, export three actions and use them in an AnimationTree in Godot.
why: A rig that survives the trip to the engine, with clean names and clips, is what makes animation work repeatable.
step: Model or take a simple low-poly character.
step: Build an armature with clear bone names and skin the mesh with weight painting.
step: Make three short looping actions: idle, walk and jump.
step: Keep every action so it exports as its own clip, and choose an exporter mode that produces separate animations.
step: Import the character, check the animations in the list and wire them to a state machine.
pass: The bone count is within your stated budget, for example 40 bones, with at most four influences per vertex.
pass: Three clips import with the right names and loop settings.
pass: The character deforms cleanly at the extremes of each clip.
pass: No bone carries a non-uniform scale.
hint: If a clip is missing after import, check that its action is still referenced, for example by a fake user or an animation track.
stretch: Retarget the same animations to a second character.
terms: armature-rigging, weight-painting, nla-and-actions, animation-blending
lessons: pl-rigging

@ ch-asset-validator
name: A Blender asset validator
engine: blender
level: 3
goal: Write a Blender Python script that checks selected objects against your asset rules and prints a report before export.
why: A validator turns your style guide into something enforced, and it is a good task to hand to an agent as long as you review it.
step: Write down your rules: scale applied, triangle count under budget, UVs present, names matching a pattern and no n-gons.
step: Write a script that loops over the selected mesh objects and checks each rule.
step: Print a readable report with pass or fail per object and per rule.
step: Run it on a copy of a scene that contains deliberate violations.
step: Add an optional flag that fixes the safe problems, such as applying scale, and leaves the rest alone.
pass: Each rule catches a deliberate violation.
pass: The report names the object and the rule.
pass: The script changes nothing unless the flag is set.
pass: You can run it from the command line in background mode.
hint: Count triangles with the sum over faces of the vertex count minus two.
stretch: Ask an agent to add two more rules, then review its changes against the API documentation for your Blender version.
terms: asset-validation, blender-python-api, naming-conventions, triangle-budget, apply-transforms
lessons: pl-automation
