const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const status = document.querySelector('#status');
const keys = new Set();
const controls = ['ArrowLeft', 'ArrowRight', 'Space', 'KeyR'];
const firstLedge = { x: 180, y: 224, w: 100, h: 112 };
const room = [
  { x: 0, y: 336, w: 768, h: 48 },
  firstLedge,
  { x: 341, y: 240, w: 110, h: 96 },
  { x: 535, y: 192, w: 162, h: 144 },
];
const exit = { x: 651, y: 152, w: 26, h: 40 };
const player = { x: 56, y: 306, w: 22, h: 30, vx: 0, vy: 0, grounded: true };
const jumpBufferTicks = 5;
const wallJumpEffectTicks = 18;
let jumpQueued = 0;
let wallPushTicks = 0;
let wallPushDirection = 0;
let wallJumpEffect = null;
let wallJumpLearned = false;
let complete = false;

window.addEventListener('keydown', (event) => {
  if (controls.includes(event.code)) event.preventDefault();
  keys.add(event.code);
  if (event.repeat) return;
  if (event.code === 'Space') jumpQueued = jumpBufferTicks;
  if (event.code === 'KeyR') reset();
});
window.addEventListener('keyup', (event) => keys.delete(event.code));
window.addEventListener('blur', () => {
  keys.clear();
  jumpQueued = 0;
});

function reset() {
  Object.assign(player, { x: 56, y: 306, vx: 0, vy: 0, grounded: true });
  jumpQueued = 0;
  wallPushTicks = 0;
  wallPushDirection = 0;
  wallJumpEffect = null;
  wallJumpLearned = false;
  complete = false;
  status.textContent = '';
}

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x &&
    a.y < b.y + b.h && a.y + a.h > b.y;
}

function getWallSide() {
  if (player.grounded) return 0;
  for (const solid of room) {
    if (player.y >= solid.y + solid.h || player.y + player.h <= solid.y) continue;
    if (player.x === solid.x - player.w) return 1;
    if (player.x === solid.x + solid.w) return -1;
  }
  return 0;
}

function update() {
  if (wallJumpEffect) {
    wallJumpEffect.ticks -= 1;
    if (wallJumpEffect.ticks === 0) wallJumpEffect = null;
  }

  const direction = Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft'));
  const wallSide = getWallSide();
  if (jumpQueued > 0) {
    if (player.grounded && jumpQueued === jumpBufferTicks) {
      player.vy = -11.3;
      jumpQueued = 0;
    } else if (wallSide) {
      player.vy = -12.5;
      wallPushDirection = -wallSide;
      wallPushTicks = 10;
      wallJumpEffect = {
        x: wallSide > 0 ? player.x + player.w : player.x,
        y: player.y + player.h / 2,
        direction: wallPushDirection,
        ticks: wallJumpEffectTicks,
      };
      if (!wallJumpLearned && !complete) status.textContent = 'Wall jump!';
      wallJumpLearned = true;
      jumpQueued = 0;
    } else {
      jumpQueued -= 1;
    }
  }

  player.vx = direction * 3.4;
  if (wallPushTicks > 0) {
    player.vx = wallPushDirection * 4.6;
    wallPushTicks -= 1;
  }
  player.vy = Math.min(player.vy + 0.58, 12);

  player.x = Math.max(0, Math.min(canvas.width - player.w, player.x + player.vx));
  for (const solid of room) {
    if (!overlaps(player, solid)) continue;
    if (player.vx > 0) player.x = solid.x - player.w;
    if (player.vx < 0) player.x = solid.x + solid.w;
  }
  if (player.vy > 2.2 && getWallSide()) player.vy = 2.2;

  player.y += player.vy;
  player.grounded = false;
  for (const solid of room) {
    if (!overlaps(player, solid)) continue;
    if (player.vy > 0) {
      player.y = solid.y - player.h;
      player.grounded = true;
      jumpQueued = 0;
      wallPushTicks = 0;
    } else if (player.vy < 0) {
      player.y = solid.y + solid.h;
    }
    player.vy = 0;
  }

  if (!complete && overlaps(player, exit)) {
    complete = true;
    status.textContent = 'Exit reached.';
  } else if (!complete && !wallJumpLearned) {
    const hint = getWallSide() ? 'Press Space to jump away from the wall.' : '';
    if (status.textContent !== hint) status.textContent = hint;
  }
}

function rect(object, color) {
  ctx.fillStyle = color;
  ctx.fillRect(object.x, object.y, object.w, object.h);
}

function drawFirstWallHint(wallSide) {
  const touching = wallSide === 1 && player.x === firstLedge.x - player.w;
  const x = firstLedge.x + 14;
  const y = firstLedge.y - 58;
  const ink = touching ? '#f6dea0' : '#b6cadb';
  rect({ x, y, w: 166, h: 44 }, '#161d26');
  ctx.strokeStyle = ink;
  ctx.beginPath();
  ctx.moveTo(x, y + 35);
  ctx.lineTo(firstLedge.x + 3, firstLedge.y - 10);
  ctx.lineTo(firstLedge.x + 3, firstLedge.y + 12);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillText(touching ? 'Space to push off' : 'Jump against the wall', x + 10, y + 18);
  ctx.fillText(touching ? 'Hold → to go back up' : 'Press Space again', x + 10, y + 35);
}

function drawWallJumpEffect(effect) {
  const progress = 1 - effect.ticks / wallJumpEffectTicks;
  ctx.save();
  ctx.globalAlpha = 1 - progress;
  ctx.strokeStyle = '#f6dea0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (const offset of [-6, 0, 6]) {
    const start = (3 + progress * 10) * effect.direction;
    const end = start + (offset === 0 ? 19 : 12) * effect.direction;
    ctx.moveTo(effect.x + start, effect.y + offset);
    ctx.lineTo(effect.x + end, effect.y + offset * 1.8 - 7);
  }
  ctx.stroke();
  ctx.restore();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#2d3947';
  for (let x = 24; x < canvas.width; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (const solid of room) {
    rect(solid, '#465768');
    rect({ ...solid, h: 4 }, '#7d93a6');
  }
  rect(exit, complete ? '#8ee3ad' : '#e9bc68');
  rect({ x: exit.x + 4, y: exit.y + 4, w: exit.w - 8, h: exit.h - 4 }, '#2f3944');
  rect({ x: exit.x + 16, y: exit.y + 22, w: 3, h: 3 }, '#e9bc68');

  const wallSide = getWallSide();
  if (!wallJumpLearned && !complete) drawFirstWallHint(wallSide);
  if (wallJumpEffect) drawWallJumpEffect(wallJumpEffect);
  if (wallSide) {
    const edge = wallSide > 0 ? player.x + player.w : player.x;
    for (const offset of [9, 14, 19]) {
      rect({ x: edge - 3, y: player.y + offset, w: 6, h: 2 }, '#f6dea0');
    }
    const bodyX = wallSide > 0 ? player.x + 3 : player.x;
    rect({ ...player, x: bodyX, w: player.w - 3 }, '#a6d5f6');
  } else {
    rect(player, '#a6d5f6');
  }
  const eyeX = wallSide < 0 || (!wallSide && player.vx < 0) ? 4 : 14;
  rect({ x: player.x + eyeX, y: player.y + 7, w: 4, h: 5 }, '#233341');
}

const tickMs = 1000 / 60;
let lastFrame;
let accumulated = 0;
function frame(now) {
  accumulated += Math.min(now - (lastFrame ?? now), 100);
  lastFrame = now;
  while (accumulated >= tickMs) {
    update();
    accumulated -= tickMs;
  }
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);