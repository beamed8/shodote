const switchyardArt = new URL('turbine-hall.png', document.currentScript.src).href;

function createSwitchyardView(canvas) {
  const ctx = canvas.getContext('2d');
  const hall = new Image();
  hall.src = switchyardArt;

  const box = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };

  function platform({ x, y, w, h }) {
    box(x + 1, y + 3, w + 5, h, '#0a141ac0');
    const steel = ctx.createLinearGradient(0, y, 0, y + Math.max(h, 15));
    steel.addColorStop(0, '#45555e');
    steel.addColorStop(.22, '#263943');
    steel.addColorStop(1, '#101d26');
    box(x, y, w, h, steel);
    box(x, y, w, Math.min(h, 7), '#303b40');
    box(x, y, w, 2, '#d4ad6b');
    box(x, y + 4, w, 1, '#5e645a');
    box(x, y + 8, 2, h - 8, '#66747a');
    box(x + w - 3, y + 7, 3, h - 7, '#121c24');

    for (let panel = x + 10; panel < x + w - 12; panel += 34) {
      box(panel, y + 10, 26, h - 15, '#142530');
      box(panel + 2, y + 11, 22, Math.min(5, h - 14), '#3f5159');
      box(panel + 2, y + 19, 22, h - 24, '#263841');
      ctx.save();
      ctx.beginPath();
      ctx.rect(panel + 2, y + 16, 22, h - 21);
      ctx.clip();
      ctx.strokeStyle = '#62703969';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(panel + 3, y + 18);
      ctx.lineTo(panel + 22, y + 52);
      ctx.stroke();
      ctx.restore();
      box(panel + 3, y + 12, 2, 2, '#a9a486');
      box(panel + 21, y + h - 9, 2, 2, '#4f646b');
      box(panel + 6, y + 22 + panel % 9, 2, 7, '#7e695b66');
      box(panel + 18, y + h - 16, 2, 4, '#81919754');
    }
  }

  function brace({ x, y, h }) {
    box(x + 2, y + 6, 6, h - 8, '#776446');
    box(x + 2, y + 6, 2, h - 8, '#ecd096');
    for (let bolt = y + 14; bolt < y + h - 3; bolt += 13) {
      box(x + 4, bolt, 3, 3, '#292820');
      box(x + 4, bolt, 2, 1, '#adab7e');
    }
  }

  function doorway({ x, y, w, h }, complete) {
    const color = complete ? '#aaf6ac' : '#87ebdd';
    const glow = ctx.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, 40);
    glow.addColorStop(0, complete ? '#aaffaa5e' : '#74dfdb6b');
    glow.addColorStop(1, '#74dfdb00');
    box(x - 29, y - 20, w + 58, h + 30, glow);
    box(x - 3, y - 2, w + 6, h + 2, '#122630');
    box(x, y, w, h, '#64828a');
    box(x + 3, y + 3, w - 6, h - 3, '#172d36');
    box(x + 5, y + 9, w - 10, h - 9, '#264952');
    box(x + 3, y + 3, w - 6, 2, color);
    box(x + w / 2, y + 9, 1, h - 9, '#16282c');
    box(x + w - 6, y + 13, 3, 5, color);
  }

  function courier(player, time, contact) {
    const { x, y, vx, grounded } = player;
    const face = contact || player.facing || (vx < 0 ? -1 : 1);
    const stride = grounded && Math.abs(vx) > .1 ? Math.round(Math.sin(time / 51) * 2) : 0;
    ctx.save();
    ctx.translate(Math.round(x + 11), Math.round(y));
    ctx.scale(face, 1);
    box(-9, 6, 16, 20, '#111b23');
    box(-8, 6, 4, 14, '#34494c');
    box(-6, 12, 13, 11, '#ad6636');
    box(-5, 12, 10, 4, '#e4a357');
    box(-6, 4, 12, 9, '#869da0');
    box(-4, 2, 10, 4, '#dfb371');
    box(1, 6, 7, 4, '#a0f5e8');
    box(-6, 23, 6, 5 + stride, '#465968');
    box(2, 22, 5, 6 - stride, '#243845');
    box(-7, 27 + stride, 7, 2, '#bd9d70');
    box(2, 27 - stride, 7, 2, '#716b5b');
    if (contact) {
      box(6, 12, 3, 8, '#d59858');
      box(9, 13, 2, 4, '#fff1bd');
    } else {
      box(5, 14, 4, 7, '#ce8d52');
    }
    ctx.restore();
  }

  return function render({ room, exit, player, complete, wall, burst, time }) {
    box(0, 0, 768, 384, '#162d39');
    if (hall.complete && hall.naturalWidth) ctx.drawImage(hall, 0, 0, 768, 384);
    const haze = ctx.createLinearGradient(0, 25, 0, 374);
    haze.addColorStop(0, '#0d182316');
    haze.addColorStop(1, '#111f2c9e');
    box(0, 0, 768, 384, haze);

    for (let mote = 0; mote < 30; mote++) {
      const x = (mote * 149 + time / (95 + mote % 7)) % 768;
      const y = (mote * 71 - time / 130 + 384 * 100) % 384;
      box(x, y, mote % 4 === 0 ? 2 : 1, 1, '#fff0c86c');
    }
    for (const solid of room) platform(solid);
    if (wall) brace(wall);
    doorway(exit, complete);
    if (burst) {
      for (let chip = 0; chip < 5; chip++) {
        ctx.globalAlpha = 1 - burst.age / 14;
        box(burst.x - burst.side * (3 + chip * 2 + burst.age * (1 + chip / 6)),
          burst.y + (chip - 2) * (4 + burst.age / 3), chip % 2 + 1, 2, '#ffe1a2');
      }
      ctx.globalAlpha = 1;
    }
    courier(player, time, wall ? player.wallSide : 0);
  };
}
