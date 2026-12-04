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
