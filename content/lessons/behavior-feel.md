# kind: lessons
# track: behavior-feel

@ b-game-feel
name: What game feel is
level: 1
summary: Game feel is the moment-to-moment sensation of control: how fast the game responds, how objects carry weight and how every action is confirmed by sight, sound and motion. Two games with identical rules can feel opposite.

Steve Swink breaks it into input, response and context, and the craft is tuning them by hand. Start by playing the best-feeling games in your genre and writing down exactly what happens in the half second after a button press.
outcomes: Describe the feel of a game action in terms of input, response and feedback; Separate juice that supports clarity from decoration; List the feedback channels you can use: motion, sound, particles, camera and haptics
terms: game-feel, juice, audio-feedback, haptic-feedback, playtesting, telegraphing
read: book:gamefeel; url:Juice It or Lose It (talk)=https://www.youtube.com/watch?v=Fy0aCDmgnxg; url:The Art of Screenshake (talk)=https://www.youtube.com/watch?v=AJdEqssNZ-U

@ b-motion
name: Easing, tweens and interpolation
level: 1
summary: Almost every smooth thing on screen is interpolation: a value moving from A to B over time, shaped by an easing curve. Linear motion looks mechanical, while an ease-out feels natural because things slow down as they settle.

Learn lerp, the standard easing families, tweens for one-off animations and the spring-damper for motion that should react to a moving target. Beware a per-frame lerp with a fixed factor, which behaves differently at different frame rates.
outcomes: Choose an easing curve for a menu, a pickup and a camera move; Write a frame-rate independent smoothing step; Build a tween that chains and runs steps in parallel
prereq: g-game-loop
terms: easing, tween, interpolation, delta-time, spring-damper, curve-over-lifetime
read: godot:tutorials/math/interpolation|Interpolation; godot:classes/class_tween|Tween class reference; url:Easing functions cheat sheet=https://easings.net
challenge: ch-tween-ui

@ b-controller
name: Responsive character control
level: 2
summary: A platformer that feels good is mostly forgiveness and shaping. Coyote time lets a jump work just after leaving a ledge, input buffering remembers a press made just before landing and variable jump height lets the player control the arc.

Acceleration and braking curves give a character weight, and air control decides how committed a jump feels. Expose all of these as tunable numbers and adjust them with a controller in your hands.
outcomes: Implement coyote time, a jump buffer and variable jump height; Tune acceleration and braking to give a character a chosen weight; Explain which of these changes players will notice and which they will only feel
prereq: b-motion, g-physics
terms: coyote-time, input-buffering, acceleration-curve, variable-jump-height, character-body, game-feel
read: book:gamefeel; godot:tutorials/physics/using_character_body_2d|Using CharacterBody2D; url:Platformer Toolkit (Game Maker's Toolkit)=https://gmtk.itch.io/platformer-toolkit
challenge: ch-platformer-feel

@ b-impact
name: Impact, weight and juice
level: 2
summary: Impact is built from layers that arrive within a few frames of each other: a brief hit stop, a short camera shake, a squash on the target, a flash, particles and a sound with a sharp attack. Remove any one and the hit feels different, which is how you learn what each contributes.

Anticipation and follow-through do the same job for motion. A wind-up tells the player something is coming and a recovery tells them it has finished. Telegraphing enemy attacks clearly is what makes difficult fights feel fair.
outcomes: Build a hit reaction from five separate layers and toggle each one; Explain what anticipation and follow-through add to an attack animation; Telegraph an enemy attack so a player can react in time
prereq: b-game-feel
terms: hit-stop, screen-shake, squash-and-stretch, anticipation, follow-through, telegraphing, hitbox-hurtbox, juice
read: book:survival; url:Juice It or Lose It (talk)=https://www.youtube.com/watch?v=Fy0aCDmgnxg; url:The Art of Screenshake (talk)=https://www.youtube.com/watch?v=AJdEqssNZ-U
challenge: ch-impact-juice

@ b-camera
name: Cameras that feel good
level: 2
summary: A camera should follow the action without the player noticing it. Smoothing, dead zones and look-ahead balance responsiveness against stability, and a spring arm keeps a third-person camera out of walls.

Add camera shake as a separate layer that decays, not by moving the rig itself, so effects never fight your follow logic. If the camera or the character jitters, check that you move them in the same update and consider physics interpolation.
outcomes: Build a camera with a dead zone, smoothing and look-ahead; Layer a trauma-based shake on top without breaking follow; Diagnose a jittery camera as a timing problem
prereq: b-motion
terms: camera-follow, camera-lookahead, spring-damper, screen-shake, physics-interpolation, interpolation
read: godot:tutorials/3d/spring_arm|Using SpringArm3D; url:Juicing Your Cameras With Math (GDC talk)=https://www.youtube.com/watch?v=tu-Qe66AvtY
challenge: ch-camera-rig

@ b-animation
name: Animation state machines and blending
level: 2
summary: Animation is a state machine that follows gameplay. Idle, walk, run and jump are states, transitions have conditions and a blend time, and blend spaces mix clips by a value such as speed. Godot's AnimationTree provides all of it, driven by parameters you set from code.

Keep game logic and animation separate. Code decides what the character is doing and the animation tree decides how that looks. Use root motion only when you want the animation, not the code, to own movement.
outcomes: Build a locomotion blend space driven by speed; Add action states with transitions and blend times; Decide when root motion is the right choice
prereq: b-motion, g-patterns-1
terms: state-machine-animation, animation-blending, root-motion, state-machine, anticipation, tween
read: godot:tutorials/animation/animation_tree|Using AnimationTree; godot:tutorials/animation/introduction|Introduction to the animation features; book:survival
challenge: ch-animation-tree

@ b-procedural-anim
name: Procedural animation
level: 3
summary: When hand-made clips cannot cover every situation, generate motion from rules. Springs add follow-through to tails, antennas and loose accessories, inverse kinematics plants feet and aims arms, and ragdolls hand a body over to physics.

Blend procedural motion over authored animation instead of replacing it, and keep the tuning values visible. The result adapts to terrain and context in ways clips cannot, and costs no animator time per variation.
outcomes: Add spring-based follow-through to a chain of nodes; Explain how inverse kinematics reaches a target; Blend between animation and ragdoll at the moment of a hit
prereq: b-animation, g-math
terms: procedural-animation, inverse-kinematics, ragdoll, spring-damper, follow-through, root-motion
read: godot:tutorials/physics/ragdoll_system|Ragdoll system; wiki:Inverse_kinematics; book:survival
challenge: ch-spring-tail

@ b-navigation
name: Pathfinding and navigation
level: 2
summary: To move an agent through a level you need a map of where it can walk, a search over that map and a way to follow the result. Godot bakes a navigation mesh from level geometry, finds paths over it with an A*-style search and steers agents along the path while they avoid each other.

Steering behaviours add the lifelike part: arrive smoothly, avoid obstacles, keep a distance. Keep queries cheap, because path requests are among the first things to cost you frames when agent counts grow.
outcomes: Bake a navigation mesh and send an agent along a path; Explain how A* uses a heuristic to search faster; Add steering so agents slow on arrival and avoid each other
prereq: g-game-loop
terms: pathfinding, navmesh, steering-behaviors, navigation-cost, collision-mesh
read: godot:tutorials/navigation/navigation_introduction_3d|Introduction to 3D navigation; godot:tutorials/navigation/navigation_using_navigationagents|Using NavigationAgents; url:Steering Behaviors For Autonomous Characters (Craig Reynolds)=http://www.red3d.com/cwr/steer/
challenge: ch-patrol-ai

@ b-decisions
name: Decision making for NPCs
level: 3
summary: Choose how an agent thinks by how complex its behavior needs to be. A finite state machine suits simple enemies, a behavior tree scales to layered priorities and reusable tasks, and utility AI scores every option and picks the best, which gives smoother and more varied behavior.

Perception is part of the design. Limited senses and short memory make enemies fair and readable. Build debug views that show why an agent chose something, because AI you cannot see inside is nearly impossible to tune.
outcomes: Choose between a state machine, a behavior tree and utility AI for a described enemy; Give an enemy a view cone, a line-of-sight check and a short memory; Show an agent's current decision on screen for debugging
prereq: b-navigation, g-patterns-1
terms: behavior-tree, utility-ai, state-machine, perception, flocking, telegraphing
read: book:aig; wiki:Behavior_tree_(artificial_intelligence,_robotics_and_control); gpp:state|State
challenge: ch-behavior-tree
