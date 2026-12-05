window.Game = window.Game || {};

// ==========================================================
// Popup-HTML-Strings in den DOM injizieren
// Muss VOR allen anderen DOMContentLoaded-Handlern laufen,
// damit document.getElementById('pigPlaguePopup') etc. ab
// dem ersten Zugriff funktionieren.
// ==========================================================
(function initPopups() {
  function inject() {
    const container = document.getElementById('popup-container');
    if (!container) {
      console.warn('[initPopups] #popup-container nicht gefunden!');
      return;
    }

const parts = [
  Game.Popups && Game.Popups.plagueHtml,
  Game.Popups && Game.Popups.combatHtml,
  Game.Popups && Game.Popups.warningHtml,
  Game.Popups && Game.Popups.miscHtml,
  Game.Popups && Game.Popups.buildHtml,
  Game.Tutorial && Game.Tutorial.html,   // ← NEU
  Game.Windows && Game.Windows.buildHtml,
  Game.Windows && Game.Windows.statsHtml,
  Game.Windows && Game.Windows.villagersHtml,
  Game.Windows && Game.Windows.economyHtml,
  Game.Windows && Game.Windows.debugHtml,
  Game.Windows && Game.Windows.inventoryHtml,
  Game.Hud && Game.Hud.html
].filter(Boolean);

    container.innerHTML = parts.join('\n');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject, { once: true });
  } else {
    inject();
  }
})();

// AudioManager global bereitstellen
window.audioManager = new Game.AudioManager();

// ==========================================================
// preloadAssets global bereitstellen
// ==========================================================
window.preloadAssets = function preloadAssets() {
  const imagesToLoad = [
    'images/gras.webp', 'images/wasser.webp',
    'images/haus-rot.webp', 'images/holzfaeller-rot.webp', 'images/steinmetz-rot.webp',
    'images/bauer-rot.webp', 'images/fischerhuette-rot.webp', 'images/lager-rot.webp',
    'images/wachturm-rot.webp', 'images/schloss.webp',
    'images/brunnen-rot.webp', 'images/bierbrauerei-rot.webp', 'images/saegewerk-rot.webp',
    'images/muehle-rot1.webp', 'images/muehle-rot2.webp', 'images/muehle-rot3.webp',
    'images/baecker-rot.webp',
    'images/baecker1-rot.webp', 'images/baecker2-rot.webp', 'images/baecker3-rot.webp',
    'images/forsthaus.webp',
    'images/villager-idle-rot.webp', 'images/villager-baumeister-rot.webp',
    'images/villager-holzfaeller-rot.webp', 'images/villager-steinmetz-rot.webp',
    'images/villager-bauer-rot.webp', 'images/villager-angler-rot.webp',
    'images/villager-krieger-rot.webp',
    'images/foerster.webp',
    'images/icon_baum.webp', 'images/icon_stein.webp', 'images/icon_getreide.webp', 'images/icon_fisch.webp',
    'images/icon_wasser.webp', 'images/icon_bier.webp', 'images/icon_bretter.webp', 'images/icon_mehl.webp',
    'images/icon_brot.webp', 'images/icon_pfeil.webp', 'images/icon_futter.webp', 'images/icon_schwein.webp',
    'images/icon_fleisch.webp',
    'images/drachenknochen.webp',
    'images/grenze-rot.webp',
    'images/zombie.webp',
    'images/ghost.webp',
    'images/baecker.webp', 'images/saeger.webp', 'images/mueller.webp', 'images/brauer.webp',
    'images/wachstube.webp', 'images/wachposten.webp',
    'images/schloss2.webp', 'images/wachturm-blau.webp',
    'images/villager-krieger-blau.webp',
    'images/grenze-blau.webp',
    'images/flamme.webp',
    'images/explosion.webp',
    'images/pfeilschmiede.webp',
    'images/bogenschussanlage.webp',
    'images/pfeilbauer.webp',
    'images/bogenschuetze.webp',
    'images/futterhersteller.webp',
    'images/schweinehof.webp',
    'images/schweinehof1.webp',
    'images/schweinehof2.webp',
    'images/schweinehof3.webp',
    'images/schweinehof4.webp',
    'images/schlachthof.webp',
    'images/fuetterer.webp',
    'images/schweinebauer.webp',
    'images/schlachter.webp',
    'images/drache.webp',
    'images/drache2.webp',
    'images/dracheko.webp',
    'images/drache-tot.webp',
    'images/schwein-krank.webp',
    'images/ratte.webp',
    'images/sonne.webp',
    'images/feuerwehr.webp',
    'images/feuerwehrmann.webp',
    'images/ruine-quadrat.webp',
    'images/ruine-quer.webp',
    'images/ruine-hoch.webp',
    'images/ruine-schwein.webp',
    'images/schlossk1.webp',
    'images/schlossk2.webp',
    'images/schlossk3.webp',
    'images/lanze-drache.webp',
    'images/wachturm-drache.webp',
    'images/festung-drache.webp',
    'images/apotheke.webp',
    'images/apotheker.webp',
    'images/arztpraxis.webp',
    'images/arzt.webp',
    'images/krank.webp',
    'images/icon_raeuberkraut.webp',
    'images/icon_antibiotika.webp',
    'images/magierturm.webp',
    'images/magier.webp',
    'images/lvl1.webp',
    'images/lvl2.webp',
    'images/lvl3.webp',
    'images/lvl5.webp',
    'images/elite.webp',
    'images/festung-ruine.webp',
     'images/ruine-holzfaeller.webp',
     'images/ruine-haus.webp',
     'images/ruine-windrad.webp',
     'images/ruine-futterhersteller.webp',
     'images/ruine-feuerwehr.webp',
     'images/ruine-foerster.webp',
     'images/ruine-fischer.webp',
     'images/ruine-bogen.webp',
     'images/ruine-bauer.webp',
     'images/ruine-apotheke.webp',
     'images/ruine-baeckerei.webp',  
     'images/holzfaellerhaus-leer.png',
     'images/holzfaellerhaus1.png',
     'images/holzfaellerhaus2.png',
     'images/holzfaellerhaus3.png',
     'images/foerster-leer.png',
     'images/steinmetz-leer.png',
     'images/steinmetz1.png',
     'images/steinmetz2.png',
     'images/steinmetz3.png',
     'images/drachenfestung-leer.png',
     'images/drachenfestung1.png',
     'images/drachenfestung2.png',  
     'images/fischerhuette-leer.png',  
      'images/stein1.png',
      'images/stein2.png',
      'images/stein3.png',
      'images/holzfaeller4.png',
      'images/holzfaeller7.png',
      'images/holzfaeller8.png',
      'images/test1.png',   
      'images/test5.png',
      'images/test7.png',
      'images/foerster1.png',
      'images/foerster5.png',
      'images/foerster7.png',
      'images/lvl1-1.png',
      'images/lvl1-2.png',
      'images/lvl1-3.png',
      'images/lvl2-1.png',
      'images/lvl2-2.png',
      'images/lvl2-3.png',
      'images/bauer1.png',
'images/bauer2.png',
'images/bauer3.png',
'images/fischer1.png',
'images/fischer2.png',
'images/fischer3.png',
'images/lvl3-1.png',
'images/lvl3-2.png',
'images/lvl3-3.png',
'images/lvl5-1.png',
'images/lvl5-2.png',
'images/lvl5-3.png',
'images/lvl4-1.png',
'images/lvl4-2.png',
'images/lvl4-3.png',
'images/bau1.png',
'images/bau2.png',
'images/bau3.png',
'images/feuerm1.png',
'images/feuerm2.png',
'images/feuerm3.png',
'images/arzt1.png',
'images/arzt2.png',
'images/arzt3.png',
'images/apo1.png',
'images/apo2.png',
'images/apo3.png',
'images/baecker1.png',
'images/baecker2.png',
'images/baecker3.png',
'images/saege1.png',
'images/saege2.png',
'images/saege3.png',
'images/mueller1.png',
'images/mueller2.png',
'images/mueller3.png',
'images/brauer1.png',
'images/brauer2.png',
'images/brauer3.png',
'images/pfeili1.png',
'images/pfeili2.png',
'images/pfeili3.png',
'images/bogen1.png',
'images/bogen2.png',
'images/bogen3.png',
'images/hirt1.png',
'images/hirt2.png',
'images/hirt3.png',
'images/metzger1.png',
'images/metzger2.png',
'images/metzger3.png',
'images/food1.png',
'images/food2.png',
'images/food3.png',
'images/magier1.png',
'images/magier2.png',
'images/magier3.png',
'images/holzfaeller_work1.png',
'images/holzfaeller_work2.png',
'images/holzfaeller_work3.png',
'images/stein_work1.png',
'images/stein_work2.png',
'images/stein_work3.png',
'images/bauer_work1.png',
'images/bauer_work2.png',
'images/bauer_work3.png',
'images/bau_work1.png',
'images/bau_work2.png',
'images/bau_work3.png',
'images/baum_fall1.png',
'images/baum_fall2.png',
'images/baum_fall3.png',
       
     'images/wachstube-ruine.webp'
    
  ];
  imagesToLoad.forEach(path => Game.Assets.loadImage(path));

  if (Game.DECORATIONS) {
    for (const key in Game.DECORATIONS) {
      Game.Assets.loadImage(Game.DECORATIONS[key].asset);
    }
  }

  window.audioManager.preloadFromBuildingTypes();

  window.audioManager.preload('audio/axt.mp3');
  window.audioManager.preload('audio/steinmetz.mp3');
  window.audioManager.preload('audio/fischerhuette.mp3');
  window.audioManager.preload('audio/bauernhof.mp3');
  window.audioManager.preload('audio/saegen.mp3');
  window.audioManager.preload('audio/windrad.mp3');
  window.audioManager.preload('audio/bierbrauerei.mp3');
  window.audioManager.preload('audio/schwein.mp3');
  window.audioManager.preload('audio/zombie.mp3');
  window.audioManager.preload('audio/schrei.mp3');
  window.audioManager.preload('audio/drache.mp3');
  window.audioManager.preload('audio/explosion.mp3');
};
