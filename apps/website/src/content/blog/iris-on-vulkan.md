---
title: "Iris on Vulkan"
description: "You can now use Iris shaders on Vulkan, on all versions 1.21.11 and above."
publishDate: "Dec 22 2026"
coverImage: "/media/blog/iris-on-vulkan/iris-vulkan.webp"
---
**You can now use Iris shaders on Vulkan,** on all versions 1.21.11 and above with Polydium.

Until now, if you were on 1.21.11, 26.1 or 26.2 and wanted shaders, you had to stay on OpenGL. That meant picking between your shader pack and the extra FPS most people get from Vulkan. Now you can have both.

![Iris shaders running on Vulkan](/media/blog/iris-on-vulkan/iris-vulkan.webp)

## How to get it

1. Restart the OneClient launcher, and make sure Polydium is on **v1.5.0** or newer.
2. Launch the game with Iris installed.
3. If you're on OpenGL, press **Try Vulkan** in the shader menu. You can also change it yourself in Video Settings → General → Graphics API.
4. Turn your shaders on.

Your shader packs and their settings stay the same. If something looks wrong, you can go back to OpenGL in the same place anytime. Switching needs a restart.

## What else is in this update

- Better performance on Vulkan if you have Iris installed but no shader pack on
- Shorter freezes when a lot of chunks load or unload at once, such as with Bobby
- Resource packs that replace the cloud shader, such as Faithless, now load on Vulkan on 1.21.11
- Fixed some Flashback replays failing to open, and a freeze when leaving one

If your shader pack looks broken or crashes on Vulkan, make a ticket in [our Discord](https://polyfrost.org/discord) with the name of the pack and your log, and we'll look into it.

If you don't have OneClient yet, [you can get it here](https://polyfrost.org/projects/oneclient).
