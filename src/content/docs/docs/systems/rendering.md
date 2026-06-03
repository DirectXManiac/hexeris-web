---
title: Rendering
description: HxEngine's deferred, physically based renderer on Direct3D 11.
---

HxEngine renders with a **deferred, physically based (PBR)** pipeline on
**Direct3D 11**, accessed through the Vortice bindings. Rendering code is written
against the **RHI** (render hardware interface), not the D3D11 backend directly.

## Pipeline overview

1. **Geometry pass** — opaque geometry is rendered into a G-buffer (albedo, normals,
   material parameters, depth).
2. **Lighting pass** — lights are accumulated against the G-buffer using a physically
   based BRDF, in HDR.
3. **Post-processing** — tone mapping and screen-space effects run over the HDR result.

## RHI abstraction

The renderer never calls D3D11 APIs directly. It targets `Hx.Graphics.RHI`, and
`Hx.Graphics.D3D11` provides the implementation. This is what keeps a future Vulkan
backend possible without rewriting the pipeline.

## Shaders

Shaders are authored in **HLSL**. Post-process effect constant buffers share a global
namespace with the common shader includes, so effect-specific names are used to avoid
collisions (e.g. prefix per effect rather than reusing generic names).

:::note[Reference]
The authoritative rendering docs live in `Docs/Systems/Rendering.md` and
`Docs/Architecture/RenderRefactoring/` in the repository.
:::
