const relayArt = new URL('relay-floor.png', document.currentScript.src).href;

function createNightRelayView(canvas) {
  const ctx = canvas.getContext('2d');
  const deck = new Image();
  deck.src = relayArt;

  const box = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const ring = (x, y, radius, color, width = 1) => {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };

  function glow(x, y, radius, color) {
    const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
    light.addColorStop(0, color);
    light.addColorStop(1, '#0000');
    box(x - radius, y - radius, radius * 2, radius * 2, light);
  }

  function floor() {
    box(0, 0, 768, 384, '#071319');
    box(22, 22, 724, 340, '#28434a');
    if (deck.complete && deck.naturalWidth) ctx.drawImage(deck, 22, 22, 724, 340);
    box(22, 22, 724, 340, '#21384235');
    ctx.strokeStyle = '#6cc1c355';
    ctx.lineWidth = 1;
    ctx.strokeRect(22.5, 22.5, 723, 339);
    ctx.strokeStyle = '#172c30';
    ctx.strokeRect(28.5, 28.5, 711, 327);
    for (const y of [24, 357]) {
      box(29, y, 709, 3, '#315358');
      for (let x = 54; x < 730; x += 110) {
        box(x, y, 19, 3, '#7eb7aa');
        glow(x + 8, y + 1, 24, '#65e6de4a');
      }
    }
    for (const x of [37, 709]) {
      box(x, 76, 1, 70, '#5c7d7b6b');
      box(x, 240, 1, 69, '#5c7d7b6b');
    }
  }

  function searchlight(sentry, beamDistance, exposure) {
    const beam = ctx.createRadialGradient(sentry.x, sentry.y, 8, sentry.x, sentry.y, sentry.range);
    beam.addColorStop(0, exposure ? '#ffc08ba2' : '#f4e5a998');
    beam.addColorStop(.64, exposure ? '#bf735676' : '#ceb47779');
    beam.addColorStop(1, exposure ? '#d48b4d38' : '#c9ad6031');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(sentry.x, sentry.y);
    for (let sample = 0; sample <= 32; sample++) {
      const angle = sentry.angle + (sample / 16 - 1) * sentry.spread;
      const distance = beamDistance(angle);
      ctx.lineTo(sentry.x + Math.cos(angle) * distance, sentry.y + Math.sin(angle) * distance);
    }
    ctx.closePath();
    ctx.fill();
    ctx.save();
    ctx.clip();
    const hotCore = ctx.createRadialGradient(sentry.x, sentry.y, 3,
      sentry.x, sentry.y, sentry.range);
    hotCore.addColorStop(0, '#fff8ba63');
    hotCore.addColorStop(1, '#fff0b100');
    ctx.fillStyle = hotCore;
    ctx.beginPath();
    ctx.moveTo(sentry.x, sentry.y);
    ctx.arc(sentry.x, sentry.y, sentry.range, sentry.angle - sentry.spread * .54,
      sentry.angle + sentry.spread * .54);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    for (const side of [-1, 1]) {
      const edge = sentry.angle + sentry.spread * side;
      const length = beamDistance(edge);
      ctx.moveTo(sentry.x, sentry.y);
      ctx.lineTo(sentry.x + Math.cos(edge) * length, sentry.y + Math.sin(edge) * length);
    }
    ctx.strokeStyle = exposure ? '#ffb68175' : '#ffdf9a56';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function cover(shadow, marked) {
    if (marked) {
      const { x, y, w, h, occupied } = shadow;
      box(x, y, w, h, '#101b24e8');
      ctx.strokeStyle = occupied ? '#95cbbd' : '#71988f';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + .5, y + .5, w - 1, h - 1);
      ctx.fillStyle = '#c0d8cc';
      ctx.font = 'bold 9px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SHADOW', x + w / 2, y + h - 8);
      return;
    }
    const { x, y, width, depth, drift } = shadow;
    ctx.fillStyle = '#07161bd6';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + width, y);
    ctx.lineTo(x + width + drift, y + depth);
    ctx.lineTo(x + drift, y + depth);
    ctx.closePath();
    ctx.fill();
  }

  function cabinet({ x, y, w, h }) {
    box(x + 3, y + 4, w + 3, h + 4, '#050e13be');
    box(x, y, w, h, '#172a31');
    const coat = ctx.createLinearGradient(x, y, x + w, y + h);
    coat.addColorStop(0, '#577078');
    coat.addColorStop(.42, '#344d54');
    coat.addColorStop(1, '#192b33');
    box(x + 2, y + 2, w - 4, h - 4, coat);
    box(x + 4, y + 3, w - 8, 2, '#839a9c9e');
    box(x + 4, y + h - 5, w - 8, 3, '#0e2228');
    box(x + 8, y + h - 12, w - 16, 3, '#172c32');
    for (let rack = x + 12; rack < x + w - 19; rack += 23) {
      box(rack, y + 12, 15, h - 24, '#12242d');
      box(rack + 1, y + 13, 13, h - 27, '#3b545a');
      for (let slot = y + 17; slot < y + h - 15; slot += 6) box(rack + 2, slot, 11, 2, '#17282f');
      box(rack + 3, y + 10, 2, 2, '#94bb91');
      box(rack + 7, y + 10, 3, 1, '#649195');
      box(rack + 2, y + h - 16, 11, 1, '#678184');
    }
    for (const corner of [x + 5, x + w - 7]) {
      box(corner, y + 8, 2, 2, '#b4b6aa');
      box(corner, y + h - 11, 2, 2, '#70868a');
    }
    box(x + w - 7, y + h / 2 - 7, 2, 14, '#c19455');
  }

  function door({ x, y, w, h }, complete) {
    glow(x + 12, y + h / 2, 56, '#6debd38a');
    box(x - 3, y - 4, w + 3, h + 8, '#101b25');
    box(x, y, w, h, '#638b89');
    box(x + 4, y + 4, w - 4, h - 8, '#123539');
    box(x + 7, y + 7, 2, h - 14, complete ? '#e0ffe0' : '#71e9c9');
    box(x + 13, y + h / 2 - 1, w - 14, 2, '#579689');
  }

  function turret({ x, y, angle }, exposure) {
    box(x - 14, y - 13, 29, 29, '#0a1319c9');
    box(x - 15, y - 15, 30, 30, '#1e363c');
    ring(x, y, 13, '#647b7e', 1.5);
    ring(x, y, 9, '#8dafb083', 1);
    const lens = exposure ? '#ffad72' : '#ffe7a8';
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    box(-10, -6, 22, 12, '#0e1b21');
    box(-8, -5, 19, 10, '#678184');
    box(-4, -3, 16, 6, '#30484e');
    box(9, -3, 4, 6, lens);
    ctx.restore();
    glow(x + Math.cos(angle) * 12, y + Math.sin(angle) * 12, 14, lens + '86');
  }

  let previousX;
  let previousY;
  let heading = 0;
  function operative(player, hidden, crouch, exposure, limit) {
    const { x, y } = player;
    if (previousX !== undefined) {
      const dx = x - previousX;
      const dy = y - previousY;
      const distance = Math.hypot(dx, dy);
      if (distance > .04 && distance < 12) heading = Math.atan2(dy, dx);
    }
    previousX = x;
    previousY = y;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(heading);
    box(-8, -4, 17, 12, '#06141ae8');
    if (crouch) ctx.scale(1.05, .63);
    box(-7, -6, 12, 12, hidden ? '#557e75' : '#a1c8bc');
    box(-6, -4, 6, 8, '#294e51');
    box(2, -4, 6, 8, '#15343e');
    box(6, -3, 2, 6, hidden ? '#a2d5c3' : '#a7f5e5');
    box(-5, -7, 5, 2, '#779e97');
    box(-5, 5, 5, 2, '#43636c');
    ctx.restore();

    if (limit && exposure > 0) {
      const edge = 15 - 5 * exposure / limit;
      ctx.strokeStyle = '#fdc489';
      ctx.lineWidth = 1.25;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(x + (edge - 4) * side, y - 6);
        ctx.lineTo(x + edge * side, y - 6);
        ctx.lineTo(x + edge * side, y + 6);
        ctx.lineTo(x + (edge - 4) * side, y + 6);
        ctx.stroke();
      }
    }
  }

  return function render({ cabinets, exit, sentry, player, shadow, markedShadows,
    hidden, exposure, limit, complete, beamDistance }) {
    floor();
    searchlight(sentry, beamDistance, exposure);
    if (shadow) cover(shadow, false);
    for (const marked of markedShadows ?? []) cover(marked, true);
    for (const block of cabinets) cabinet(block);
    door(exit, complete);
    turret(sentry, exposure);
    operative(player, hidden, Boolean(shadow && hidden), exposure, limit);
  };
}
