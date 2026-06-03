---
title: Introduction
description: HxEngine is a C#/.NET 9 game engine with a deferred PBR renderer, an Avalonia editor, Jolt physics and a node-graph toolchain.
---

**HxEngine** (codename *Hexeris*) is a game engine written from scratch in **C# / .NET 9**.
It pairs a deferred, physically based renderer on Direct3D 11 with a dockable Avalonia
editor, Jolt physics and a node-graph toolchain — designed so that every system is
inspectable and yours to extend.

## What's inside

- **Deferred PBR renderer** on Direct3D 11 (via Vortice), HDR lighting and HLSL shaders.
- **Avalonia 11 editor** with docking, scene view, inspector and asset browser.
- **Jolt physics** through JoltPhysicsSharp — rigid bodies, collisions, character controllers.
- **Gameplay framework** — entities, components, prefabs, level scripts and coroutines.
- **Animation** — skeletal animation, curves and a storyboard timeline.
- **Audio** — XAudio2 playback with NWaves DSP.
- **Tooling** — node graphs, terrain, foliage, VFX/particles and an in-editor MCP server.

## Architecture at a glance

HxEngine is organised in strict layers; lower layers never reference upper ones:

```
Hx.Foundation → Hx.Core → Hx.Graphics.RHI → Hx.Graphics.D3D11
→ Hx.Platform → Hx.Rendering → Hx.Engine
→ Hx.Physics / Hx.Modeling / Hx.Animation / Hx.Audio / Hx.UI
→ Hx.Editor
```

See [Architecture](/docs/architecture) for the full picture.

## Where to next

- New here? Start with [Getting Started](/docs/getting-started).
- Want to see a real project? Read about [SampleGame](/sample-game).
- Curious how a system works? Browse the [Engine Systems](/docs/systems).

:::note
The docs are a living reference and grow alongside the engine. If a page is thin,
the corresponding system card in the repo's `Docs/` is usually the deepest source.
:::
