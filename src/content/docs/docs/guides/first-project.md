---
title: Your First Project
description: Create a new project from a template, add an entity and press play.
---

This guide assumes you've already built the engine and launched the editor — if not,
start with [Getting Started](/docs/getting-started).

## 1. Create a project from a template

HxEngine ships with project templates (for example **HelloCube** and an **Empty**
template). Create a new project from one of them — the template provides a minimal
scene and a default game mode so the project runs immediately.

## 2. Open the scene

The template opens with a starter scene in the **Scene View**. Use the viewport to
orbit, pan and zoom; the **Hierarchy** lists the entities in the world.

## 3. Add an entity

Add an entity to the world and attach components in the **Inspector** — a mesh
renderer to make it visible, a collider and rigid body to make it physical.

:::tip
Sibling-component dependencies are referenced by **name** and resolved at spawn time —
there's no separate component-picker to wire up.
:::

## 4. Press play

Enter play-in-editor (PIE) to run the game loop inside the editor. The game mode
declared by the project (`HxProject.DefaultGameMode`) is spawned automatically.

## 5. Where to go deeper

- [Editor Tour](/docs/guides/editor-tour) — the panels and what they do.
- [SampleGame](/sample-game) — a complete reference project.
- [Engine Systems](/docs/systems) — how each subsystem works.

:::note[Placeholder]
Screenshots for each step will be added here. For now this guide describes the flow;
follow along in the editor.
:::
