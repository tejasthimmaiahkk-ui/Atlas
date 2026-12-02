# kind: terms
# track: pipeline

@ gltf
name: glTF
level: 1
short: An open, compact 3D format, often described as the JPEG of 3D, and the best way to move assets into Godot.
full: glTF 2.0 stores meshes, materials, skeletons and animations in a form engines read quickly, as a .glb binary or a .gltf with separate files. Its physically based material model matches Blender's Principled shader well, so assets arrive looking right. It is the recommended route from Blender to Godot.
ai: Agents often suggest FBX or OBJ by habit. For Blender to Godot, glTF is the default choice.
related: fbx, pbr, armature-rigging, asset-validation
src: godot:tutorials/assets_pipeline/importing_3d_scenes/available_formats; url:Khronos glTF=https://www.khronos.org/gltf/

@ fbx
name: FBX
level: 2
short: A widely used proprietary 3D exchange format that Godot can import directly.
full: Many tools and asset stores ship FBX. It carries meshes, skeletons and animations but has quirks in scale, axis and material handling, and its exporters vary by tool. Prefer glTF for new work and use FBX when a source or collaborator requires it.
related: gltf, apply-transforms, units-and-scale
src: godot:tutorials/assets_pipeline/importing_3d_scenes/available_formats; wiki:FBX

@ topology
name: Topology
level: 2
short: How a mesh's vertices, edges and faces are arranged, especially the flow of its edge loops.
full: Clean topology uses mostly quads that follow the form, with loops around joints so a character bends well and a surface subdivides smoothly. For static props, triangle count matters more than elegance. Bad topology causes shading artifacts, pinching in deformation and trouble with UVs.
related: retopology, decimation, triangle-budget, shape-keys
src: wiki:Polygon_mesh

@ retopology
name: Retopology
level: 2
short: Rebuilding a detailed mesh, such as a sculpt, as a clean, low-poly one that follows its shape.
full: A high-resolution sculpt is far too heavy for a game, so you draw a new, efficient mesh over it and bake the detail into textures. Careful retopology puts density where it deforms and removes it where it does not. Blender offers snapping and dedicated tools for it.
related: topology, texture-baking, decimation, triangle-budget
src: blender:modeling/meshes/retopology

@ decimation
name: Decimation
level: 2
short: Automatically reducing a mesh's triangle count while trying to keep its shape.
full: The Decimate modifier collapses edges to simplify geometry. It is quick for distant LODs, rocks and scanned objects, though it ignores edge flow and can wreck UVs and animation. For anything that deforms or is seen up close, hand retopology gives better results.
related: level-of-detail, triangle-budget, retopology, topology
src: blender:modeling/modifiers/generate/decimate

@ vertex-normals
name: Vertex normals
level: 2
short: Per-vertex directions that decide how smooth or faceted a surface looks under light.
full: Shared normals blend lighting across faces for a smooth look, while split normals at hard edges keep crisp corners. Wrong normals cause dark patches, faceting or flipped lighting. Blender lets you control normals directly, and they carry over to the engine through glTF.
related: normal-map, texture-baking, topology, apply-transforms
src: wiki:Normal_(geometry)

@ texture-baking
name: Texture baking
level: 3
short: Rendering detail or lighting from a high-quality setup into textures for a cheap model.
full: You bake normal maps from a sculpt onto a low-poly mesh, plus ambient occlusion, curvature or lighting. The game then shows the detail without the geometry. Baking needs clean UVs without overlaps, and the projection settings must match the cage to avoid artifacts.
related: uv-unwrap, normal-map, ambient-occlusion, lightmap-baking, retopology
src: blender:render/cycles/baking

@ uv-unwrap
name: UV unwrapping
level: 2
short: Flattening a 3D mesh onto a 2D layout so textures can be painted and applied.
full: Seams mark where the surface is cut open, like pattern pieces for a garment. Good UVs minimize stretching, hide seams in unobtrusive places, avoid overlaps when baking and use texture space efficiently. They are the foundation for every texture workflow.
related: uv-seam, texel-density, texture-baking, texture-atlas
src: blender:editors/uv/index; wiki:UV_mapping

@ uv-seam
name: UV seam
level: 2
short: An edge marked as a cut when unwrapping, where the texture is allowed to be discontinuous.
full: Place seams where they are least visible, such as under objects, along hard edges and in natural creases. Too few seams cause stretching; too many waste space and show lines. Hard edges and seams often coincide.
related: uv-unwrap, vertex-normals, texel-density
src: blender:editors/uv/index

@ texel-density
name: Texel density
level: 2
short: How many texture pixels cover each unit of surface, which should be consistent across assets.
full: If one wall has four times the density of its neighbor, the difference is obvious and wastes memory. Pick a target such as 512 pixels per meter, check it across objects and scale UV islands to match, with exceptions for hero assets.
related: uv-unwrap, texture-memory, texture-atlas, asset-validation
src: wiki:Texel_(graphics)

@ apply-transforms
name: Apply transforms
level: 1
short: Baking an object's scale and rotation into its mesh so the object transform becomes neutral.
full: A model scaled to two in Blender but with scale one in its data causes wrong modifier results, odd normals and trouble in the engine. Apply scale and rotation before export, and check that the object origin is where you want it to pivot.
ai: Agents writing export scripts rarely apply transforms first. Check scale in the viewport and the engine.
related: pivot-origin, units-and-scale, modifier-stack, gltf
src: godot:tutorials/assets_pipeline/importing_3d_scenes/model_export_considerations

@ pivot-origin
name: Origin and pivot
level: 1
short: The point an object rotates and scales around, which should sit where the game expects it.
full: A door needs its origin at the hinge, a tree at its base and a character between its feet. The wrong origin makes placement, rotation and animation awkward in the engine. Set origins deliberately in Blender before export.
related: apply-transforms, naming-conventions, collision-mesh
src: godot:tutorials/assets_pipeline/importing_3d_scenes/model_export_considerations

@ units-and-scale
name: Units and scale
level: 1
short: Agreeing that one unit means one meter, so models arrive at the right size.
full: Blender and Godot both treat a unit as a meter by default, but imported assets from other tools may not. Physics, lighting and character controllers depend on real scale. Fix mismatches at the source rather than scaling in the engine.
related: apply-transforms, fbx, asset-validation
src: godot:tutorials/assets_pipeline/importing_3d_scenes/model_export_considerations

@ collision-mesh
name: Collision mesh
level: 2
short: A separate, simplified shape used for physics instead of the detailed visual mesh.
full: Visual meshes are far too complex for physics. Author boxes, convex hulls or a low-poly stand-in, and name them so the importer recognizes them. Godot reads suffixes such as -col and -convcol to generate collision shapes on import.
related: collision-shape-cost, naming-conventions, rigid-body, navmesh
src: godot:tutorials/assets_pipeline/importing_3d_scenes/node_type_customization

@ naming-conventions
name: Naming conventions
level: 1
short: Consistent names for objects, materials and files, which the importer and your team can rely on.
full: Godot uses suffixes in object names to decide what to create: collision, navigation, occluder and more. Beyond that, clear patterns such as prefixes by asset type make large projects searchable and let scripts check them automatically. Decide them early and write them down.
related: collision-mesh, asset-validation, obvious-code, consistency
src: godot:tutorials/assets_pipeline/importing_3d_scenes/node_type_customization

@ modifier-stack
name: Modifier stack
level: 1
short: Blender's ordered list of non-destructive operations applied to a mesh, such as mirror and bevel.
full: Modifiers keep the original mesh intact while adding effects, so you can change settings later. Order matters: mirror before subdivision gives a different result than after. Exporters apply them to the output, so check what ships to the engine.
related: non-destructive-workflow, geometry-nodes, apply-transforms, decimation
src: blender:modeling/modifiers/index

@ non-destructive-workflow
name: Non-destructive workflow
level: 2
short: Working so every earlier decision can still be changed, using modifiers, linked data and procedural steps.
full: Keep an editable master, and generate game-ready versions from it by script or export rather than by hand-destroying the source. It lets you revise a model after the first export without redoing work and fits automation well.
related: modifier-stack, geometry-nodes, export-automation, reversibility
src: blender:modeling/modifiers/index

@ geometry-nodes
name: Geometry Nodes
level: 3
short: Blender's node-based system for building and changing geometry procedurally.
full: Scatter rocks, build fences along a curve, generate buildings or deform meshes with parameters instead of manual modeling. Results can be applied and exported as ordinary meshes. It is powerful for environment production and variation.
related: non-destructive-workflow, modifier-stack, multimesh, procedural-noise
src: blender:modeling/geometry_nodes/index

@ shape-keys
name: Shape keys
level: 3
short: Stored vertex positions for a mesh that can be blended, used for facial expressions and corrective shapes.
full: Each key is a different version of the mesh, and sliders mix them. They work for smiles, blinks and muscle bulges, and exported through glTF as blend shapes. They need identical topology, so decide them before changing the mesh.
related: armature-rigging, topology, animation-blending
src: blender:animation/shape_keys/index

@ armature-rigging
name: Armature and rigging
level: 3
short: A skeleton of bones attached to a mesh so it can be posed and animated.
full: Rigging places bones, parents the mesh with weights and adds controls. For games, keep the bone count and influences per vertex within the engine's limits, name bones clearly and use a standard hierarchy so animations can be shared and retargeted.
related: weight-painting, shape-keys, inverse-kinematics, nla-and-actions
src: blender:animation/armatures/index

@ weight-painting
name: Weight painting
level: 3
short: Painting how strongly each bone influences each part of the mesh.
full: Good weights make joints bend cleanly, and bad ones cause pinching, collapsing or skin stretching to the wrong limb. Most engines allow four influences per vertex, so cleaning up extra weights is a standard step before export.
related: armature-rigging, topology, vertex-colors
src: blender:sculpt_paint/weight_paint/index

@ nla-and-actions
name: Actions and the NLA
level: 3
short: Blender's reusable animation clips, and the editor that strings them together.
full: Each action holds keyframes for one clip, such as walk or jump. To export several to a game, make sure each is stored, named clearly and exported as a separate animation. The NLA editor layers and sequences them, which helps with cinematics.
related: armature-rigging, state-machine-animation, naming-conventions, gltf
src: blender:editors/nla/index

@ vertex-colors
name: Vertex colors
level: 2
short: Color values stored per vertex that shaders can read for masks and variation.
full: They are a cheap way to pass data to a shader, such as wind weight for foliage, dirt amount or tint. Painting them in Blender and reading them in a shader avoids extra textures. They carry through glTF, and need enough vertices to hold the detail.
related: vertex-displacement, weight-painting, fragment-shader
src: url:Blender Manual=https://docs.blender.org/manual/en/latest/

@ asset-validation
name: Asset validation
level: 2
short: Automatically checking assets against rules such as triangle count, scale, names and texture sizes.
full: A script that runs before export or on import catches problems when they are cheap to fix: an object with unapplied scale, a texture twice the budget, a missing collision. It turns a style guide into something enforced, and it is a natural task to hand to an agent.
ai: Ask an agent to write the validator, then check the rules it enforces match your budgets.
related: triangle-budget, naming-conventions, texel-density, export-automation, units-and-scale
src: url:Blender Python API=https://docs.blender.org/api/current/index.html

@ blender-python-api
name: Blender Python API
level: 2
short: Blender's built-in scripting interface, which can do nearly everything the interface does.
full: Scripts automate repetitive work, such as batch exports, checks and procedural setups, and add tools to the interface. The API changes between versions, so an old tutorial's code may break. Test scripts on a copy of your file and name the Blender version when you ask an agent.
ai: Models reuse removed calls from older Blender versions. Run the script and read the error before trusting it.
related: export-automation, asset-validation, version-drift, non-destructive-workflow
src: url:Blender Python API=https://docs.blender.org/api/current/index.html

@ export-automation
name: Export automation
level: 3
short: Scripting the path from a Blender file to engine-ready files, so it is repeatable.
full: A script applies transforms, checks names and budgets, exports glTF to the right folder and lets the engine reimport. It removes manual steps that cause mistakes and makes updating an asset a single command. Godot can also import .blend files directly through Blender, which is convenient for small projects.
related: asset-validation, blender-python-api, gltf, non-destructive-workflow
src: godot:tutorials/assets_pipeline/importing_3d_scenes/available_formats
