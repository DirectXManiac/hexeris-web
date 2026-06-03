---
title: Physics
description: Rigid-body and character physics in HxEngine, powered by Jolt.
---

Physics in HxEngine is powered by **Jolt** through the **JoltPhysicsSharp** bindings —
the same solver used in shipped AAA titles.

## What you get

- **Rigid bodies** — dynamic, kinematic and static bodies with mass and material
  properties.
- **Colliders** — primitive and mesh colliders attached as components.
- **Character controllers** — capsule-based movement used by gameplay characters.
- **Queries** — ray casts and overlap tests for gameplay and AI.

## Usage

Add a collider and a rigid body component to an entity to make it physical. The physics
world steps as part of the engine's game loop; transforms are synced back to entities
each frame.

In SampleGame, the grappling hook and momentum movement are both driven through the
physics system — see [SampleGame](/sample-game).

:::note[Reference]
Deeper physics documentation lives in `Docs/Systems/` and `Docs/Design/Physics/` in
the repository.
:::
