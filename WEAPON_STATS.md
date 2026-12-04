# Editing weapons.js — V7.0

All weapon definitions are discovered when the page loads. Add a new uniquely named object to `FRAG_WEAPONS`, or delete an existing object (leave at least one). Both the weapon selector and the model importer update automatically. If a saved selection has been removed, the first remaining weapon is selected. Reload the page after editing. Use valid JavaScript object syntax and positive finite values for damage, timings and speeds; counts should be nonnegative integers. An absent optional effect is disabled unless noted below. Arbitrary unknown keys do not create new mechanics: new behaviors still require code.

Example: add these to any existing hitscan shotgun's object, separated with commas:

```js
"miniCritsPerHit": 2,
"miniCritMultiplier": 1.35,
"critHeal": 1,
"killHeal": 1,
"burnSeconds": 5,
"burnDamage": 3
```

Taking one damaging enemy hit grants two charges; a fired shot consumes one even on a miss. On lethal critical or mini-critical hits, healing stacks with normal kill healing. Healing is limited to the current weapon's maximum health. Burn damage is applied once per second. Removing `miniCritsPerHit`, `critHeal`, `killHeal` or the burn fields disables the corresponding effect. Backstab healing is separate.

## Supported keys

| Key | Effect / default |
|---|---|
| `name` | Display name |
| `type` | `hitscan` (default), `rifle`, `projectile`, `melee` |
| `maxHealth` | Permanent player HP cap; default 10 |
| `clip`, `reserve`, `pellets` | Loaded ammo, reserve ammo, pellets per hitscan shot; defaults 6, 32, 1 |
| `damage`, `fireInterval` | Damage per pellet/hit, seconds between shots; defaults 6, 0.625 |
| `reload`, `shellReload` | First reload and subsequent shell time, in seconds; defaults 0.7, 0.5 |
| `reloadMode` | `shell` (default), `magazine` (retains loaded rounds), `replace` (discards remaining clip); rifles cycle, melee does not reload |
| `reloadAnimation` | `shell`, `magazine`, `cylinder`, `break`; rifle uses bolt cycle |
| `headRatio` | Head hitbox relative to target radius; default 0.3 |
| `asset`, `axis` | GLB filename within assets/, orientation; omit asset for built-in fallback where available |
| `spread` | Hitscan angular spread; default 0.042; revolvers use spread when inaccurate |
| `fixedSpread`, `spreadGrowth`, `spreadMax` | Fixed-pattern pellets, spread growth per shot, maximum growth steps |
| `damageCurve` | `revolver` for revolver damage curve; otherwise shotgun curve |
| `rampUp`, `rampCap`, `falloff`, `noFalloff` | Shotgun near-range maximum, optional maximum multiplier cap, minimum far-range multiplier, optional no falloff |
| `miniCritsPerHit`, `miniCritMultiplier` | Charges per damaging incoming hit (0 by default), damage multiplier (1.35 default); hitscan mini-crits ignore falloff |
| `critHeal`, `killHeal`, `hitHeal` | HP restored on critical/mini-critical kill, any kill, or direct hit per target (all 0 by default). Effects stack, capped at maxHealth. |
| `headDamage`, `headFalloff`, `headCooldown`, `headRange` | Hitscan headshot damage enables precision headshots; damage loss at maximum range, time between precise shots, range in HU |
| `scopeRequired`, `scopeDelay`, `chargeDelay`, `chargeTime` | Rifle-only: require scope, seconds before firing scoped, charge delay, charge buildup time |
| `chargeDamage`, `headMultiplier`, `fullChargeMultiplier`, `penetrateFullCharge` | Rifle-only charge bonus, scoped head multiplier, full charge bonus, full-charge penetration |
| `backstab`, `backstabHeal`, `meleeRange` | Melee-only lethal rear attack enable, heal on backstab, reach in HU |
| `burnSeconds`, `burnDamage` | Apply afterburn on surviving hits; both must be positive |
| `critDamage` | Projectile damage on a burning target (disabled when absent) |
| `projectileSpeed`, `projectileGravity` | Projectile velocity (HU/s) and gravity multiplier, defaults 2000 and 0.3 |
| `selfKnockback`, `selfLift` | Airborne recoil speed and upward lift (HU/s); selfKnockback enables it |
| `knockbackMultiplier`, `knockbackRange`, `knockbackMinDamage`, `knockbackCap`, `knockbackLift`, `knockbackStun` | Target impulse enable/multiplier, range (HU), minimum exclusive damage, velocity cap (HU/s), upward lift (HU/s), movement stun (seconds). Landing resets launch. |
| `boostPerDamage`, `boostMinSpeed`, `boostMaxSpeed`, `boostLossOnHit`, `boostLossOnJump` | Damage-based speed boost, HU/s endpoints, boost percentage lost on hit/double jump |

`FRAG_PICKUPS.killsPerPack` controls the number of kills before a health pack drops; `FRAG_PICKUPS.heal` controls the heal amount. Keep killsPerPack positive.

## Add a weapon

Add a comma after the preceding weapon object, then insert an object like this inside FRAG_WEAPONS:

```js
"custom_shotgun": {
  "name": "CUSTOM SHOTGUN",
  "type": "hitscan",
  "maxHealth": 8,
  "clip": 4,
  "reserve": 32,
  "pellets": 8,
  "damage": 7,
  "fireInterval": 0.5,
  "reload": 0.75,
  "reloadMode": "shell",
  "miniCritsPerHit": 1,
  "critHeal": 1,
  "asset": "scattergun_australium.glb",
  "axis": "negativey_zup"
}
```

You can reuse an existing model. A new model should be uploaded to assets/ and referenced by filename. Do not add a second key with the same weapon ID.

## V7.1 additional optional attributes

These work alongside the V7.0 keys. Add them inside a weapon definition; remove them to restore the default. The existing weapon definitions have not been rebalanced. Durations are seconds; distances and speeds are Hammer units (HU).

| Key | Behavior / default |
|---|---|
| `moveSpeedMultiplier` | Multiplier on normal or boost movement speed (1). |
| `extraJumps` | Additional jumps per airborne interval (0), in addition to Scout's two or standard class's one. |
| `damageResistance` | Fraction of incoming damage blocked, 0–1 (0); player HP can be fractional. |
| `critChance`, `critMultiplier` | Random full-crit chance per attack (0–1, default 0) and full-crit multiplier (3). Existing special headshots and burning-target critical damage take precedence. |
| `critOnBackHit` | Full crit when striking a target from its rear (false). |
| `miniCritAirborneTargets` | Mini-crit against airborne targets (false). |
| `miniCritOnKill` | Stored mini-crit charges gained per kill (0). |
| `ammoOnKill` | Loaded rounds restored on kill (0), capped at clip size. |
| `reloadOnKill` | Instantly fills missing loaded rounds from reserve on kill (false). |
| `autoReloadDelay` | Seconds without firing before auto reload (.4). |
| `splashRadius` | Projectile blast radius in HU (0); positive enables explosive rocket impacts. |
| `splashMinMultiplier` | Damage fraction at blast edge (.5). |
| `rocketJumpForce` | Self-launch velocity scale in HU/s (0). Only applies within a rocket's splash radius. |
| `selfDamage` | Maximum player HP cost of a nearby self-blast (0), falls with distance. |
| `projectileLife` | Projectile lifetime (4). |
| `sheen` | Optional weapon-specific sheen color override: `gold`, `green`, `blue`, `purple`, `orange`, `red`, `team`, `emerald`, `pink`, or `off`. Global Off always wins. |
| `sheenIntensity` | Sweep strength, 0–2 (1). |
| `sheenMinKills` | Kills needed before sheen begins (0). |

Example (add to an existing weapon; don't paste duplicate keys):

```js
"moveSpeedMultiplier": 1.15,
"extraJumps": 1,
"damageResistance": 0.2,
"critChance": 0.05,
"ammoOnKill": 2,
"miniCritOnKill": 1,
"sheen": "purple",
"sheenMinKills": 5
```

`projectileGravity` is a multiplier of normal gravity, so `0` gives straight rockets. Positive `splashRadius` works on projectile weapons only. The Black Box uses 90 direct damage, 3 rockets, 20 reserve, 1100 HU/s speed, 146 HU blast radius and +1 player HP per enemy damaged. Player self-blast damage and rocket jumping are scaled to this trainer's small health system; not exact Source engine physics.

V7.2 removes enemy classes and their configuration file. Target HP, shape, speed and AI are controlled by the normal settings. Infection uses classic targets with melee pursuit.

## V7.3 config diagnostics

Edit the deployed file named exactly weapons.js. Reload the page or use the new button in Practice. Active weapon values displays the normalized settings that the engine is using. Numeric strings for supported numeric keys are accepted, though plain numbers are recommended. A fresh file is requested at each load; old GitHub Pages deployments still need to finish before the new file can be served. Rifle reserve values are not used by the existing rifle total-rounds system; unknown attributes do not implement new mechanics.
