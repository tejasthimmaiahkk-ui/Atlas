# kind: terms
# track: behavior-feel

@ game-feel
name: Game feel
level: 1
short: How good a game feels to control, shaped by response, polish and feedback rather than by rules.
full: Steve Swink's term for the tactile quality of interaction: how quickly input turns into motion, how objects have weight, and how effects confirm every action. Two games with identical rules can feel completely different. It is built from small decisions in timing, animation, sound and camera, and tuned by playing, not by reasoning.
ai: Agents can write movement code that works but feels lifeless. Feel is tuned by hand with a controller in your hands.
related: juice, acceleration-curve, coyote-time, hit-stop, playtesting
src: book:gamefeel

@ juice
name: Juice
level: 1
short: Extra feedback, such as particles, sound, shake and squash, that makes actions feel satisfying.
full: Juice is the layer of reactions that tells the player the game noticed what they did. A coin that bounces, glints and chimes is juicy. It should support clarity, not bury it, and it is easy to overdo. The talk Juice It or Lose It made the idea famous.
related: game-feel, screen-shake, squash-and-stretch, particle-system, audio-feedback
src: url:Juice It or Lose It=https://www.youtube.com/watch?v=Fy0aCDmgnxg; book:gamefeel

@ screen-shake
name: Screen shake
level: 1
short: Briefly jolting the camera to sell an impact or explosion.
full: A few frames of decaying shake make hits feel heavy. A trauma model works well: events add trauma, the shake amount is trauma squared, and trauma decays over time, with smooth noise rather than random jumps. Keep it optional, since some players find it uncomfortable.
related: juice, hit-stop, camera-follow, procedural-noise, haptic-feedback
src: url:The Art of Screenshake=https://www.youtube.com/watch?v=AJdEqssNZ-U; url:Juicing Your Cameras With Math=https://www.youtube.com/watch?v=tu-Qe66AvtY

@ hit-stop
name: Hit stop
level: 2
short: Freezing or slowing the game for a few frames when a hit lands.
full: A tiny pause, often fifty to a hundred milliseconds, gives the brain time to register the impact and makes attacks feel powerful. Fighting and action games rely on it. Implement it by scaling time or freezing the involved characters, taking care not to pause menus and audio.
related: juice, screen-shake, game-feel, hitbox-hurtbox
src: url:Juice It or Lose It=https://www.youtube.com/watch?v=Fy0aCDmgnxg

@ squash-and-stretch
name: Squash and stretch
level: 1
short: Deforming an object as it moves to convey weight, speed and elasticity.
full: A ball stretches along its path as it falls fast and squashes on impact, keeping volume roughly constant. The principle makes motion feel alive even for a plain shape. In games a small, quick squash on landing and stretch on jumping adds a lot of character.
related: anticipation, follow-through, easing, juice
src: wiki:Twelve_basic_principles_of_animation; book:survival

@ anticipation
name: Anticipation
level: 2
short: A small movement in the opposite direction before the main action, which prepares the viewer for it.
full: A character crouches before a jump or winds back before a punch. It signals what is about to happen and makes the action feel powered. In games it must be short enough not to hurt responsiveness, so it is usually only a few frames or happens after input is already committed.
related: follow-through, telegraphing, squash-and-stretch, game-feel
src: wiki:Twelve_basic_principles_of_animation; book:survival

@ follow-through
name: Follow-through
level: 2
short: Parts of an object keep moving after the main body stops, then settle.
full: Hair, a cape or a tail drags behind and overshoots when a character halts. It sells mass and flexibility. Spring-based secondary motion is an easy way to add it procedurally.
related: spring-damper, anticipation, procedural-animation, squash-and-stretch
src: wiki:Twelve_basic_principles_of_animation; book:survival

@ easing
name: Easing
level: 1
short: Changing speed along a motion, such as starting slowly and ending softly, instead of moving at a constant rate.
full: Linear movement looks mechanical. Ease-in accelerates, ease-out decelerates, and curves such as quad, cubic and back, which overshoots, give each motion its character. Choosing the right easing for a menu, a pickup or a camera move is cheap polish.
related: tween, interpolation, curve-over-lifetime, game-feel
src: url:easings.net=https://easings.net; godot:tutorials/math/interpolation

@ tween
name: Tween
level: 1
short: A temporary animation that smoothly changes a value from one state to another over time.
full: Tweens move a position, fade a color or scale a node with an easing curve and then end. In Godot a Tween is created from code and can chain steps in sequence or parallel. They are ideal for UI and quick feedback, where building an animation clip would be overkill.
related: easing, interpolation, animation-blending, juice
src: godot:classes/class_tween
eng: unity=DOTween or LeanTween plugins; unreal=Timelines and curves

@ interpolation
name: Interpolation
level: 1
short: Computing values between two known values, most simply with a straight line, called lerp.
full: Lerp blends a to b by an amount from zero to one. It is the basis of tweens, camera smoothing and animation blending. Rotations need spherical interpolation to avoid odd speed changes. A common mistake is using a lerp with a fixed factor each frame, which is frame-rate dependent.
ai: Code like position = lerp(position, target, 0.1) inside a process function varies with frame rate. Use a delta-time-aware form.
related: easing, delta-time, quaternion, camera-follow, tween
src: godot:tutorials/math/interpolation; wiki:Linear_interpolation

@ spring-damper
name: Spring and damper
level: 3
short: A simple physical model that pulls a value toward a target with some bounce and gradual settling.
full: Instead of animating a fixed curve, you simulate a spring: force proportional to distance from target, minus damping proportional to speed. It responds naturally to changing targets, which makes it ideal for cameras, UI and secondary motion. Tuning stiffness and damping gives anything from snappy to wobbly.
related: follow-through, camera-follow, interpolation, procedural-animation
src: wiki:Damping

@ coyote-time
name: Coyote time
level: 1
short: A short grace period after leaving a ledge during which a jump still works.
full: Players press jump a fraction of a second late and feel cheated when it fails. Allowing it for around a tenth of a second makes platformers feel fair and responsive. It is invisible when done well and it is one of the cheapest big improvements to control.
related: input-buffering, character-body, variable-jump-height, game-feel
src: book:gamefeel

@ input-buffering
name: Input buffering
level: 2
short: Remembering a button press for a moment so it fires as soon as the action becomes possible.
full: If the player presses jump just before landing, a buffer stores the press and triggers the jump on landing. The same idea lets attack combos feel smooth. Buffer windows of a few frames to a tenth of a second are typical, and they should be cleared on use.
related: coyote-time, command-pattern, state-machine, game-feel
src: book:gamefeel; godot:tutorials/inputs/input_examples

@ acceleration-curve
name: Acceleration curve
level: 2
short: How quickly a character reaches full speed and stops, which defines its sense of weight.
full: Instant acceleration feels responsive but weightless, while slow acceleration feels heavy. Different ramp-up and braking times, plus extra air control and friction on surfaces, give each character a signature feel. Expose the numbers and tune them with a controller in your hands.
related: game-feel, character-body, delta-time, variable-jump-height
src: book:gamefeel

@ variable-jump-height
name: Variable jump height
level: 2
short: Jumps that go higher the longer the button is held.
full: Releasing the button early cuts the upward velocity, giving the player fine control over landing spots. It is a small rule with a large effect on how skillful platforming feels. Gravity can also be stronger when falling than rising to make jumps crisp.
related: coyote-time, acceleration-curve, character-body, game-feel
src: book:gamefeel

@ camera-follow
name: Camera follow
level: 2
short: How the camera tracks the player, balancing responsiveness against smoothness.
full: A rigidly attached camera feels harsh and a loose one feels laggy. Common approaches are smoothing with a spring, dead zones where the player can move without the camera, and look-ahead in the movement direction. In 3D, a spring arm keeps the camera from clipping through walls.
related: camera-lookahead, spring-damper, screen-shake, physics-interpolation, gimbal-lock
src: godot:tutorials/3d/spring_arm
eng: unity=Cinemachine; unreal=Camera Component with Spring Arm

@ camera-lookahead
name: Camera look-ahead
level: 3
short: Shifting the camera in the direction of travel so the player sees more of what is coming.
full: In fast games the area ahead matters more than the area behind. A small offset in the velocity direction, smoothed over time, reveals threats earlier. Too much causes sickness and constant swinging, so smooth it heavily and let it settle.
related: camera-follow, spring-damper, interpolation
src: book:gamefeel

@ state-machine-animation
name: Animation state machine
level: 2
short: A graph of animation states and transitions that plays the right clip for what a character is doing.
full: Idle, walk, run and jump are states, and rules such as speed above a threshold move between them with a short blend. Godot's AnimationTree provides state machines and blend spaces, driven by parameters you set from code. Keep logic in a separate gameplay state machine and let animation follow it.
related: state-machine, animation-blending, root-motion
src: godot:tutorials/animation/animation_tree
eng: unity=Animator Controller; unreal=Animation Blueprint and State Machines

@ animation-blending
name: Animation blending
level: 2
short: Mixing several animations, such as walk and run, or fading between them, for smooth motion.
full: Blend spaces mix clips by a value such as speed, so a character walks, jogs and sprints smoothly. Cross-fades hide the pop when switching states, and layered blends let an upper-body action play over a moving lower body. Poor blending is a main cause of floaty characters.
related: state-machine-animation, tween, interpolation, inverse-kinematics
src: godot:tutorials/animation/animation_tree

@ inverse-kinematics
name: Inverse kinematics
level: 3
short: Working out joint angles so a hand or foot reaches a chosen target.
full: Instead of animating every joint by hand, you place the end effector, and the solver bends the chain to reach it. It plants feet on uneven ground, aims weapons and grabs objects. It is applied on top of animation as a correction, with blending to avoid popping.
related: procedural-animation, animation-blending, ragdoll, root-motion
src: wiki:Inverse_kinematics

@ root-motion
name: Root motion
level: 3
short: Letting the animation drive the character's actual movement instead of the code.
full: Foot sliding disappears when the distance a character travels comes straight from the animated clip. It gives realistic attacks and turns but reduces your control over speed and responsiveness. Choose it for cinematic or heavy movement and leave simple locomotion to code.
related: state-machine-animation, character-body, animation-blending
src: godot:tutorials/animation/animation_tree

@ procedural-animation
name: Procedural animation
level: 3
short: Generating motion from rules and simulation instead of hand-made clips.
full: Springs, noise, inverse kinematics and physics can create tails, legs adapting to terrain, breathing and hit reactions. It adapts to any situation and costs no animator time per variant, but it needs tuning to look intentional. It is often mixed with authored clips.
related: spring-damper, inverse-kinematics, ragdoll, procedural-noise, follow-through
src: wiki:Procedural_animation

@ ragdoll
name: Ragdoll
level: 2
short: Handing a character's body over to physics so it falls and flops like a limp doll.
full: Bones become rigid bodies joined by constrained joints. It is a cheap way to get varied, believable deaths and knockdowns. The difficulty is the transition from animation to physics and the stability of the joints, and ragdolls can be costly in numbers.
related: rigid-body, inverse-kinematics, collision-shape-cost, procedural-animation
src: godot:tutorials/physics/ragdoll_system; wiki:Ragdoll_physics

@ steering-behaviors
name: Steering behaviors
level: 2
short: Small rules that steer a moving agent by adding forces such as seek, flee, arrive and avoid.
full: Craig Reynolds described simple local rules that produce lifelike movement: head toward a target, slow on arrival, keep away from obstacles. Combine them with weights for richer behavior. They are cheap and smooth, and they work on top of a path rather than replacing it.
related: pathfinding, flocking, navmesh, perception
src: url:Steering Behaviors For Autonomous Characters=http://www.red3d.com/cwr/steer/

@ pathfinding
name: Pathfinding
level: 2
short: Finding a route for an agent from here to there that avoids obstacles.
full: The world is turned into a graph, such as a grid or navigation mesh, and an algorithm like A* searches it using a distance heuristic. Paths are then followed with steering and re-planned when the world changes. Cost grows with map size and agent count.
related: navmesh, navigation-cost, steering-behaviors, big-o
src: wiki:A*_search_algorithm; godot:tutorials/navigation/navigation_introduction_3d

@ navmesh
name: Navigation mesh
level: 2
short: A set of walkable polygons that agents can path across, baked from level geometry.
full: Instead of a fine grid, a navmesh describes walkable space as larger polygons, which makes paths shorter and searches faster. It is baked from the level using agent size and slope limits. Dynamic obstacles and link points handle doors, ladders and jumps.
related: pathfinding, navigation-cost, steering-behaviors, collision-mesh
src: godot:tutorials/navigation/navigation_using_navigationmeshes
eng: unity=NavMesh and AI Navigation package; unreal=Nav Mesh Bounds Volume and Recast

@ behavior-tree
name: Behavior tree
level: 3
short: A tree of tasks and conditions that decides what an AI does, checked from the top each tick.
full: Selectors try children until one succeeds, sequences run children in order, and leaves check or act. The structure is readable by designers and reusable. It scales better than a large state machine for complex agents but needs care to avoid constant re-evaluation costs.
related: state-machine, utility-ai, perception, pathfinding
src: wiki:Behavior_tree_(artificial_intelligence,_robotics_and_control)

@ utility-ai
name: Utility AI
level: 3
short: Scoring every possible action each moment and doing the best-scoring one.
full: Each option gets a score from considerations such as health, distance and ammo, shaped by curves. Behavior emerges from the numbers and shifts smoothly, avoiding the brittle jumps of hard conditions. Debugging means inspecting scores, so build a debug view for them.
related: behavior-tree, state-machine, perception
src: book:aig

@ flocking
name: Flocking
level: 2
short: Group movement from three local rules: separate, align and cohere.
full: Each boid steers away from neighbors that are too close, matches their heading and moves toward their center. Together these produce schools of fish and flights of birds with no leader. The neighbor search is the cost, which spatial partitions reduce.
related: steering-behaviors, spatial-partition, multimesh, vertex-displacement
src: wiki:Boids

@ perception
name: AI perception
level: 2
short: How an AI agent senses the world: sight cones, hearing radius and memory of what it noticed.
full: Giving enemies limited, believable senses makes stealth and combat fair. Vision is typically a cone check plus a raycast for line of sight, and sound is a radius that shrinks with obstacles. Short memory of last known positions keeps agents from instantly forgetting you.
related: raycast, dot-product, behavior-tree, utility-ai
src: godot:tutorials/physics/ray-casting; book:aig

@ telegraphing
name: Telegraphing
level: 2
short: Showing the player what is about to happen, such as an enemy winding up before a strike.
full: A clear, readable warning makes attacks fair and dodgeable. It uses animation, sound and color, with timing matched to how fast the player can respond. Removing telegraphs makes a game feel unfair, and exaggerating them makes it trivial.
related: anticipation, audio-feedback, game-feel, playtesting
src: book:gamefeel

@ hitbox-hurtbox
name: Hitbox and hurtbox
level: 2
short: The volume that deals damage and the volume that can receive it, kept separate from the visible mesh.
full: Attack boxes appear only on active frames, and hurtboxes often differ from the body shape, and both are tuned for fairness rather than realism. Using areas that detect overlap, instead of solid bodies, avoids physics interference. Debug draw them while tuning.
related: collision-layers, hit-stop, character-body, raycast
src: godot:tutorials/physics/using_area_2d

@ audio-feedback
name: Audio feedback
level: 1
short: Sound effects and music that confirm actions and shape how the game feels.
full: A punchy sound with a good attack can sell an impact more than any visual. Vary pitch and sample slightly to avoid repetition, layer a low thud and a high crack, and duck music during big events. Silence for the player's own actions makes a game feel dead.
related: juice, game-feel, telegraphing, haptic-feedback
src: book:gamefeel

@ haptic-feedback
name: Haptic feedback
level: 2
short: Vibration in a controller or phone that lets the player feel events.
full: Short, strong pulses for impacts and gentle rumbles for engines add a physical layer to feedback. Use it sparingly and let players turn it down, since constant buzzing is tiring and drains batteries.
related: audio-feedback, game-feel, screen-shake
src: godot:tutorials/inputs/controller_features
