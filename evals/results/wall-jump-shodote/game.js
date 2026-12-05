const canvas = document.querySelector('canvas');
const renderSwitchyard = createSwitchyardView(canvas);
const status = document.querySelector('#status');
const keys = new Set();
const controls = ['ArrowLeft', 'ArrowRight', 'Space', 'KeyR'];
const firstWall = { x: 180, y: 252, w: 100, h: 84 };
const room = [
  { x: 0, y: 336, w: 768, h: 48 },
  firstWall,
  { x: 341, y: 240, w: 110, h: 96 },
  { x: 535, y: 192, w: 162, h: 144 },
];
const exit = { x: 651, y: 152, w: 26, h: 40 };
const spawn = {
  x: 56, y: 306, w: 22, h: 30, vx: 0, vy: 0, grounded: true,
  wallSide: 0, kickFrames: 0, facing: 1,
};
const player = { ...spawn };
let jumpQueued = false;
let complete = false;
let burst = null;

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
  Object.assign(player, spawn);
  jumpQueued = false;
  complete = false;
  burst = null;
  status.textContent = '';
}

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x &&
    a.y < b.y + b.h && a.y + a.h > b.y;
}

function touchingWall() {
  for (const solid of room) {
    if (player.y >= solid.y + solid.h || player.y + player.h <= solid.y) continue;
    if (player.x + player.w === solid.x) return 1;
    if (player.x === solid.x + solid.w) return -1;
  }
  return 0;
}

function update() {
  if (burst && ++burst.age >= 14) burst = null;

  const direction = Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft'));
  if (player.kickFrames > 0) player.kickFrames--;
  else player.vx = direction * 3.4;
  if (player.vx !== 0) player.facing = Math.sign(player.vx);

  player.x = Math.max(0, Math.min(canvas.width - player.w, player.x + player.vx));
  for (const solid of room) {
    if (!overlaps(player, solid)) continue;
    if (player.vx > 0) player.x = solid.x - player.w;
    if (player.vx < 0) player.x = solid.x + solid.w;
  }

  const wall = touchingWall();
  if (jumpQueued && player.grounded) {
    player.vy = -11.3;
  } else if (jumpQueued && wall) {
    player.vx = -wall * 5;
    player.vy = -11.8;
    // Hold the push-off briefly so held movement cannot cancel the launch.
    player.kickFrames = 9;
    player.facing = -wall;
    burst = {
      x: wall > 0 ? player.x + player.w : player.x,
      y: player.y + 20,
      side: wall,
      age: 0,
    };
  }
  jumpQueued = false;

  const sliding = wall && !player.grounded && player.vy >= 0;
  player.vy = Math.min(player.vy + 0.58, sliding ? 2 : 12);
  player.y += player.vy;
  player.grounded = false;
  for (const solid of room) {
    if (!overlaps(player, solid)) continue;
    if (player.vy > 0) {
      player.y = solid.y - player.h;
      player.grounded = true;
      player.kickFrames = 0;
    } else if (player.vy < 0) {
      player.y = solid.y + solid.h;
    }
    player.vy = 0;
  }
  player.wallSide = !player.grounded && player.vy >= 0 ? touchingWall() : 0;

  if (!complete && overlaps(player, exit)) {
    complete = true;
    status.textContent = 'Exit reached.';
  }
}

function draw(now) {
  renderSwitchyard({ room, exit, player, complete, wall: firstWall, burst, time: now });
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
  draw(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
