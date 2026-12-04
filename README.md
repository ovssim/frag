# Fragging Match — V6.7

Extract into the root of your GitHub Pages repository, keeping `assets/` intact. Enable Pages from the main branch / root. Serve through HTTP rather than opening index.html as a local file.

Preserves your uploaded HTML, game settings and custom weapon balance. New rifle and Shortstop mechanics are browser approximations. Default models load on demand. Sniper Rifle uses the regular-metal texture from the compressed updated pack and the corresponding geometry from the earlier uncompressed pack. Scattergun uses the gold/wood variant only. Both plus Shortstop retain color and metallic/roughness maps; WebGL uses approximate highlights, while the canvas fallback approximates highlights using the available material data.

Only upload assets you have permission to redistribute. Existing license attribution in index.html is retained.

## V6.2
Frontier Justice: 3 shells, 10 pellets, 10 maximum health. Each damaging enemy volley grants two stacking mini-crit shots; one charge is consumed per shot, even on a miss. Mini-crits deal 135% damage without falloff. Cow target: select Practice > Target shape > Cow; the supplied cow mesh was rendered to an alpha-masked sprite for mobile performance. White milk tracers retain existing enemy damage/cooldown. Reloads use procedural weapon poses and ammunition props; the rifles cycle their bolts after shots. They are not original TF2 skeletal animations. Existing custom weapon values are unchanged.

## V6.3: map materials
All seven arenas use original procedural, tiled textures by default. No Valve map images are bundled. Existing geometry, collisions, targets and weapon balance are unchanged.

In Assets > Map materials, use Enable map textures to turn textures on or off, and select Balanced or High detail. Choose a surface from the list and import your own base-color VTF, PNG, JPEG or WebP. Imports are applied locally to all maps using that surface and saved in browser local storage where available. Restore selected material restores its procedural default.

For original TF2 textures, extract the desired base-color .vtf files from Steam/steamapps/common/Team Fortress 2/tf/tf2_textures_dir.vpk with a VPK extractor such as GCFScape. Transfer the files to your iPad if needed. Choose base color rather than normal or light maps. The importer supports single-frame 2D VTF 7.0–7.5, including DXT1/3/5 and selected uncompressed formats. For unsupported textures export an ordinary PNG. VMT shaders, BSP geometry, and VPK extraction are not supported in-browser. This is a texture-only update, not an exact Source engine material or map renderer.

Rendering uses adaptive affine texture triangles; high detail reduces perspective distortion at greater rendering cost. Actual iPad performance may vary.

Update files: index.html, game.js, settings.js, map-textures.js, README.md. Keep the existing maps, CSS, weapons and model assets.

## V6.4: Death, reload and rendering update
- Eliminated targets immediately respawn while their cosmetic corpses remain for four seconds. Chad dummies have physics-driven joint chains; Chud orbs and cow cutouts tumble. Corpses never intercept shots or block movement.
- A lethal enemy shot starts a 2.3-second falling, rolling first-person death camera before the results screen. A five-entry kill feed shows weapon, target and critical/headshot/backstab/afterburn tags, including player deaths. Entries fade after six seconds.
- Auto-reload starts after 0.4 seconds with missing ammunition and the fire input released; it respects reserve ammunition and can be disabled in Practice. Manual reloading and existing rifle bolt cycling remain. Kunai is unchanged.
- Map rendering now removes intersecting decorative layers, culls hidden box faces, and splits/sorts map polygons by planes. Textured mode avoids overlapping guide lines. On compatible browsers, WebGL batches add perspective-correct tiled textures, mipmaps and depth testing; the improved Canvas path remains as a fallback. No changes to collision layouts or original imported textures. Billboard targets and corpses still use approximate center-based occlusion, and Canvas projection may retain minor seams.
- Checks: all seven maps from four angles, four-second corpse lifetimes, target respawn and feed, 0.4-second reload and falling death camera passed Chromium Canvas smoke tests. WebGL context creation was blocked in the test environment; physical iPad and WebGL gameplay remain untested.

Replace index.html, game.js, settings.js, map-textures.js and README.md. Existing weapons, maps, styles, and assets are unchanged.

## V6.5: Toggle, damage numbers and material highlights
- Assets > Map materials > Enable map textures switches between solid-color and textured rendering without removing imported textures. Existing saved Classic solid colors settings migrate to the new checkbox. Quality settings remain independent.
- Interface > Floating damage numbers controls random-offset world-space damage labels. Shotgun pellets are totaled per target per shot, critical and mini-critical hits are gold, regular damage red and afterburn orange. Backstab labels show the health removed. Labels float upwards, fade, and expire after two seconds of active simulation; misses create none.
- Model rendering now reads smooth vertex normals and metallic/roughness factors and textures where available. WebGL approximates studio reflections and highlights; Canvas uses baked material-aware highlights. Neither path reproduces Source's exact lighting or full PBR normal-map rendering. No GLB files were changed.
- Chromium checks passed for direct shot damage totals, flare and burn damage, knife damage, two-second label lifetime, map toggle, damage toggle, and five weapon model imports. Canvas weapon rendering ran successfully. WebGL was unavailable in the test environment, so GPU appearance and physical iPad performance are unverified.

## Cumulative update from V6.2
The V6.3–V6.5 update contains the latest index.html, game.js, settings.js, map-textures.js and README.md. Replace those files together; add map-textures.js if it does not exist. It assumes V6.2 weapon and cow assets are already installed. The full GitHub edition is available if you need a fresh installation. Existing browser settings and imported materials are retained. Back up any local edits to the five replacement files before installing.


## V6.6 — Force-A-Nature physics
Self recoil sets aim-axis velocity to -300 HU/s while retaining perpendicular momentum, then adds 50 HU/s upward. One launch per airborne interval, reset on landing/checkpoint recovery. Target launch requires over 30 damage and less than 400 HU center-to-center range; force uses 3 times damage, capped at 1000 HU/s for a standard player hull, with a 268.328 HU/s upward component and minimum upward impulse for grounded targets. Target special knockback resets on landing. Both have a brief movement-control penalty; targets use simplified collision and air control, and lethal launches carry into ragdolls. This is a browser approximation of the Source SDK, not its full movement/damage simulation. Custom weapon stats remain unchanged.
Reference: https://github.com/ValveSoftware/source-sdk-2013/blob/master/src/game/shared/tf/tf_weapon_shotgun.cpp
Install over V6.5 by replacing game.js and index.html; README.md is optional.


## V6.7 — Freightworks
New original TF2-inspired 4,680 × 6,336 HU map with two traversable levels (ground and 129.6 HU mezzanine), RED/BLU industrial depots, two bridges, four stairs, side loading yards, original containers, cylindrical tanks, pitched roofs, service rail sidings and utility props, and ground/upper target spawns. Existing map texture imports apply. No Valve map assets are redistributed. Select Freightworks in Practice. Geometry, collision and layout are in maps.js; cached static BSP and overhead collision are in game.js.


## V6.8 — Open Freightworks
Freightworks keeps its two main floors, but the outdoor invisible ceiling is removed. Physical walls, floors, roof treads, props and the horizontal map border remain solid. Two exterior maintenance staircases reach the now-solid stepped roofs. Additional interior partitions, crate stacks, courtyard barricades, loading shelters, freight wagons and bridge cover expand the map. Targets can also spawn on roof surfaces near a player at roof height. Indoor maps retain their real ceilings; parkour retains its fall recovery. No changes to weapon stats, models, materials or settings. Install over V6.7 by replacing game.js, maps.js, index.html and optionally README.md.

Validation: Chromium Canvas smoke tests passed for rooftop stairs, roof traversal and jumping, horizontal borders at height, original stairs and bridges, overhead collisions, ground/upper/roof spawn positions, all eight maps and texture toggling. WebGL was unavailable; physical iPad performance and full gameplay are untested.

## V6.9 — Mobile performance
Automatic performance mode detects iPad/Android/mobile touch devices. It uses lightweight Canvas map textures, cached weapon artwork with baked material highlights, a lower adaptive resolution, and fewer cosmetic ragdoll solver iterations. All fixed maps cache static geometry sorting; collision queries use a spatial grid. Interface > Performance mode can force full quality or performance mode. Frame rate limit offers 60, 30, or uncapped; the FPS readout updates during play. Texture toggle is retained. For slower devices, select Performance, Low resolution, and turn off map textures; optionally set 30 FPS. Full quality retains the existing GPU path where available. Actual speed depends on device/browser.

Maximum FPS mode temporarily bypasses all map textures without changing the saved material toggle or imported files.


## V7.0 — modular stats, obstacle parkour, death physics and lighting
Uses the user's updated game.js and weapons.js as the base. See WEAPON_STATS.md for supported editable effects and examples. Add or remove whole weapon definitions without editing HTML. Force-A-Nature's mini-crit charges and Frontier Justice's crit healing now work. Mini-crit kills count for crit healing. All submitted numeric weapon balance and health pack values retained, including 5 HP Force-A-Nature and Shortstop, 90 critical flare damage and 2 HP packs.
Parkour now alternates eight challenge stages with lateral routes, high double jumps, crate vaults, catwalks, crouch tunnels and slalom barriers. Checkpoints every eight platforms; Scout double jump recommended. Platforms use height-aware collision and have varied gaps. Ragdolls now have 13 joints with collision and ground friction, and expire after 4 seconds. Player death camera tracks ragdoll head, with results after 2.8 seconds. Directional sunlight/overhead-light approximation and material-aware reflections in full-quality WebGL; mobile uses stronger cached baked highlights to protect FPS.
Testing: JS syntax, injected Chromium Canvas tests for gameplay/parkour/ragdolls and custom weapon additions/removals passed. Browser file navigation was blocked; WebGL unavailable in this environment. No full manual parkour run or physical iPad test.
