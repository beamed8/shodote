const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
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

  // A reinforced edge joins the landing to the open floor below.
  const edge = { x: firstWall.x, y: firstWall.y + 4, w: 7, h: firstWall.h - 4 };
  rect(edge, '#647b8e');
  rect({ ...edge, w: 2 }, '#adc2d1');
  for (let y = edge.y + 14; y < firstWall.y + firstWall.h; y += 20) {
    rect({ x: edge.x + 2, y, w: 5, h: 2 }, '#3f5161');
  }

  rect(exit, complete ? '#8ee3ad' : '#e9bc68');
  rect({ x: exit.x + 4, y: exit.y + 4, w: exit.w - 8, h: exit.h - 4 }, '#2f3944');
  rect({ x: exit.x + 16, y: exit.y + 22, w: 3, h: 3 }, '#e9bc68');

  if (burst) {
    ctx.save();
    ctx.globalAlpha = 1 - burst.age / 14;
    for (let chip = 0; chip < 3; chip++) {
      rect({
        x: burst.x - burst.side * (4 + chip * 3 + burst.age * (0.5 + chip * 0.2)) - 1,
        y: burst.y + (chip - 1) * (5 + burst.age * 0.5),
        w: 3,
        h: 2,
      }, '#d5ecfa');
    }
    ctx.restore();
  }

  const body = { x: player.x, y: player.y, w: player.w, h: player.h };
  if (player.wallSide) {
    body.w -= 3;
    if (player.wallSide > 0) body.x += 3;
    const contactX = player.wallSide > 0 ? body.x + body.w - 2 : body.x;
    rect(body, '#a6d5f6');
    rect({ x: contactX, y: body.y + 14, w: 2, h: 11 }, '#e1f2fc');
  } else {
    rect(body, '#a6d5f6');
  }
  const eyeX = player.facing > 0 ? body.x + body.w - 8 : body.x + 4;
  rect({ x: eyeX, y: body.y + 7, w: 4, h: 5 }, '#233341');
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
