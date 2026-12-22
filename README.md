# Magna-Man

[Play the Blender Version](https://dantahir.github.io/Magna-Man/) · [Play the Sculta Version](https://dantahir.github.io/Magna-Man/?version=sculta) · [Download both for offline play](https://github.com/DanTahir/Magna-Man/raw/refs/heads/gh-pages/Magna-Man.html)

![Magna-Man on the New Meridian skyline](docs/title.png)

New Meridian, 2089. Three mercenary teams are hunting you across the streets, a skybridge and a rooftop. Break their pursuit, then stay in the city to free-roam.

Magna-Man can shape iron through touch. His wrist dispensers feed an unlimited supply of dust into a tether, a blade, or a burst of projectiles. The tether pulls only after connecting to a building. His red and black suit strengthens jumps, wall runs and sword strikes. It cushions hard landings and enemy hits, but some force gets through. Avoid further damage for a few seconds to regenerate.

## Two ways to play

The **Blender Version** opens by default. Choose **Sculta Version** at the bottom right of the title screen to play the previous release. You can switch back in the same place. Changing editions reloads the game and starts a fresh run. The offline HTML includes both editions in one 38.5 MB file.

In 0.3, swing past rooftop observatories and trains into rain over the avenue. Watch for the different armor colors of the three mercenary squads. The new suit, mercenaries, pedestrians, vehicles and architectural pieces were built in Blender. The same Three.js models appear in the game and the showroom.

![Street level in New Meridian](docs/street.png)

Select **Showroom** to inspect the APEX R hypercar, NOVA GT tourer, Magna-Man, a mercenary and two civilians. Drag to turn and tilt the view, scroll to zoom and use the arrow keys to change models. Select a paint swatch to try a finish on either car. Press Escape to return.

![APEX R in the showroom](docs/car.png)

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

Use Node.js 22.12 or later and npm. The models, textures and fonts ship with the game. No server account or API key is needed.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To build the static site and standalone game, run `npm run build`. Serve `dist/` or open `dist/Magna-Man.html` directly. The `gh-pages` branch contains the published build and third-party notices.

## Rebuild the artwork

The [Blender scripts](art/blender) export directly into [public/models](public/models). The exports are checked in, so you only need Blender to edit or rebuild the models. Run these commands with Blender 5.3 from the project root. For the last command, download and extract [Human Base Meshes 1.4.1](https://mirror.blender.org/demo/asset-bundles/human-base-meshes/human-base-meshes-bundle-v1.4.1.zip) and supply the path to its blend file.

```sh
blender -b --factory-startup --python-exit-code 1 -P art/blender/hero.py
blender -b --factory-startup --python-exit-code 1 -P art/blender/fleet.py
blender -b --factory-startup --python-exit-code 1 -P art/blender/meridian.py
blender -b --factory-startup --python-exit-code 1 -P art/blender/people.py -- /path/to/human_base_meshes_bundle.blend
```

See [art credits](art/credits.txt) for the CC0 surfaces, sky and base meshes, and [texture prompts](art/campaigns.md) for the billboard and shop interiors.

The [Sculta edition](sculta/src) preserves the game scripts from [0.2](https://github.com/DanTahir/Magna-Man/tree/356bea2). To rebuild its model, run `node art/cast.mjs`, evaluate the output in an empty Sculta scene and export the complete scene to [cast.glb](public/models/cast.glb).

## Rendering and simulation

- [Actors](src/actors.js) poses the character rigs according to their motion. The hero follows the direction of travel while swinging, even when the camera turns or his free arm fires.
- [District](src/district.js) batches repeated pieces of architecture. [Street](src/street.js) varies vehicle and pedestrian detail with distance. [Skyline](src/skyline.js) and [shops](src/shops.js) shade the windows and interiors. [Film](src/film.js) adds ambient occlusion, bloom and tone mapping. The renderer adjusts resolution during sustained slow frames.
- [Motion](src/motion.js) runs a 120 Hz simulation with gravity, unilateral rope tension, steering, reeling, and surface checks. A blocked or out-of-range shot cannot create an aerial anchor.
- [Combat](src/fight.js) handles enemies, line of sight, damage, knockback, and the encounter states.

## Check a change

- `npm test` checks model integrity, rigs, skin weights, detail levels, swing heading, anchoring, release, chained swings, falls, combat and mission reset.
- `npm run test:browser` uses Playwright with Microsoft Edge by default. Set `BROWSER_CHANNEL` to another installed Chromium channel if needed. Build first to test both editions offline with networking disabled. Pass `npm run test:browser -- --live` to check the published site. Screenshots go to `test-output/`.
- `npm run test:traversal` uses the production build. It measures frame intervals, minimum render width, top speed and tether state over a nine-second swing at 1920 × 1080. Run `npm run build` first.
