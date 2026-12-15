# Magna-Man

[Play Magna-Man in your browser](https://dantahir.github.io/Magna-Man/) · [Download the offline HTML](https://github.com/DanTahir/Magna-Man/raw/refs/heads/gh-pages/Magna-Man.html)

![Magna-Man on the New Meridian skyline](docs/title.png)

New Meridian, 2089. Three mercenary teams are hunting you across the streets, a skybridge and a rooftop. Break their pursuit, then stay in the city to free-roam.

Magna-Man can shape iron through touch. His wrist dispensers feed an unlimited supply of dust into a tether, a blade, or a burst of projectiles. The tether pulls only after connecting to a building. His red and black suit strengthens jumps, wall runs and sword strikes. It cushions hard landings and enemy hits, but some force gets through. Avoid further damage for a few seconds to regenerate.

## What's new in 0.2

Magna-Man faces his direction of travel through a swing, even while you turn the camera or fire with his free arm. At the top of a vertical arc, he retains his last horizontal heading until he starts moving across the city again.

Select **Showroom** on the title screen to see the Lynx R coupe, Lynx GT tourer, Magna-Man, the mercenary, and two civilian outfits. Drag to rotate, scroll to zoom, and use the arrow keys to switch models. Press Escape to return.

![Lynx R coupe in the showroom](docs/car.png)

## Your first swing

Start on the roof, look down the avenue, and hold **W** and **right mouse**. A cyan diamond or arrow indicates a reachable wall. Hold to chain swings between buildings or release just as you start rising. Press **Space** while attached for extra lift. To choose a specific facade, aim high at it. Above the skyline, dive until a wall comes back into reach.

![A swing down the central avenue](docs/swing.png)

| Input | Action |
| --- | --- |
| Mouse | Look and aim |
| W A S D | Run and steer. Push into a wall to run up it. |
| Right mouse, held | Attach and swing. Release to coast. |
| Space | Jump, wall jump, or launch from a tether |
| Shift | Dive in the air |
| Left mouse, held | Fire iron dust |
| E | Form the magnetic sword and slash |
| Escape or P | Pause and view controls |

The game uses a mouse, a keyboard, and WebGL 2. The camera captures the mouse during play. Red markers point to the remaining teams. Traffic, trains and civilians are ambient and vehicles cannot be driven. The playable district ends at the district edge indicator. The distant skyline is scenery.

## Run locally

Use Node.js 22.12 or later and npm. The model and fonts are local to the build. No server account or API key is needed.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To build the static site and standalone game, run `npm run build`. Serve `dist/` or open `dist/Magna-Man.html` directly. The `gh-pages` branch contains the published build and third-party notices.

## Models and simulation

- [Sculta scene generator](art/cast.mjs) emits Sculta-Pipe source. Run `node art/cast.mjs`, evaluate the output in an empty Sculta scene and export the complete scene to [cast.glb](public/models/cast.glb). The layered panels intentionally overlap. The shipped GLB includes the hero, sword, mercenary, two pedestrians, both car variants, a shared wheel, a train and modular building details.
- [Actors](src/actors.js) converts Sculta groups into animated joints and combines primitives per joint. [City](src/city.js) and [scenery](src/scenery.js) lay out the district, facades, sky, roads and elevated transit in Three.js.
- [Architecture](src/architecture.js) places the Sculta kit around the district. [Skyline](src/skyline.js) shades the atmosphere, window interiors and reflected street scene. [Film](src/film.js) adds ambient occlusion, bloom and tone mapping. The renderer adjusts resolution during sustained slow frames.
- [Motion](src/motion.js) runs a 120 Hz simulation with gravity, unilateral rope tension, steering, reeling, and surface checks. A blocked or out-of-range shot cannot create an aerial anchor.
- [Combat](src/fight.js) handles enemies, line of sight, damage, knockback, and the encounter states.

## Check a change

`npm test` exercises swing heading, anchoring, release, chained swings, falls, combat and mission reset. `npm run test:browser` uses Playwright with Microsoft Edge by default. Set `BROWSER_CHANNEL` to another installed Chromium channel if needed. Build first to include the offline smoke test. Pass `npm run test:browser -- --live` to check the published site. Screenshots go to `test-output/`.
