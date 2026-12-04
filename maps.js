// Combat map layouts. Coordinates are world units (36 HU per unit).
// makeBlock(x, z, width, depth, height, kind, color, base).
// The bounds object is updated in place.
function fragCombatMap(map, bounds, makeBlock) {
 if(map==='freight')return fragFreightMap(bounds,makeBlock);
 if(map==='fort'){Object.assign(bounds,{x:24,z0:-25,z1:65,y:14});return [makeBlock(-14,-10,12,14,4.8,'fort','#945747'),makeBlock(14,49,12,14,4.8,'fort','#577487'),makeBlock(-13,18,7,9,1.3,'timber','#8f7554'),makeBlock(13,28,7,9,1.8,'timber','#8f7554'),makeBlock(0,35,8,4,2.2,'wall','#766d5e'),makeBlock(-5,52,4,6,1.1),makeBlock(5,-13,4,6,1.1)];}
 if(map==='sniper'){Object.assign(bounds,{x:16,z0:-22,z1:108,y:12});return [makeBlock(-10,20,6,6,2.2,'wall'),makeBlock(10,36,6,6,2.2,'wall'),makeBlock(-10,61,6,6,2.8,'wall'),makeBlock(10,83,6,6,2.8,'wall'),makeBlock(0,94,5,3,1.1)];}
 if(map==='warehouse'){Object.assign(bounds,{x:18,z0:-16,z1:36,y:9});return [makeBlock(-7,5,4,7,3.5,'wall'),makeBlock(7,5,4,7,3.5,'wall'),makeBlock(-12,18,5,5,2.1),makeBlock(12,18,5,5,2.1),makeBlock(0,20,5,4,2.8,'wall'),makeBlock(-5,-8,4,4,1.2),makeBlock(5,-8,4,4,1.2),makeBlock(-6,29,4,4,1.7),makeBlock(6,29,4,4,1.7)];}
 const b=(x,z,w,d,h,kind='crate')=>({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h,kind});
 return map==='flat'?[]:map==='boxes'?[b(-5,8,4,4,1.0),b(5,8,4,4,1.8),b(-10,19,5,5,2.5),b(10,19,5,5,2.5),b(0,28,5,4,1.3),b(-6,-8,5,4,1.5),b(6,-8,5,4,1.5)]:[b(-11,10,5,5,1.25),b(-15,10,3,5,2.4),b(11,14,5,5,1.25),b(15,14,3,5,2.4),b(-7,28,5,3,3.1,'wall'),b(7,30,5,3,3.1,'wall'),b(-18,-8,7,7,1.2),b(18,-6,7,7,1.2),b(0,37,7,3,1.3),b(0,-13,6,3,1.0)];
}

// Endless parkour generation settings.
const FRAG_PARKOUR = { ahead: 100, gapMin: 2.0, gapMax: 3.4, checkpointEvery: 8 };

// Freightworks: original two-storey TF2-inspired industrial arena. 130 x 176 world units.
// Solid structures have explicit bottom/top heights; decorative pieces never block movement.
function fragFreightMap(bounds,makeBlock){
 Object.assign(bounds,{x:65,z0:-88,z1:88,y:Infinity});
 const b=[],add=(x,z,w,d,top,kind,color,base=0,material=null,decor=false)=>{const o=makeBlock(x,z,w,d,top,kind,color,base);o.material=material;o.decor=decor;b.push(o);return o;};
 const deck=3.6,wallTop=7.65;
 for(const side of [-1,1]){
  const z=v=>v*side, team=side<0?'redwood':'blumetal',teamColor=side<0?'#a35743':'#527b94';
  // A continuous mezzanine and physically climbable roof; walk underneath on ground level.
  add(0,z(55),76,30,deck,'deck','#957b58',3.18,{side:'metal',top:'wood'});
  add(0,z(55),78,31,8.08,'roof','#59564e',wallTop,'roof');
  // Stepped industrial roof: each visible tread has matching collision; no invisible roof cap.
  for(let i=0;i<15;i++){
   const depth=31/15,level=Math.min(i,14-i)+1;
   add(0,z(39.5+depth*(i+.5)),78,depth,8.08+level*.36,'roof','#645a4c',8.08,'roof');
  }
  // External maintenance stair, outside the depot, leading to the eave.
  const stairX=side*41.15;
  for(let i=0;i<23;i++)add(stairX,z(8+(i+.5)*1.4),4.1,1.4,(i+1)*.37,'stair','#82735c',0,'wood');
  // Solid landing bridges the narrow seam between roof and access stairs.
  add(stairX,z(40.8),4.1,1.2,8.51,'deck','#82735c',8.05,'wood');
  // Full rear wall and split side walls, with ground-level side doors.
  add(0,z(70.3),76,.6,wallTop,'fort',teamColor,0,team);
  for(const x of [-37.7,37.7]){
   add(x,z(47),.6,14,wallTop,'fort',teamColor,0,team);
   add(x,z(65),.6,10,wallTop,'fort',teamColor,0,team);
   add(x,z(56),.6,4,wallTop,'fort',teamColor,2.9,team);
  }
  // Ground-level facade: main doorway and two stairs / service entrances.
  for(const [a,c] of [[-38,-29],[-21,-7],[7,21],[29,38]])add((a+c)/2,z(40.3),c-a,.6,3.17,'fort',teamColor,0,team);
  // Upper facade is mostly open: balconies look into the courtyard.
  for(const x of [-34.5,34.5])add(x,z(40.3),7,.6,wallTop,'fort',teamColor,deck,team);
  add(0,z(40.3),62,.6,wallTop,'fort',teamColor,6.8,team);
  // Staircases: nine 14.4 HU risers, wide enough for both movement classes.
  for(const x of [-25,25])for(let i=0;i<9;i++)add(x,z(28+1.3333333333*(i+.5)),6,1.3333333333,(i+1)*.4,'stair','#927454',0,'wood');
  // Balcony railing sections leave open connections at bridges and stairs.
  for(const [a,c] of [[-31,-28],[-22,-19],[-11,11],[19,22],[28,31]])add((a+c)/2,z(40.05),c-a,.16,4.42,'rail','#584b3e',4.24,'metal');
  // Ground and upper support pillars, inner partitions, storage crates.
  for(const x of [-31,-10,10,31])add(x,z(57),.85,.85,wallTop,'beam','#54473a',0,'wood');
  for(const x of [-20,20]){
   add(x,z(63),7,4,2.1,'crate','#897256',0,'wood');
   add(x,z(53),6,3,5.35,'crate','#9a7b54',deck,'wood');
  }
  // Original industrial props: loading containers, cable boxes, fence panels, awnings.
  for(const x of [-48,48]){
   add(x,z(57),9,15,3.05,'container',teamColor,0,team);
   add(x,z(57),9.15,.35,3.15,'trim','#4c5353',0,'metal',true);
   for(const zz of [50,64])add(x,z(zz),9.2,.25,3.15,'trim','#4c5353',0,'metal',true);
   add(x,z(33),5,5,1.5,'crate','#9d805c',0,'wood');
   add(x,z(77),5.6,5.6,5.5,'tank','#969183',0,'metal').shape='cylinder';
   add(x,z(77),5.9,5.9,5.75,'tankcap','#686c66',5.5,'metal',true).shape='cylinder';
  }
  // Raised team-colour signboards, trim and windows (original geometry).
  add(0,z(39.8),12,.35,6.82,'sign',teamColor,5.15,null,true);
  add(0,z(39.58),10,.12,6.36,'sign','#e6d2a7',6.12,null,true);
  for(const x of [-34.5,34.5]){
   add(x,z(39.93),3.8,.13,6.4,'window','#27363a',5.0,null,true);
   add(x,z(39.81),4.1,.1,5.03,'trim','#b5a083',4.88,null,true);
  }
 }
 // Twin bridges: cover beneath, long sightlines and two elevated ways between bases.
 for(const x of [-15,15]){
  add(x,0,7,80,deck,'deck','#947d59',3.18,{side:'metal',top:'wood'});
  for(const z of [-28,-9,9,28])for(const a of [-1,1])add(x+a*3.0,z,.65,.8,3.18,'beam','#5c4d3e',0,'wood');
  // Split guardrails at intervals; walkable bridge width remains clear.
  for(const z of [-30,-10,10,30])for(const a of [-1,1])add(x+a*3.4,z,.16,17,4.45,'rail','#5d5143',4.25,'metal');
 }
 // Wide courtyard with asymmetric cover; outer yards allow long rotations.
 for(const [x,z,w,d,h] of [[-7,14,4,5,1.3],[7,-17,4,5,1.6],[-36,-6,7,9,2.3],[34,9,8,6,2.1],[-47,16,5,4,1.4],[47,-18,5,5,1.5],[-35,23,4,4,1.1],[36,-24,4,4,1.1]])add(x,z,w,d,h,'crate','#8e7454',0,'wood');
 for(const x of [-63.5,63.5])for(const z of [-60,-20,20,60])add(x,z,1,39.8,5.6,'wall','#80786b',0,'brick');
 for(const z of [-86.5,86.5])add(0,z,126,1,5.6,'wall','#81766a',0,'brick');
 // Service rail sidings with metal rails and timber sleepers, no movement collision.
 for(const x of [-49,49]){
  for(let z=-9;z<=9;z+=3) add(x,z,4.5,.34,.055,'track','#62533d',0,'wood',true);
  for(const dx of [-1.55,1.55])add(x+dx,0,.13,20,.13,'track','#72797a',.06,'metal',true);
 }
 // Small original pipe/vent props and bollards in the outer lanes.
 for(const x of [-54,54])for(const z of [-24,24]){add(x,z,2.8,2.8,1.4,'utility','#596568',0,'metal');add(x,z,3.05,3.05,1.56,'trim','#8b8b78',1.4,'metal',true);}
 // Expanded Freightworks: varied cover, open service structures, and interior routes.
 for(const side of [-1,1]){
  const z=v=>v*side,team=side<0?'redwood':'blumetal',tc=side<0?'#98533f':'#56798b';
  // Interior partitions with open ends and central circulation; no sealed rooms.
  for(const x of [-24,24]){
   add(x,z(59),.55,5,2.65,'wall','#81766a',0,'brick');
   add(x,z(59),.55,5,6.25,'wall',tc,deck,team);
   add(x,z(46),3.2,2.5,1.05,'crate','#9a7954',0,'wood');
   add(x,z(46),3.2,2.5,4.75,'crate','#9a7954',deck,'wood');
  }
  add(0,z(64),9,1.0,2.2,'wall','#837569',0,'brick');
  add(0,z(63),6,1.3,4.85,'crate','#9a7954',deck,'wood');
  // Staggered courtyard barricades, low crates and jumpable concrete plinths.
  for(const [x,zz,w,d,h] of [[0,26,4,3,1.1],[-6,33,3,3,1.6],[7,6,3,2,1.2],[-27,11,5,1,2.2],[27,18,1,6,2.45],[-25,35,3,2,1.2],[32,34,3,3,1.4]]){
   // Keep the original stair approaches open on both sides.
   if(Math.abs(x)===25&&zz===35)continue;
   add(x*side,z(zz),w,d,h,h>2?'wall':'crate',h>2?'#84796b':'#987a53',0,h>2?'brick':'wood');
  }
  // Open-sided loading shelters, complete with solid canopy and corner supports.
  const sx=-side*54,sz=z(12);
  add(sx,sz,9,9,3.85,'deck','#6c6760',3.47,{side:'metal',top:'roof'});
  for(const dx of [-4,4])for(const dz of [-4,4])add(sx+dx,sz+dz,.55,.55,3.47,'beam','#62594a',0,'wood');
  add(sx,sz+side*3.7,4.4,1.1,1.3,'crate','#9a7d58',0,'wood');
  // Railway freight wagon and underframe: body is solid and can be jumped onto.
  const cx=side*49,cz=z(1);
  add(cx,cz,4.1,8.4,2.45,'container',tc,.55,team);
  add(cx,cz,4.3,8.8,.55,'base','#555b58',.16,'metal');
  for(const dz of [-2.8,2.8])for(const dx of [-1.55,1.55])add(cx+dx,cz+dz,.9,.9,.45,'wheel','#43494a',.02,'metal',true).shape='cylinder';
  // Additional exterior storage and climbable stacks behind the depots.
  for(const x of [-19,19]){
   add(x,z(78),5,4,1.15,'crate','#947854',0,'wood');
   add(x,z(78),2.6,2.7,2.3,'crate','#a18258',1.15,'wood');
   add(x+6,z(83),3,2.5,1.1,'utility','#777b72',0,'metal');
  }
  // Upper bridge cover at alternating sides, leaving a continuous walking lane.
  add(side*15+side*2.25,z(17),1.4,3.0,4.8,'crate','#9a7c58',deck,'wood');
  // Standalone concrete barriers in the side lanes (not invisible blockers).
  for(const zz of [4,30])add(side*59,z(zz),1.1,4.0,1.25,'wall','#8b8070',0,'concrete');
 }
 return b;
}
