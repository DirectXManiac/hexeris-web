---
title: Getting Started
description: Clone HxEngine, build the solution and launch the editor.
---

This guide takes you from a clean clone to a running editor.

## Prerequisites

- **Windows 10/11** (x64) — the renderer targets Direct3D 11.
- **.NET 9 SDK** — `dotnet --version` should report `9.x`.
- A GPU with Direct3D 11 feature level 11_0 or newer.

:::tip
A Vulkan backend is on the roadmap; today the engine runs on Windows / D3D11.
:::

## Get access

HxEngine is currently in **private development**. Source access is granted on request —
[contact the developer](mailto:directxmaniac@gmail.com?subject=HxEngine%20access) for early access.

## Build

Once you have the source, build the solution:

```powershell
dotnet build HxEngine.sln
```

## Run the editor

```powershell
dotnet run --project editor/Hx.Editor/Hx.Editor.csproj
```

The editor opens with a dockable layout — scene view, inspector, asset browser and
the console. From here you can create a scene, drop in entities and hit play.

## Run the tests

```powershell
dotnet test HxEngine.sln
```

The suite covers the core systems (entities, rendering, physics, animation and more).

## Project layout

| Path | Contents |
|------|----------|
| `src/` | Engine runtime — Foundation, Core, RHI, Rendering, Engine and subsystems |
| `editor/` | The Avalonia editor (`Hx.Editor`) |
| `tests/` | Unit and integration tests |
| `EngineContent/` | Built-in templates and default content |

## Next steps

- Walk through [Your First Project](/docs/guides/first-project).
- Take the [Editor Tour](/docs/guides/editor-tour).
- See how it all fits together in [SampleGame](/sample-game).
