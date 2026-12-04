window.Game = window.Game || {};

Game.VillagerPics = (() => {
  // ── Frame-Definition pro Berufsgruppe ─────────────────────
  // frames: Array von Bildpfaden
  // msPerFrame: Zeit pro Frame in Millisekunden (200 = 5 fps)
  // loop: true/false
  //
  // Aktuell überall nur das statische Bild. Du erweiterst einfach
  // die frames-Arrays, sobald du die Animationsbilder hast.
  // Solange nur ein Frame drin ist, wird das statische Bild
  // angezeigt – kein Fehler, kein Flackern.

  const MS_PER_FRAME_DEFAULT = 140;

  const GROUPS = {
    idle: {
      frames: [
      'images/test1.png',
      'images/test5.png',
      'images/test7.png',

      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
   
    angler: {
      frames: [
          'images/fischer2.png',
      'images/fischer1.png',
      'images/fischer3.png', 
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    krieger: {
      frames: [
           'images/lvl3-1.png',
      'images/lvl3-2.png',
      'images/lvl3-3.png',
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    krieger_lvl5: {
      frames: [
           'images/lvl5-1.png',
      'images/lvl5-2.png',
      'images/lvl5-3.png',
      

      ],
      msPerFrame: 150,
      loop: true
    },
    krieger_lvl2: {
      frames: [
          'images/lvl2-1.png',
      'images/lvl2-2.png',
      'images/lvl2-3.png',
      'images/lvl2-2.png',
      ],
      msPerFrame: 180,
      loop: true
    },
    krieger_elite: {
      frames: [
             'images/lvl4-1.png',
      'images/lvl4-3.png',
      'images/lvl4-2.png',
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    krieger_lvl1: {
      frames: [
          'images/lvl1-1.png',
      'images/lvl1-2.png',
      'images/lvl1-3.png',
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    holzfaeller: {
  frames: [
    'images/holzfaeller4.png',
    'images/holzfaeller7.png',
    'images/holzfaeller8.png'
  ],
  msPerFrame: MS_PER_FRAME_DEFAULT,
  loop: true,
  workFrames: [
    'images/holzfaeller_work1.png',
    'images/holzfaeller_work2.png',
    'images/holzfaeller_work3.png'
  ],
  workMsPerFrame: 200
},
steinmetz: {
  frames: [
    'images/stein3.png',
    'images/stein2.png',
    'images/stein1.png'
  ],
  msPerFrame: MS_PER_FRAME_DEFAULT,
  loop: true,
  workFrames: [
    'images/stein_work1.png',
    'images/stein_work2.png',
    'images/stein_work3.png'
  ],
  workMsPerFrame: 200
},
bauer: {
  frames: [
    'images/bauer1.png',
    'images/bauer2.png',
    'images/bauer3.png'
  ],
  msPerFrame: MS_PER_FRAME_DEFAULT,
  loop: true,
  workFrames: [
    'images/bauer_work1.png',
    'images/bauer_work2.png'
  ],
  workMsPerFrame: 400
},
baumeister: {
  frames: [
    'images/bau2.png',
    'images/bau1.png',
    'images/bau3.png'
  ],
  msPerFrame: MS_PER_FRAME_DEFAULT,
  loop: true,
  workFrames: [
    'images/bau_work1.png',
    'images/bau_work2.png',
    'images/bau_work3.png'
  ],
  workMsPerFrame: 200
},
    feuerwehrmann: {
      frames: [
           'images/feuerm1.png',
      'images/feuerm2.png',
      'images/feuerm3.png', 
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    arzt: {
      frames: [
          'images/arzt1.png',
      'images/arzt2.png',
      'images/arzt3.png', 
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    apotheker: {
      frames: [
           'images/apo1.png',
      'images/apo2.png',
      'images/apo3.png', 
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    baecker: {
      frames: [
      'images/baecker1.png',
      'images/baecker3.png',
      'images/baecker2.png',
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    saeger: {
      frames: [
           'images/saege1.png',
      'images/saege2.png',
      'images/saege3.png',
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    mueller: {
      frames: [
      'images/mueller1.png',
      'images/mueller2.png',
      'images/mueller3.png', 
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    brauer: {
      frames: [
          'images/brauer1.png',
      'images/brauer2.png',
      'images/brauer3.png',
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    pfeilbauer: {
      frames: [
         'images/pfeili1.png',
      'images/pfeili2.png',
      'images/pfeili3.png',  
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    bogenschuetze: {
      frames: [
      'images/bogen1.png',
      'images/bogen2.png',
      'images/bogen3.png', 
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    foerster: {
      frames: [
      'images/foerster1.png',
      'images/foerster5.png',
      'images/foerster7.png',
          
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    schweinebauer: {
      frames: [
      'images/hirt1.png',
      'images/hirt2.png',
      'images/hirt3.png', 
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    schlachter: {
      frames: [
      'images/metzger1.png',
      'images/metzger2.png',
      'images/metzger3.png', 
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    fuetterer: {
      frames: [
      'images/food1.png',
      'images/food2.png',
      'images/food3.png', 
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    magier: {
      frames: [
      'images/magier1.png',
      'images/magier2.png',
      'images/magier3.png', 
      ],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    krank: {
      frames: ['images/krank.webp'],
      msPerFrame: MS_PER_FRAME_DEFAULT,
      loop: true
    },
    zombie: {
  frames: [
    'images/zombie1.png',
    'images/zombie2.png',
    'images/zombie3.png'
  ],
  msPerFrame: MS_PER_FRAME_DEFAULT,
  loop: true
},

raider: {
  frames: [
    'images/raider1.png',
    'images/raider2.png',
    'images/raider3.png'
  ],
  msPerFrame: MS_PER_FRAME_DEFAULT,
  loop: true
},
    
  };

  // ── Mapping: Asset-Pfad (aus villager.js) → Gruppe ──────
  const ASSET_TO_GROUP = {
    'images/villager-idle-rot.webp':        'idle',
    'images/villager-holzfaeller-rot.webp': 'holzfaeller',
    'images/villager-steinmetz-rot.webp':   'steinmetz',
    'images/villager-bauer-rot.webp':       'bauer',
    'images/villager-angler-rot.webp':      'angler',
    'images/villager-krieger-rot.webp':     'krieger',
    'images/lvl1.webp':                     'krieger_lvl1',
    'images/lvl2.webp':                     'krieger_lvl2',
    'images/elite.webp':                    'krieger_elite',
    'images/lvl5.webp':                     'krieger_lvl5',
    'images/villager-baumeister-rot.webp':  'baumeister',
    'images/feuerwehrmann.webp':            'feuerwehrmann',
    'images/arzt.webp':                     'arzt',
    'images/apotheker.webp':                'apotheker',
    'images/baecker.webp':                  'baecker',
    'images/saeger.webp':                   'saeger',
    'images/mueller.webp':                  'mueller',
    'images/brauer.webp':                   'brauer',
    'images/pfeilbauer.webp':               'pfeilbauer',
    'images/bogenschuetze.webp':            'bogenschuetze',
    'images/foerster.webp':                 'foerster',
    'images/schweinebauer.webp':            'schweinebauer',
    'images/schlachter.webp':               'schlachter',
    'images/fuetterer.webp':                'fuetterer',
    'images/magier.webp':                   'magier',
    'images/krank.webp':                    'krank',
    'images/zombie.webp': 'zombie',
    'images/villager-krieger-blau.webp': 'raider',
  };

  // ── Frame-Logik ──────────────────────────────────────────
  const _cache = new Map();

  function _resolveGroup(assetPath) {
    return ASSET_TO_GROUP[assetPath] || null;
  }

  function _getGroupData(assetPath) {
    if (_cache.has(assetPath)) return _cache.get(assetPath);
    const groupName = _resolveGroup(assetPath);
    const group = groupName ? GROUPS[groupName] : null;
    if (!group) {
      const staticData = {
        frames: [assetPath],
        msPerFrame: MS_PER_FRAME_DEFAULT,
        loop: true
      };
      _cache.set(assetPath, staticData);
      return staticData;
    }
    _cache.set(assetPath, group);
    return group;
  }

  // Startphase pro Villager-ID, damit nicht alle synchron laufen
  function _phaseFor(villagerId) {
    return (villagerId * 0.37) % 1;
  }

  /**
   * Liefert das aktuelle Frame-Bild für einen Villager.
   * @param {object} v   – Villager-Objekt (braucht v.asset, v.id)
   * @param {number} now – performance.now()
   * @param {boolean} moving – true = bewegt sich, false = steht
   *
   * WICHTIG: Steht der Villager, wird IMMER Frame 0 zurückgegeben.
   * Nur während der Bewegung wechseln die Frames.
   */
/**
 * Liefert das aktuelle Frame-Bild für eine Entität.
 * @param {object} entity – Objekt mit id; _lastFrameIndex wird hier gespeichert
 * @param {number} now – performance.now()
 * @param {boolean} moving – true = bewegt sich, false = steht
 * @param {boolean} freeze – true = letzten Frame einfrieren statt auf 0 zurück
 * @param {string} assetOverride – optional: Asset-Pfad statt entity.asset
 *
 * WICHTIG: Steht die Entität und freeze ist false, wird IMMER Frame 0
 * zurückgegeben. Bei freeze=true bleibt der zuletzt aktive Frame stehen.
 */
function getFrame(v, now, moving, working = false) {
  const data = _getGroupData(v.asset);

  if (!data.frames || data.frames.length <= 1) {
    return data.frames[0];
  }

  // Arbeits-Animation hat Vorrang, wenn gearbeitet wird
  if (working && data.workFrames && data.workFrames.length > 0) {
    const wf = data.workFrames;
    const ms = data.workMsPerFrame || data.msPerFrame || MS_PER_FRAME_DEFAULT;
    const total = wf.length;
    const phase = _phaseFor(v.id || 0);
    const t = (now / ms) + phase * total;
    let idx = Math.floor(t) % total;
    if (idx < 0) idx += total;
    return wf[idx];
  }

  // Steht UND arbeitet nicht → Frame 0
  if (!moving && !working) {
    return data.frames[0];
  }

  const msPerFrame = data.msPerFrame || MS_PER_FRAME_DEFAULT;
  const total = data.frames.length;
  const phase = _phaseFor(v.id || 0);
  const t = (now / msPerFrame) + phase * total;

  let idx;
  if (data.loop) {
    idx = Math.floor(t) % total;
    if (idx < 0) idx += total;
  } else {
    idx = Math.min(total - 1, Math.floor(t));
  }
  return data.frames[idx];
}

  function setGroup(name, data) {
    GROUPS[name] = data;
    _cache.clear();
  }

  return { getFrame, setGroup, GROUPS, ASSET_TO_GROUP };
})();