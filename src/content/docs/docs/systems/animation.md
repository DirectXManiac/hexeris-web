---
title: Animation
description: Skeletal animation, animation curves and the storyboard timeline.
---

HxEngine's animation system covers skeletal animation and a **storyboard timeline**
for authoring sequences in the editor.

## Skeletal animation

Skinned meshes are driven by skeletal animation clips. Animation curves control
properties over time and are editable inline in the inspector.

## Storyboard timeline

The storyboard is a timeline editor for sequencing animation and events:

- Keyframe editing with **multi-select** and **marquee** selection.
- Full **undo / redo**.
- Leaf tracks for things like voice lines and camera shake.
- Drag-and-drop binding of entities to timeline slots.

It's a good example of an editor tool built directly on the engine's animation and
node-graph systems.

:::note[Reference]
See `Docs/Plans/StoryboardAndAnimation.md` and `Docs/Design/Animation/` in the
repository for design detail.
:::
