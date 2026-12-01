window.Game = window.Game || {};

Object.assign(Game.Renderer.prototype, {

  _updateRaiderWaterDepth(w, dt) {
    const world = this.world, ts = this.tileSize;
    const vSize = ts * 0.9;
    const offset = (ts - vSize) / 2;
    const feetTopY = w.renderY * ts + offset + vSize * 0.75;
    const feetTopWorldY = feetTopY / ts;
    const feetTileY = Math.floor(feetTopWorldY);
    const feetTileX = Math.floor(w.renderX);
    const feetTerrain = world.getTerrainId(feetTileX, feetTileY);
    const isInWater = feetTerrain === 'water';

    const targetDepth = isInWater ? 1.0 : 0;

    const prevDepth = w.waterDepth || 0;
    let newDepth = prevDepth;

    if (isInWater) {
      const speed = 3.0 * (dt / 1000);
      if (prevDepth < targetDepth) newDepth = Math.min(targetDepth, prevDepth + speed);
      else if (prevDepth > targetDepth) newDepth = Math.max(targetDepth, prevDepth - speed);
    } else {
      const speed = 3.0 * (dt / 1000);
      newDepth = Math.max(0, prevDepth - speed);
    }

    w.waterDepth = newDepth;
    return newDepth;
  },

_renderRaiders(ctx, ts, dt, now, filter) {
  const rv = this.raiderVillage;
  if (!rv) return;

  // Gebäude (immer sichtbar, kein Filter)
  for (const b of rv.buildings) {
    if (!this._isVisible(b.x, b.y)) continue;

    const px = b.x * ts;
    const py = b.y * ts;
    const bww = (b.w || 1) * ts;
    const bhh = (b.h || 1) * ts;

    if (b.isDestroyed && b.explodingUntil > 0 && now < b.explodingUntil) {
      const explosionSize = Math.min(bww, bhh);
      const expX = px + (bww - explosionSize) / 2;
      const expY = py + (bhh - explosionSize) / 2;
      Game.Assets.drawTile(ctx, 'images/explosion.webp', '💥', expX, expY, explosionSize, explosionSize);
      continue;
    }

    if (b.isDestroyed && b.explodingUntil > 0 && now >= b.explodingUntil && now < b.ruinsUntil) {
      const ruinAsset = b.def.id === 'raiderCastle' 
        ? 'images/ruine-hoch.webp' 
        : 'images/ruine-quadrat.webp';
      Game.Assets.drawTile(ctx, ruinAsset, '🏚️', px, py, bww, bhh);
      continue;
    }

    if (b.isDestroyed && b.ruinsUntil > 0 && now >= b.ruinsUntil) {
      continue;
    }

    Game.Assets.drawTile(ctx, b.def.asset, b.def.emoji, px, py, bww, bhh);

    if (b.isBurning) {
      const flameFrames = ['images/flamme.webp', 'images/flamme1.webp', 'images/flamme2.webp', 'images/flamme3.webp'];
      const flameFrame = flameFrames[Math.floor(now / 200) % flameFrames.length];
      Game.Assets.drawTile(ctx, flameFrame, '🔥', px, py, bww, bhh);
    }
  }

  // Grenzsteine (blau)
  if (rv.boundaryTiles) {
    const iconSize = 8;
    for (const t of rv.boundaryTiles) {
      if (!this._isVisible(t.x, t.y)) continue;
      const px = t.x * ts;
      const py = t.y * ts;
      if (t.top) {
        const isCorner = t.left || t.right;
        if (isCorner || t.x % 3 === 0) {
          Game.Assets.drawTile(ctx, 'images/grenze-blau.webp', '', px + ts / 2 - iconSize / 2, py - iconSize / 2, iconSize, iconSize);
        }
      }
      if (t.bottom) {
        const isCorner = t.left || t.right;
        if (isCorner || t.x % 3 === 0) {
          Game.Assets.drawTile(ctx, 'images/grenze-blau.webp', '', px + ts / 2 - iconSize / 2, py + ts - iconSize / 2, iconSize, iconSize);
        }
      }
      if (t.left) {
        const isCorner = t.top || t.bottom;
        if (isCorner || t.y % 3 === 0) {
          Game.Assets.drawTile(ctx, 'images/grenze-blau.webp', '', px - iconSize / 2, py + ts / 2 - iconSize / 2, iconSize, iconSize);
        }
      }
      if (t.right) {
        const isCorner = t.top || t.bottom;
        if (isCorner || t.y % 3 === 0) {
          Game.Assets.drawTile(ctx, 'images/grenze-blau.webp', '', px + ts - iconSize / 2, py + ts / 2 - iconSize / 2, iconSize, iconSize);
        }
      }
    }
  }

  // Krieger (mit Filter, Wackeln, Blickrichtung + Animation)
  const vSize = ts * 0.9;
  const offset = (ts - vSize) / 2;

  const dustSheets = this._getDustSpriteSheets();
  const dustFrameCount = this._dustFrameCount;
  const dustFrameSize = this._dustFrameSize;
  const frameInterval = 50;

  for (const w of rv.warriors.values()) {
    if (w.dead) continue;
    if (w.hidden) continue;
    if (!this._isVisible(w.renderX, w.renderY)) continue;

    if (filter === 'behind' && !this._isBehindObject(w)) continue;
    if (filter === 'front' && this._isBehindObject(w)) continue;

    const px = w.renderX * ts;
    const py = w.renderY * ts;

    const waterDepth = this._updateRaiderWaterDepth(w, dt);

    // ── Bewegungs-Erkennung (vor Frame-Auswahl nötig) ──
    let isActuallyMoving = false;
    if (w.targetX !== undefined && w.targetY !== undefined) {
      const dx = w.renderX - w.targetX;
      const dy = w.renderY - w.targetY;
      if (Math.abs(dx) > 0.01 || Math.abs(dy) > 0.01) isActuallyMoving = true;
    }

    // ── Blickrichtung: Standard rechts, bei Lauf nach links spiegeln ──
    let facingLeft = false;
    if (isActuallyMoving && w.targetX !== undefined) {
      facingLeft = w.targetX < w.renderX;
    }

    // ── Frame-Auswahl aus villagerpics.js ──
    // freeze = Räuber lebt, steht aber gerade (z.B. im Kampf)
    let drawAsset = w.asset;
    if (window.Game && Game.VillagerPics) {
      const freeze = !isActuallyMoving;
      drawAsset = Game.VillagerPics.getFrame(w, now, isActuallyMoving, freeze, drawAsset);
    }

    ctx.save();

    if (isActuallyMoving) {
      const pivotX = px + ts / 2;
      const pivotY = py + ts;
      ctx.translate(pivotX, pivotY);
      const angle = Math.sin(now * 0.015) * 0.04;
      ctx.rotate(angle);
      ctx.translate(-pivotX, -pivotY);
    }

    if (facingLeft) {
      const pivotX = px + ts / 2;
      ctx.translate(pivotX, 0);
      ctx.scale(-1, 1);
      ctx.translate(-pivotX, 0);
    }

    if (waterDepth > 0) {
      const visibleFraction = Math.max(0, 1 - waterDepth * 0.5);

      if (visibleFraction > 0) {
        const drawH = vSize * visibleFraction;
        const drawY = py + offset;
        const extraOffset = waterDepth > 1.0
          ? vSize * (waterDepth - 1.0)
          : 0;
        const bodyOffsetY = extraOffset;

        ctx.beginPath();
        ctx.rect(px + offset, drawY, vSize, drawH);
        ctx.clip();
        Game.Assets.drawTile(
          ctx,
          drawAsset,
          '⚔️',
          px + offset,
          py + offset + bodyOffsetY,
          vSize,
          vSize
        );
      }
    } else {
      Game.Assets.drawTile(
        ctx,
        drawAsset,
        '⚔️',
        px + offset,
        py + offset,
        vSize,
        vSize
      );
    }

    ctx.restore();

    if (dustSheets.length > 0 && isActuallyMoving && waterDepth === 0) {
      if (w._dustStyle === undefined) {
        w._dustStyle = Math.floor(Math.random() * dustSheets.length);
        w._dustOffset = Math.floor(Math.random() * dustFrameCount);
      }

      const currentFrame = (Math.floor(now / frameInterval) + w._dustOffset) % dustFrameCount;
      const sheet = dustSheets[w._dustStyle];

      const dustSize = ts * 1.035;
      const dustX = px + (ts - dustSize) / 2;
      const dustY = py + ts - dustSize - 2;

      ctx.save();
      ctx.globalAlpha = 0.75;
      ctx.drawImage(
        sheet,
        currentFrame * dustFrameSize, 0, dustFrameSize, dustFrameSize,
        dustX, dustY, dustSize, dustSize
      );
      ctx.restore();
    }
  }
}

});
