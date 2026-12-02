# kind: lessons
# track: pipeline

@ pl-export
name: Scale, transforms and export
level: 1
summary: Most import problems come from three things: the wrong scale, unapplied transforms and a bad origin. Work in metres, apply scale and rotation, put the pivot where the engine will need it and export glTF.

Godot can also import .blend files directly, which is convenient early on, but a glTF export gives you a file you can inspect, version and validate. Make this loop quick and boring before you worry about anything else.
outcomes: Export a prop from Blender and have it arrive in Godot at the right size and orientation; Explain what apply transforms does and when it matters; Choose between glTF, FBX and a direct .blend import
terms: gltf, fbx, units-and-scale, apply-transforms, pivot-origin, vertex-normals
read: godot:tutorials/assets_pipeline/importing_3d_scenes/available_formats|Available 3D formats; godot:tutorials/assets_pipeline/importing_3d_scenes/model_export_considerations|Export considerations for 3D models; blender:addons/import_export/scene_gltf2|glTF 2.0 (Blender manual)
challenge: ch-first-export

@ pl-conventions
name: Import conventions: names, collisions, navigation
level: 2
summary: Godot reads suffixes in object names and turns them into engine features such as collision shapes, navigation meshes and occluders. An artist can define gameplay-ready assets entirely inside Blender, with no manual setup in the editor.

Agree a naming scheme early and write it down. Names are the interface between your art pipeline and your engine, and they are also what an automatic validator will check.
outcomes: Mark a collision shape and a navigation mesh with name suffixes; Write a one-page naming guide for a project; Explain why collision meshes should be simpler than visual meshes
prereq: pl-export
terms: naming-conventions, collision-mesh, pivot-origin, asset-validation, collision-shape-cost, navmesh
read: godot:tutorials/assets_pipeline/importing_3d_scenes/node_type_customization|Node type customization when importing; godot:tutorials/assets_pipeline/importing_3d_scenes/import_configuration|Import configuration; godot:tutorials/assets_pipeline/importing_3d_scenes/advanced_import_settings|Advanced import settings
challenge: ch-collision-import

@ pl-topology
name: Topology and game-ready meshes
level: 2
summary: Game meshes are judged on triangle budget, clean topology and how well they deform. Quads with edge loops around joints bend well, while dense meshes wasted on flat surfaces cost memory and time.

Retopology rebuilds a sculpt as an efficient mesh, decimation is a quick way to make LODs and vertex normals decide whether a surface reads smooth or faceted. Learn which tool fits static props, hero characters and distant filler.
outcomes: Place edge loops where a mesh will bend; Create three LOD levels with decimation and judge where it breaks; Fix shading artifacts caused by bad normals
prereq: pl-export
terms: topology, retopology, decimation, vertex-normals, triangle-budget, level-of-detail
read: blender:modeling/meshes/retopology|Retopology; blender:modeling/modifiers/generate/decimate|Decimate modifier; wiki:Polygon_mesh

@ pl-uv
name: UVs, seams and texel density
level: 2
summary: UVs map a 3D surface onto a flat texture. Seams are the cuts that let it unfold, and good ones sit where they are hard to see and keep stretching low. Consistent texel density means every surface gets the same sharpness.

Pack UV islands efficiently, leave padding so mipmaps do not bleed, and decide early whether props will share an atlas. Poor UVs make every later step, painting, baking and compression, worse.
outcomes: Unwrap a prop with seams in unobtrusive places; Check texel density across a set of assets with a checker texture; Pack islands with enough padding for mipmaps
prereq: pl-topology
terms: uv-unwrap, uv-seam, texel-density, texture-atlas, mipmaps, texture-memory
read: blender:editors/uv/index|UV editor

@ pl-baking
name: Baking detail and light
level: 3
summary: Baking renders information from one place into a texture: fine detail from a sculpt into a normal map, crevice darkness into ambient occlusion, lighting into a lightmap. It lets a cheap mesh carry the look of an expensive one.

It depends on good UVs, matching normals and a sensible cage, and artifacts such as seams, skewed normals and bleeding are the standard problems. Compare with and without the bake in the engine under real lighting.
outcomes: Bake a normal map from a high-poly mesh to a low-poly one; Diagnose the most common baking artifacts; Check a baked result in the engine under moving light
prereq: pl-uv, s-pbr
terms: texture-baking, normal-map, ambient-occlusion, lightmap-baking, retopology, vertex-normals
read: blender:render/cycles/baking|Baking; godot:tutorials/3d/global_illumination/using_lightmap_gi|Using LightmapGI
challenge: ch-uv-bake

@ pl-rigging
name: Rigging and animation export
level: 3
summary: A rig is a skeleton, skin weights and optional shape keys. For games, keep the bone count modest, limit influences per vertex, name bones clearly and give each animation its own action so the engine can import each as a clip.

Test the round trip early with one bone and one clip. Retargeting lets one set of animations drive many characters if their skeletons follow a common layout.
outcomes: Rig and skin a simple character with clean weights; Export several named actions and find them as clips in Godot; Explain what retargeting needs from two skeletons
prereq: pl-topology
terms: armature-rigging, weight-painting, shape-keys, nla-and-actions, inverse-kinematics, animation-blending
read: blender:animation/armatures/index|Armatures; godot:tutorials/assets_pipeline/retargeting_3d_skeletons|Retargeting 3D skeletons
challenge: ch-rig-export

@ pl-procedural
name: Non-destructive and procedural modelling
level: 3
summary: Keep the editable version of everything. Modifiers, linked data and Geometry Nodes let you change dimensions, variants and detail later without rebuilding, and a procedural setup can scatter rocks, build fences along a curve or generate whole buildings.

Apply or export only the result and keep the setup in the source file. This is also what makes bulk changes possible, such as lowering detail on every prop for a mobile build.
outcomes: Build a model whose proportions can change after export; Scatter objects with Geometry Nodes and control the variation; Decide when to apply a modifier and when to keep it
prereq: pl-topology
terms: modifier-stack, non-destructive-workflow, geometry-nodes, vertex-colors, multimesh, procedural-noise
read: blender:modeling/modifiers/index|Modifiers; blender:modeling/geometry_nodes/index|Geometry Nodes

@ pl-automation
name: Automating the pipeline
level: 3
summary: Anything you do by hand more than three times should be a script. Blender's Python API can apply transforms, check names and budgets, generate LODs and export glTF in one command, and a validator turns your style guide into something that is enforced.

This is an ideal job for an agent, with two cautions. The API changes between Blender versions, so give it your version and the documentation, and run its script on a copy of your file first.
outcomes: Write a Blender script that checks scale, names, UVs and triangle count; Export a set of assets with one command; Give an agent the right API documentation and verify its script on a copy
prereq: pl-conventions, pl-procedural
terms: blender-python-api, export-automation, asset-validation, version-drift, naming-conventions, non-destructive-workflow
read: url:Blender Python API=https://docs.blender.org/api/current/index.html; godot:tutorials/assets_pipeline/importing_3d_scenes/import_configuration|Import configuration
challenge: ch-asset-validator
