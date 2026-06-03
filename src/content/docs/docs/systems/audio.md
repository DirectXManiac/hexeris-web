---
title: Audio
description: Low-latency audio playback on XAudio2 with NWaves DSP.
---

Audio in HxEngine is built on **XAudio2** for low-latency playback, with **NWaves**
providing DSP for effects and runtime signal processing.

## Capabilities

- **Playback** — sound assets played through XAudio2 voices.
- **DSP** — filters and effects via NWaves applied to the signal chain.
- **Gameplay integration** — sounds triggered from gameplay code, the storyboard
  timeline (voice-line tracks) and events.

## Usage

Import an audio asset, reference it from a component or a storyboard track, and play it
through the audio system. Effects can be layered via the DSP chain.

:::note[Reference]
See `Docs/Systems/` and `Docs/Design/Audio/` in the repository for the full audio
design.
:::
