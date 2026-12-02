// Combat map layouts. Coordinates are world units (36 HU per unit).
// makeBlock(x, z, width, depth, height, kind, color, base).
// The bounds object is updated in place.
function fragCombatMap(map, bounds, makeBlock) {
 if(map==='fort'){Object.assign(bounds,{x:24,z0:-25,z1:65,y:14});return [makeBlock(-14,-10,12,14,4.8,'fort','#945747'),makeBlock(14,49,12,14,4.8,'fort','#577487'),makeBlock(-13,18,7,9,1.3,'timber','#8f7554'),makeBlock(13,28,7,9,1.8,'timber','#8f7554'),makeBlock(0,35,8,4,2.2,'wall','#766d5e'),makeBlock(-5,52,4,6,1.1),makeBlock(5,-13,4,6,1.1)];}
 if(map==='sniper'){Object.assign(bounds,{x:16,z0:-22,z1:108,y:12});return [makeBlock(-10,20,6,6,2.2,'wall'),makeBlock(10,36,6,6,2.2,'wall'),makeBlock(-10,61,6,6,2.8,'wall'),makeBlock(10,83,6,6,2.8,'wall'),makeBlock(0,94,5,3,1.1)];}
 if(map==='warehouse'){Object.assign(bounds,{x:18,z0:-16,z1:36,y:9});return [makeBlock(-7,5,4,7,3.5,'wall'),makeBlock(7,5,4,7,3.5,'wall'),makeBlock(-12,18,5,5,2.1),makeBlock(12,18,5,5,2.1),makeBlock(0,20,5,4,2.8,'wall'),makeBlock(-5,-8,4,4,1.2),makeBlock(5,-8,4,4,1.2),makeBlock(-6,29,4,4,1.7),makeBlock(6,29,4,4,1.7)];}
 const b=(x,z,w,d,h,kind='crate')=>({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h,kind});
 return map==='flat'?[]:map==='boxes'?[b(-5,8,4,4,1.0),b(5,8,4,4,1.8),b(-10,19,5,5,2.5),b(10,19,5,5,2.5),b(0,28,5,4,1.3),b(-6,-8,5,4,1.5),b(6,-8,5,4,1.5)]:[b(-11,10,5,5,1.25),b(-15,10,3,5,2.4),b(11,14,5,5,1.25),b(15,14,3,5,2.4),b(-7,28,5,3,3.1,'wall'),b(7,30,5,3,3.1,'wall'),b(-18,-8,7,7,1.2),b(18,-6,7,7,1.2),b(0,37,7,3,1.3),b(0,-13,6,3,1.0)];
}

// Endless parkour generation settings.
const FRAG_PARKOUR = { ahead: 100, gapMin: 2.0, gapMax: 3.4, checkpointEvery: 5 };
