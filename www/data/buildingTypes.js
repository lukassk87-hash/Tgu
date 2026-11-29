window.Game = window.Game || {};

Game.BUILDING_TYPES = {
  castle: {
    id: 'castle', name: 'Schloss', emoji: '🏰', asset: 'images/schloss.webp',
    width: 3, height: 6, isHouse: true, maxWarriors: 5, maxResidents: 8,
    beerSlots: 10,
    attackRadius: 10,
    expandsBorder: 10,
    dragonResistant: true,
    dragonHits: 3,
    immuneToSickness: true,
    repairCost: { woodPlank: 100, stone: 50 },
    damageAssets: [
      'images/schloss.webp',
      'images/schlossk1.webp',
      'images/schlossk2.webp'
    ],
    ruinAsset: 'images/schlossk3.webp'
  },
  house: {
    id: 'house', name: 'Haus', emoji: '🏠', asset: 'images/haus-rot.webp',
    cost: { woodPlank: 5, stone: 5 }, buildTime: 5, isHouse: true, width: 2, height: 2, maxResidents: 5,
    repairCost: { woodPlank: 3, stone: 3 },
    ruinAsset: 'images/ruine-haus.webp'
  },
  lumberjack: {
  id: 'lumberjack', name: 'Holzfäller', emoji: '🪓', asset: 'images/holzfaeller-rot.webp',
  cost: { wood: 5 }, buildTime: 4, width: 2, height: 2,
  globalResource: 'wood',
  consumesFish: true,
  sicknessPenalty: 'slow',
  sound: 'audio/axt.mp3',
  repairCost: { wood: 3 },
  ruinAsset: 'images/ruine-holzfaeller.webp',

  // NEU: bedingte Work-Animation
  workAnimation: {
    emptyAsset: 'images/holzfaellerhaus-leer.png',
    frames: [
      'images/holzfaellerhaus1.png',
      'images/holzfaellerhaus2.png',
      'images/holzfaellerhaus3.png'
    ],
    interval: 250
  }
},
  forsthaus: {
    id: 'forsthaus', name: 'Forsthaus', emoji: '🌱', asset: 'images/forsthaus.webp',
    cost: { stone: 5 }, buildTime: 4, width: 2, height: 2,
    globalResource: 'wood',
    consumesFish: true,
    sicknessPenalty: 'slow',
    repairCost: { stone: 3 },
    ruinAsset: 'images/ruine-foerster.webp',
       // NEU: bedingte Work-Animation
  workAnimation: {
    emptyAsset: 'images/foerster-leer.png',
        frames: [
      'images/forsthaus.webp'
    ],
    interval: 250
  }
  },
  quarry: {
    id: 'quarry', name: 'Steinmetz', emoji: '⛏️', asset: 'images/steinmetz-rot.webp',
    cost: { woodPlank: 5 }, buildTime: 4, width: 2, height: 2,
    globalResource: 'stone',
    consumesFish: true,
    sicknessPenalty: 'slow',
    sound: 'audio/steinmetz.mp3',
    repairCost: { woodPlank: 3 },
    ruinAsset: 'images/ruine-haus.webp',
     // NEU: bedingte Work-Animation
  workAnimation: {
    emptyAsset: 'images/steinmetz-leer.png',
        frames: [
      'images/steinmetz1.png',
      'images/steinmetz2.png',
      'images/steinmetz3.png'
    ],
    interval: 250
  }    
  },
  farm: {
    id: 'farm', name: 'Bauer', emoji: '🌾', asset: 'images/bauer-rot.webp',
    cost: { woodPlank: 5, stone: 3 }, buildTime: 4, produces: 'grain', width: 2, height: 2, consumesFish: true,
    immuneToSickness: true,
    sound: 'audio/bauernhof.mp3',
    repairCost: { woodPlank: 3, stone: 2 },
    ruinAsset: 'images/ruine-bauer.webp'
  },
  fisher: {
    id: 'fisher', name: 'Fischerhütte', emoji: '🎣', asset: 'images/fischerhuette-rot.webp',
    cost: { woodPlank: 3 }, buildTime: 4, produces: 'fish', width: 2, height: 2, consumesFish: false,
    sicknessPenalty: 'slow',
    sound: 'audio/fischerhuette.mp3',
    repairCost: { woodPlank: 2 },
    ruinAsset: 'images/ruine-fischer.webp',
     // NEU: bedingte Work-Animation
  workAnimation: {
    emptyAsset: 'images/fischerhuette-leer.png',
     frames: [
      'images/fischerhuette-rot.webp',
    ],
    interval: 250
  }    
  },
  storage: {
    id: 'storage', name: 'Lager', emoji: '📦', asset: 'images/lager-rot.webp',
    cost: { woodPlank: 15, stone: 5 }, buildTime: 6, isStorage: true, width: 3, height: 3,
    repairCost: { woodPlank: 8, stone: 3 },
    ruinAsset: 'images/ruine-quadrat.webp'
  },
  watchtower: {
    id: 'watchtower', name: 'Festung', emoji: '🏯', asset: 'images/wachturm-rot.webp',
    cost: { woodPlank: 30, stone: 60 }, buildTime: 10, expandsBorder: 15, width: 3, height: 3,
    maxWarriors: 5, beerSlots: 10,
    attackRadius: 20,
    hasArrowTower: true,
    hasArcher: true,
    arrowCapacity: 20,
    attackRange: 15,
    fireInterval: 1000,
    hitChanceBase: 1.00,
    hitChancePerTile: 0.08,
    hitChanceMin: 0.10,
    dragonResistant: true,
    immuneToSickness: true,
    repairCost: { woodPlank: 15, stone: 30 },
    ruinAsset: 'images/festung-ruine.webp'
  },
  wachstube: {
    id: 'wachstube', name: 'Wachstube', emoji: '🛡️', asset: 'images/wachstube.webp',
    cost: { woodPlank: 10, stone: 20 }, buildTime: 6, expandsBorder: 10, width: 2, height: 3,
    maxWarriors: 3, beerSlots: 6,
    attackRadius: 15,
    immuneToSickness: true,
    repairCost: { woodPlank: 5, stone: 10 },
    ruinAsset: 'images/wachstube-ruine.webp'
  },
  wachposten: {
    id: 'wachposten', name: 'Wachposten', emoji: '👁️', asset: 'images/wachposten.webp',
    cost: { woodPlank: 3 }, buildTime: 3, expandsBorder: 0, width: 2, height: 2,
    maxWarriors: 1, beerSlots: 1,
    attackRadius: 10,
    immuneToSickness: true,
    repairCost: { woodPlank: 2 },
    ruinAsset: 'images/ruine-quadrat.webp'
  },
  well: {
    id: 'well', name: 'Brunnen', emoji: '💧', asset: 'images/brunnen-rot.webp',
    cost: { stone: 3 }, buildTime: 4, width: 1, height: 1,
    requiresTerrain: 'grass',
    generatesResource: 'water',
    generatesAmount: 5,
    generatesInterval: 15,
    consumesFish: true,
    immuneToSickness: true,
    repairCost: { stone: 2 },
    ruinAsset: 'images/ruine-quadrat.webp'
  },
  brewery: {
    id: 'brewery', name: 'Bierbrauerei', emoji: '🍺', asset: 'images/bierbrauerei-rot.webp',
    cost: { woodPlank: 10, stone: 10 }, buildTime: 6, width: 3, height: 2,
    recipe: { inputs: { grain: 3, water: 5 }, output: 'beer', amount: 10 },
    recipeMaxStorage: { grain: 12, water: 20 },
    recipeInterval: 15,
    consumesFish: false,
    sicknessPenalty: 'slow',
    sound: 'audio/bierbrauerei.mp3',
    repairCost: { woodPlank: 5, stone: 5 },
    ruinAsset: 'images/ruine-quer.webp'
  },
  sawmill: {
    id: 'sawmill', name: 'Sägewerk', emoji: '🪚', asset: 'images/saegewerk-rot.webp',
    cost: { wood: 15, stone: 5 }, buildTime: 6, width: 3, height: 2,
    recipe: { inputs: { wood: 3 }, output: 'woodPlank', amount: 6 },
    recipeMaxStorage: { wood: 12 },
    recipeInterval: 15,
    consumesFish: false,
    sicknessPenalty: 'slow',
    sound: 'audio/saegen.mp3',
    repairCost: { wood: 8, stone: 3 },
    ruinAsset: 'images/ruine-quer.webp'
  },
  mill: {
    id: 'mill', name: 'Mühle', emoji: '🌬️',
    asset: 'images/muehle-rot1.webp',
    animationFrames: ['images/muehle-rot2.webp', 'images/muehle-rot3.webp'],
    animationInterval: 350,
    cost: { woodPlank: 5, stone: 15 }, buildTime: 8, width: 2.5, height: 3,
    recipe: { inputs: { grain: 5 }, output: 'flour', amount: 1 },
    recipeMaxStorage: { grain: 15 },
    recipeInterval: 15,
    consumesFish: false,
    sicknessPenalty: 'slow',
    sound: 'audio/windrad.mp3',
    repairCost: { woodPlank: 3, stone: 8 },
    ruinAsset: 'images/ruine-windrad.webp'
  },
  bakery: {
    id: 'bakery', name: 'Bäcker', emoji: '🥖', asset: 'images/baecker-rot.webp',
    animationFrames: ['images/baecker1-rot.webp', 'images/baecker2-rot.webp', 'images/baecker3-rot.webp'],
    animationInterval: 350,
    cost: { woodPlank: 8, stone: 8 }, buildTime: 8, width: 3, height: 2,
    recipe: { inputs: { flour: 1, wood: 3, water: 5 }, output: 'bread', amount: 10 },
    recipeMaxStorage: { flour: 3, wood: 9, water: 15 },
    recipeInterval: 12.5,
    consumesFish: false,
    sicknessPenalty: 'slow',
    repairCost: { woodPlank: 4, stone: 4 },
    ruinAsset: 'images/ruine-baeckerei.webp'
  },
  arrowSmith: {
    id: 'arrowSmith', name: 'Pfeilschmiede', emoji: '🏹', asset: 'images/pfeilschmiede.webp',
    cost: { woodPlank: 25, stone: 20 }, buildTime: 6, width: 3, height: 2,
    recipe: { inputs: { wood: 2, stone: 1 }, output: 'arrows', amount: 5 },
    recipeMaxStorage: { wood: 10, stone: 5 },
    recipeInterval: 15,
    consumesFish: false,
    hasArrowStop: true,
    sicknessPenalty: 'slow',
    repairCost: { woodPlank: 13, stone: 10 },
    ruinAsset: 'images/ruine-quer.webp'
  },
  arrowTower: {
    id: 'arrowTower', name: 'Bogenschussanlage', emoji: '🎯', asset: 'images/bogenschussanlage.webp',
    cost: { woodPlank: 30, wood: 10 }, buildTime: 6, width: 2, height: 3,
    hasArrowTower: true,
    hasArcher: true,
    arrowCapacity: 20,
    attackRange: 10,
    fireInterval: 1000,
    hitChanceBase: 1.00,
    hitChancePerTile: 0.10,
    hitChanceMin: 0.10,
    consumesFish: false,
    immuneToSickness: true,
    repairCost: { woodPlank: 15, wood: 5 },
    ruinAsset: 'images/ruine-bogen.webp'
  },

  // ==========================================================
  // FEUERWEHR
  //
  // 2 feste Slots:
  //   Slot 0 = firefighter (löscht)
  //   Slot 1 = refill (holt Wasser)
  //
  // workerIds = [null | villagerId, null | villagerId]
  // Die Slots sind fest — der Löscher kann nie den Nachfüller-Slot
  // belegen und umgekehrt.
  // ==========================================================
  fireStation: {
    id: 'fireStation', name: 'Feuerwehr', emoji: '🚒', asset: 'images/feuerwehr.webp',
    cost: { woodPlank: 20, stone: 20 }, buildTime: 8, width: 3, height: 2,
    maxWorkers: 2,
    fireStationSlots: ['firefighter', 'refill'],
    maxWaterStorage: 250,
    waterCarryAmount: 5,
    extinguishRadius: 15,
    consumesFish: false,
    immuneToSickness: true,
    repairCost: { woodPlank: 5},
    ruinAsset: 'images/ruine-feuerwehr.webp'
  },

  // ==========================================================
  // GESUNDHEIT
  // ==========================================================
  apotheke: {
    id: 'apotheke', name: 'Apotheke', emoji: '🌿', asset: 'images/apotheke.webp',
    cost: { woodPlank: 25, stone: 15 }, buildTime: 8, width: 3, height: 2,
    recipe: { inputs: { raiderHerb: 1, feed: 3 }, output: 'antibiotics', amount: 1 },
    recipeMaxStorage: { raiderHerb: 5, feed: 15 },
    recipeInterval: 45,
    consumesFish: false,
    sicknessPenalty: 'slow',
    immuneToSickness: true,
    repairCost: { woodPlank: 12, stone: 8 },
    ruinAsset: 'images/ruine-apotheke.webp'
  },
  arztpraxis: {
    id: 'arztpraxis', name: 'Arztpraxis', emoji: '🏥', asset: 'images/arztpraxis.webp',
    cost: { woodPlank: 20, stone: 20 }, buildTime: 6, width: 2, height: 2,
    maxWorkers: 1,
    maxAntibioticStorage: 3,
    treatmentTimeMs: 5000,
    consumesFish: false,
    immuneToSickness: true,
    repairCost: { woodPlank: 10, stone: 10 },
    ruinAsset: 'images/ruine-quadrat.webp'
  },

  // ==========================================================
  // Drachen-Gebäude (Spezial)
  // ==========================================================
  dragonLance: {
    id: 'dragonLance', name: 'Drachenlanze', emoji: '🗡️', asset: 'images/lanze-drache.webp',
    cost: { wood: 1, dragonBone: 1 },
    buildTime: 2,
    width: 1.3, height: 2,
    isDragonSpecial: true,
    immuneToSickness: true,
    repairCost: { wood: 1 },
    ruinAsset: 'images/ruine-hoch.webp'
  },
  dragonWatchtower: {
    id: 'dragonWatchtower', name: 'Drachenwachturm', emoji: '🏯', asset: 'images/wachturm-drache.webp',
    cost: { dragonBone: 3, woodPlank: 30, stone: 20 },
    buildTime: 10,
    width: 3, height: 5,
    expandsBorder: 15,
    maxWarriors: 5,
    beerSlots: 6,
    attackRadius: 20,
    hasArrowTower: true,
    hasArcher: true,
    arrowCapacity: 20,
    attackRange: 15,
    fireInterval: 1000,
    hitChanceBase: 1.00,
    hitChancePerTile: 0.08,
    hitChanceMin: 0.10,
    dragonResistant: true,
    dragonHits: 2,
    isDragonSpecial: true,
    immuneToSickness: true,
    repairCost: { woodPlank: 15, stone: 10 },
    ruinAsset: 'images/ruine-hoch.webp',
      // NEU: bedingte Work-Animation
  workAnimation: {
    emptyAsset: 'images/wachturm-drache.webp',
        frames: [
      'images/wachturm-drache.webp',
      'images/wachturm-drache.webp',
      'images/wachturm-drache.webp',
      'images/drachenturm1.png',
      'images/drachenturm1.png',
      'images/drachenturm1.png',
      'images/drachenturm1.png',
      'images/drachenturm1.png',
      'images/drachenturm2.png',
      'images/drachenturm2.png',
      'images/drachenturm2.png',
    ],
    interval: 1000
  }    
  },
  dragonFortress: {
    id: 'dragonFortress', name: 'Drachenfestung', emoji: '🏰', asset: 'images/festung-drache.webp',
    cost: { dragonBone: 10, woodPlank: 30, stone: 60 },
    buildTime: 15,
    width: 4, height: 4,
    expandsBorder: 20,
    maxWarriors: 10,
    beerSlots: 10,
    attackRadius: 20,
    hasArrowTower: true,
    hasArcher: true,
    arrowCapacity: 50,
    attackRange: 20,
    fireInterval: 1000,
    hitChanceBase: 1.00,
    hitChancePerTile: 0.08,
    hitChanceMin: 0.10,
    dragonResistant: true,
    dragonHits: 5,
    isDragonSpecial: true,
    immuneToSickness: true,
    repairCost: { woodPlank: 15, stone: 30 },
    ruinAsset: 'images/ruine-quadrat.webp',
      // NEU: bedingte Work-Animation
  workAnimation: {
    emptyAsset: 'images/drachenfestung-leer.png',
        frames: [
      'images/festung-drache.webp',
      'images/festung-drache.webp',
      'images/festung-drache.webp',
      'images/drachenfestung1.png',
      'images/drachenfestung1.png',
      'images/drachenfestung2.png',
      'images/drachenfestung2.png',
      'images/drachenfestung2.png',
      'images/drachenfestung2.png',
      'images/drachenfestung2.png',
      'images/drachenfestung2.png',
    ],
    interval: 1000
  }    
  },
  magierturm: {
    id: 'magierturm', name: 'Magierturm', emoji: '🧙', asset: 'images/magierturm.webp',
    cost: { dragonBone: 10, woodPlank: 100, stone: 50 },
    buildTime: 8, width: 3, height: 5,
    maxWorkers: 1,
    maxCount: 1,
    attackRange: 5,
    fireInterval: 5000,
    damage: 25,
    isDragonSpecial: true,
    immuneToSickness: true,
    repairCost: { woodPlank: 50, stone: 25 },
    ruinAsset: 'images/ruine-quer.webp'
  },

  // === Futterkette ===
  feedMaker: {
    id: 'feedMaker', name: 'Futterhersteller', emoji: '🥣', asset: 'images/futterhersteller.webp',
    cost: { woodPlank: 30, stone: 10 }, buildTime: 6, width: 3, height: 2,
    recipe: { inputs: { fish: 5, grain: 5 }, output: 'feed', amount: 5 },
    recipeMaxStorage: { fish: 15, grain: 15 },
    recipeInterval: 30,
    consumesFish: false,
    sicknessPenalty: 'slow',
    repairCost: { woodPlank: 15, stone: 5 },
    ruinAsset: 'images/ruine-futterhersteller.webp'
  },
  pigFarm: {
    id: 'pigFarm', name: 'Schweinewirt', emoji: '🐷', asset: 'images/schweinehof.webp',
    animationFrames: [
      'images/schweinehof1.webp',
      'images/schweinehof2.webp',
      'images/schweinehof3.webp',
      'images/schweinehof4.webp'
    ],
    animationInterval: 800,
    cost: { woodPlank: 30, stone: 15 }, buildTime: 8, width: 3, height: 4,
    recipe: { inputs: { feed: 5, water: 5 }, output: 'pig', amount: 1 },
    recipeMaxStorage: { feed: 15, water: 15 },
    recipeInterval: 90,
    consumesFish: false,
    sicknessPenalty: 'slow',
    sound: 'audio/schwein.mp3',
    repairCost: { woodPlank: 15, stone: 8 },
    ruinAsset: 'images/ruine-schwein.webp'
  },
  butcher: {
    id: 'butcher', name: 'Schlachter', emoji: '🔪', asset: 'images/schlachthof.webp',
    cost: { woodPlank: 20, stone: 10 }, buildTime: 5, width: 2, height: 2,
    recipe: { inputs: { pig: 1 }, output: 'meat', amount: 25 },
    recipeMaxStorage: { pig: 5 },
    recipeInterval: 20,
    consumesFish: false,
    sicknessPenalty: 'slow',
    repairCost: { woodPlank: 10, stone: 5 },
    ruinAsset: 'images/ruine-quadrat.webp'
  },

  // ==========================================================
  // Räuberlager-Gebäude (nicht vom Spieler baubar)
  // ==========================================================
  raiderCastle: {
    id: 'raiderCastle', name: 'Räuberschloss', emoji: '🏴', asset: 'images/schloss2.webp',
    width: 3, height: 6,
    maxWarriors: 15,
    isRaiderBuilding: true,
    isRaiderCastle: true,
    ruinAsset: 'images/ruine-hoch.webp'
  },
  raiderWatchtower: {
    id: 'raiderWatchtower', name: 'Räuberturm', emoji: '🏯', asset: 'images/wachturm-blau.webp',
    width: 2, height: 2,
    maxWarriors: 5,
    isRaiderBuilding: true,
    hasArrowTower: true,
    attackRange: 10,
    fireInterval: 1000,
    hitChanceBase: 1.00,
    hitChancePerTile: 0.10,
    hitChanceMin: 0.10,
    ruinAsset: 'images/ruine-quadrat.webp'
  }
};
