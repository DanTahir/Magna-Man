# Magna-Man

[Play the Blender Version](https://dantahir.github.io/Magna-Man/) · [Play the Sculta Version](https://dantahir.github.io/Magna-Man/?version=sculta) · [Download both for offline play](https://github.com/DanTahir/Magna-Man/raw/refs/heads/gh-pages/Magna-Man.html)

![Magna-Man on the New Meridian skyline](docs/title.png)

New Meridian, 2089. Three mercenary teams are hunting you across the streets, a skybridge and a rooftop. Break their pursuit, then stay in the city to free-roam.

Magna-Man can shape iron through touch. His wrist dispensers feed an unlimited supply of dust into a tether, a blade, or a burst of projectiles. The tether pulls only after connecting to a building. His red and black suit strengthens jumps, wall runs and sword strikes. It cushions hard landings and enemy hits, but some force gets through. Avoid further damage for a few seconds to regenerate.

## Two ways to play

The **Blender Version** opens by default. Choose **Sculta Version** at the bottom right of the title screen to play the original 0.2 release. You can switch back in the same place. Changing editions reloads the game and starts a fresh run. The offline HTML includes both editions in one 51.6 MB file.

## Explore New Meridian in 0.5

At the starting lift, press **F** to face the passage entrance. Hold **W** to run through the tower, across a bridge and into the next building. Hold **right mouse** as you run to swing from the ceiling. Turn around at the far end and follow the green floor lights back through the city. The longest route runs 322 m through six towers.

![A Canopy Gardens skybridge leading into a tower](docs/skywalk.png)

Press **1**, **2** or **3** beside a numbered lift to change floors. Where a route cuts through the building, **F** takes you from the lift to the entrance on that floor. You can also walk straight in from the street or a bridge.

| Key | Floor | Along the promenade |
| --- | --- | --- |
| 1 | Lantern Row · street | Noodle stands, late-night markets, glowing paper lanterns |
| 2 | Circuit Walk · 18 m | Arcade cabinets, drone labs, record shops, techwear |
| 3 | Canopy Gardens · 38 m | Cherry trees, flower shops, bookshops and tea rooms |

![Inside a pedestrian passage with shops and the bridge ahead](docs/passage.png)

Nine elevated routes connect shopping decks, including a four-way junction above a vendor plaza on Circuit Walk. Across all three levels, 26 passages cut through 19 towers. Shoppers walk between buildings and stop at the displays. The passages are open for exploration. Individual store interiors are window displays.

Look for the golden rings, violet spiral towers, sweeping fins and stepped spires as you travel. The open center of each gold ring is wide enough to fly through.

[Swinging between towers](docs/bridge.png) · [All three levels](docs/tiers.png) · [Lantern Row](docs/street.png) · [Canopy Gardens](docs/canopy.png)

![Shoppers on Circuit Walk](docs/circuit.png)

## Showroom

Select **Showroom** to inspect the APEX R hypercar, NOVA GT tourer, Magna-Man, a mercenary and two civilians. Drag to turn and tilt the view, scroll to zoom and use the arrow keys to change models. Select a paint swatch to try a finish on either car. Press Escape to return.

![APEX R in the showroom](docs/car.png)

## Your first swing

From your starting position, look down the avenue and hold **W** and **right mouse**. A cyan diamond or arrow indicates a reachable wall. Hold to chain swings between buildings or release just as you start rising. Press **Space** while attached for extra lift. To choose a specific facade, aim high at it. Above the skyline, dive until a wall comes back into reach.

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
| F | Go from a lift to the passage entrance on the same floor when available |
| 1 / 2 / 3 | Select a floor beside an express lift in the Blender Version |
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
blender -b --factory-startup --python-exit-code 1 -P art/blender/landmarks.py
blender -b --factory-startup --python-exit-code 1 -P art/blender/market.py
blender -b --factory-startup --python-exit-code 1 -P art/blender/arcades.py
blender -b --factory-startup --python-exit-code 1 -P art/blender/people.py -- /path/to/human_base_meshes_bundle.blend
```

See [art credits](art/credits.txt) for the CC0 surfaces, sky and base meshes, and [texture prompts](art/campaigns.md) for the billboard and shop interiors.

The [Sculta edition](sculta/src) preserves the game scripts from [0.2](https://github.com/DanTahir/Magna-Man/tree/356bea2). To rebuild its model, run `node art/cast.mjs`, evaluate the output in an empty Sculta scene and export the complete scene to [cast.glb](public/models/cast.glb).

## Rendering and simulation

- [Actors](src/actors.js) poses the character rigs according to their motion. The hero follows the direction of travel while swinging, even when the camera turns or his free arm fires.
- [Skyways](src/skyways.js) split towers into real wall, floor and ceiling sections for collision, tether attachment, visibility and rendering. [Arcades](src/arcades.js) add the Blender gates, ribs and shop bays. [Passage surfaces](src/passageSurfaces.js) render the lit floor and ceiling panels in one draw.
- [Market layouts](src/levels.js) define the walkable decks, stalls, lift destinations and crossings. [Shoppers](src/shoppers.js) reuse 48 animated rigs for more than 1,300 simulated pedestrians. [Market glass](src/marketGlass.js) projects shop displays and their reflections onto the upper decks.
- [District](src/district.js) batches repeated pieces of architecture. [Street](src/street.js) varies vehicle and pedestrian detail with distance. [Skyline](src/skyline.js) and [shops](src/shops.js) shade the windows and interiors. [Film](src/film.js) adds ambient occlusion, bloom and tone mapping. The renderer adjusts resolution during sustained slow frames.
- [Motion](src/motion.js) runs a 120 Hz simulation with gravity, unilateral rope tension, steering, reeling, and surface checks. A blocked or out-of-range shot cannot create an aerial anchor.
- [Combat](src/fight.js) handles enemies, line of sight, damage, knockback, and the encounter states.

## Check a change

- `npm test` checks the models, pedestrian routes, lift arrivals, passage clearances, bidirectional crossings on foot and in flight, skyline collisions, swing heading, anchoring, release, chained swings, falls, combat and mission reset.
- `npm run test:browser` uses Playwright with Microsoft Edge by default. Set `BROWSER_CHANNEL` to another installed Chromium channel if needed. Build first to test both editions offline with networking disabled. Pass `npm run test:browser -- --live` to check the published site. Screenshots go to `test-output/`.
- `npm run test:traversal` uses the production build. It measures frame intervals, minimum render width, top speed and tether state over a nine-second swing at 1920 × 1080. Run `npm run build` first.
