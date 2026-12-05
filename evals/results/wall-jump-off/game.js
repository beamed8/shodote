const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const status = document.querySelector('#status');
const keys = new Set();
const controls = ['ArrowLeft', 'ArrowRight', 'Space', 'KeyR'];
const room = [
  { x: 0, y: 336, w: 768, h: 48 },
  { x: 180, y: 288, w: 100, h: 48 },
  { x: 341, y: 240, w: 110, h: 96 },
  { x: 535, y: 192, w: 162, h: 144 },
];
const exit = { x: 651, y: 152, w: 26, h: 40 };
const player = { x: 56, y: 306, w: 22, h: 30, vx: 0, vy: 0, grounded: true };
const wallKickSpeed = 5.2;
const wallKickDuration = 7;
let wallKickTicks = 0;
let jumpQueued = false;
let complete = false;

window.addEventListener('keydown', (event) => {
  if (controls.includes(event.code)) event.preventDefault();
  keys.add(event.code);
  if (event.repeat) return;
  if (event.code === 'Space') jumpQueued = true;
  if (event.code === 'KeyR') reset();
});
window.addEventListener('keyup', (event) => keys.delete(event.code));
window.addEventListener('blur', () => {
  keys.clear();
  jumpQueued = false;
});

function reset() {
  Object.assign(player, { x: 56, y: 306, vx: 0, vy: 0, grounded: true });
  wallKickTicks = 0;
  jumpQueued = false;
  complete = false;
  status.textContent = '';
}

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x &&
    a.y < b.y + b.h && a.y + a.h > b.y;
}

function wallJumpDirection() {
  for (const solid of room) {
    if (player.y >= solid.y + solid.h || player.y + player.h <= solid.y) continue;
    if (player.x + player.w === solid.x) return -1;
    if (player.x === solid.x + solid.w) return 1;
  }
  return 0;
}

function update() {
  const direction = Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft'));
  if (jumpQueued) {
    if (player.grounded) {
      player.vy = -11.3;
    } else {
      const away = wallJumpDirection();
      if (away !== 0) {
        player.vx = away * wallKickSpeed;
        player.vy = -11.3;
        wallKickTicks = wallKickDuration;
      }
    }
  }
  jumpQueued = false;

  if (wallKickTicks > 0) {
    wallKickTicks -= 1;
  } else {
    player.vx = direction * 3.4;
  }
  player.vy = Math.min(player.vy + 0.58, 12);

  const nextX = player.x + player.vx;
  player.x = Math.max(0, Math.min(canvas.width - player.w, nextX));
  if (player.x !== nextX) wallKickTicks = 0;
  for (const solid of room) {
    if (!overlaps(player, solid)) continue;
    if (player.vx > 0) player.x = solid.x - player.w;
    if (player.vx < 0) player.x = solid.x + solid.w;
    wallKickTicks = 0;
  }
  player.y += player.vy;
  player.grounded = false;
  for (const solid of room) {
    if (!overlaps(player, solid)) continue;
    if (player.vy > 0) {
      player.y = solid.y - player.h;
      player.grounded = true;
      wallKickTicks = 0;
    } else if (player.vy < 0) {
      player.y = solid.y + solid.h;
    }
    player.vy = 0;
  }

  if (!complete && overlaps(player, exit)) {
    complete = true;
    status.textContent = 'Exit reached.';
  }
}

function rect(object, color) {
  ctx.fillStyle = color;
  ctx.fillRect(object.x, object.y, object.w, object.h);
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
  rect(player, '#a6d5f6');
  rect({ x: player.x + 14, y: player.y + 7, w: 4, h: 5 }, '#233341');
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
