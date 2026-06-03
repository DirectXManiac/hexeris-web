---
title: Engine Systems
description: Overview of HxEngine's subsystems — rendering, materials, physics, animation, audio, VFX and more.
---

HxEngine is a collection of focused subsystems built on a shared core runtime. This
section is a **capability overview** — what each system does. Hands-on, API-level guides
ship with the engine itself.

## Core systems

| System | Notes |
|--------|-------|
| Entity / Component | UE-style component model (not a pure ECS), with a slot-based world |
| Assets | GUID-based asset management, async loading, hot paths and placeholders |
| [Rendering](/docs/systems/rendering) | Deferred + forward PBR on Direct3D 11 |
| [Materials](/docs/systems/materials) | Master materials, HLSL editor, instances & dynamic parameters |
| [Physics](/docs/systems/physics) | Jolt rigid bodies, characters and queries |
| [Animation](/docs/systems/animation) | Skeletal animation, AnimGraphs, montages, storyboard |
| [Audio](/docs/systems/audio) | C# software mixer over MiniAudio + NWaves DSP |
| [VFX & Particles](/docs/systems/vfx) | GPU-compute particles with modular emitters |
| Modeling | In-engine mesh editing and generation |
| Terrain & Foliage | Heightmap terrain with instanced foliage scattering |
| Prefabs | `.hxasset` entity+component hierarchies — instantiate at runtime, or save a selection as a prefab; edited in an isolated preview world |
| Node Graph | Generic visual graph framework (powers AnimGraph and more) |
| Coroutines & Level Script | Time-sliced logic and per-level scripting |

## Editor systems

| System | Notes |
|--------|-------|
| Editor | Dockable Avalonia editor with play-in-editor |
| Inspector | Component & property editing with custom editors |

:::note
HxEngine is in private development. These pages describe the engine's capabilities;
deeper, hands-on documentation is provided with engine access.
:::
