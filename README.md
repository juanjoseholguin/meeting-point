# Meeting Point

A first-person learning game about five emergencies: earthquake, flood, landslide, volcano and tsunami. You walk through the place, the danger starts, and when it is time to decide, time stops. Rain hangs in the air while you choose. You can die, from a dangerous answer or from staying where the danger is. The game never shows blood: it tells you why it happened and lets you try again from that point.

**Play it:** https://meeting-point-game.vercel.app

**Case study and trailer:** https://www.behance.net/gallery/260448797/Meeting-Point

![A wet street at night in the flood level](public/p/flood.webp)

## What is inside

- **Six places in real-time 3D**, with PBR textures, wet reflections, rain, falling ash, a slope that comes down with rocks that fall, roll and block the road, and a sea that pulls back.
- **Fifteen decisions**, three per emergency (before, during, after). Each right answer links to the official guide it comes from.
- **Go down or stay up?** What changes if you are on a high floor or a low one, for earthquake, flood and tsunami.
- **Study cards**: the same fifteen decisions without 3D, for a class or a slow phone.
- **Family plan**: meeting points, contacts and a go-bag list, saved only on your device and exported as an image.
- **VR mode** on headsets whose browser supports WebXR. Tested with an emulator, not yet on a physical headset.
- English and Spanish, keyboard, touch, "walk for me", reduced motion.

## How it is built

Vite and three.js, no framework. The image pipeline (`src/post.js`) is written by hand: screen-space reflections, ambient occlusion, light scattering around street lamps, rain, bloom and tone mapping. Shadows redraw only when something moves, and the resolution adapts on its own, so it runs at around 60 fps on a laptop with integrated graphics. Every sound is synthesised in the browser with Web Audio (`src/audio.js`).

```bash
npm install
npm run dev
```

## Sources

Ready.gov, the National Weather Service, the Earthquake Country Alliance and Bogotá's IDIGER. The links are next to each answer and in `src/data.js`.

This is a learning game, not official training. In an emergency, follow your local authorities.

## Credits

Design and development: [Juan José Holguín](https://holguin.vercel.app). Made with the help of AI tools. Textures, models and skies: [Poly Haven](https://polyhaven.com) (CC0).
