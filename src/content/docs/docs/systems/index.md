---
title: Engine Systems
description: Overview of HxEngine's subsystems — rendering, physics, animation, audio and more.
---

HxEngine is a collection of focused subsystems built on the core runtime. This section
documents how each one works and how to use it.

## Core systems

| System | Status | Notes |
|--------|:------:|-------|
| Entity / Component | ✅ | ECS-like object model |
| Assets | ✅ | Import, serialization, references |
| [Rendering](/docs/systems/rendering) | ✅ | Deferred PBR on D3D11 |
| [Physics](/docs/systems/physics) | ✅ | Jolt via JoltPhysicsSharp |
| [Animation](/docs/systems/animation) | ✅ | Skeletal animation + storyboard |
| [Audio](/docs/systems/audio) | ✅ | XAudio2 + NWaves DSP |
| VFX / Particles | ✅ | GPU-driven particles |
| Modeling | ✅ | Mesh editing & generation |
| Terrain | ✅ | Heightmap terrain |
| Foliage | ✅ | Instanced foliage scattering |
| Prefabs | ✅ | Reusable entity templates |
| Node Graph | ✅ | Materials & gameplay logic |
| Coroutines | ✅ | Time-sliced logic |
| Level Script | ✅ | Per-level scripting |
| MCP Server | ✅ | In-editor automation server |
| TileMap | 🔨 | In progress |

## Editor systems

| System | Status |
|--------|:------:|
| Editor | ✅ |
| Inspector | ✅ |

:::note
This is a curated overview. The deepest, always-current documentation lives in the
repository under `Docs/Systems/` and `Docs/Design/`.
:::
