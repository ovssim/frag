// Simplified TF2-inspired combat classes. Speed in Hammer units/sec, HP in target HP, range in world units.
const FRAG_ENEMIES = {
 scout:    {name:'Scout',hp:125,speed:400,range:9,attack:'shotgun',weapon:'Scattergun',clip:6,interval:.68,reload:1.8},
 soldier:  {name:'Soldier',hp:200,speed:240,range:18,attack:'rocket',weapon:'Rocket Launcher',clip:4,interval:.9,reload:2.1},
 pyro:     {name:'Pyro',hp:175,speed:300,range:4,attack:'flame',weapon:'Flamethrower',clip:20,interval:.24,reload:1.2},
 demoman:  {name:'Demoman',hp:175,speed:280,range:15,attack:'grenade',weapon:'Grenade Launcher',clip:4,interval:.95,reload:2},
 heavy:    {name:'Heavy',hp:300,speed:230,range:12,attack:'minigun',weapon:'Minigun',clip:35,interval:.20,reload:2.5},
 engineer: {name:'Engineer',hp:125,speed:300,range:8,attack:'shotgun',weapon:'Shotgun',clip:6,interval:.85,reload:1.9},
 medic:    {name:'Medic',hp:150,speed:320,range:11,attack:'syringe',weapon:'Syringe Gun',clip:12,interval:.34,reload:1.6},
 sniper:   {name:'Sniper',hp:125,speed:300,range:27,attack:'sniper',weapon:'Sniper Rifle',clip:5,interval:1.8,reload:2},
 spy:      {name:'Spy',hp:125,speed:320,range:1.4,attack:'melee',weapon:'Knife',clip:1,interval:.85,reload:0}
};
