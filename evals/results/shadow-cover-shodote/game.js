const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const status = document.querySelector('#status');
const keys = new Set();
const directions = [
  ['ArrowLeft', 'KeyA'], ['ArrowRight', 'KeyD'], ['ArrowUp', 'KeyW'], ['ArrowDown', 'KeyS'],
];
const controls = [...directions.flat(), 'KeyR'];
const spawn = { x: 74, y: 192 };
const player = { ...spawn, r: 9 };
const exit = { x: 715, y: 166, w: 31, h: 52 };
const cabinets = [
  { x: 143, y: 62, w: 136, h: 74 }, { x: 143, y: 248, w: 136, h: 74 },
  { x: 484, y: 62, w: 132, h: 74 }, { x: 484, y: 248, w: 132, h: 74 },
];
const firstCabinet = cabinets[0];
const shadow = {
  x: firstCabinet.x,
  y: firstCabinet.y + firstCabinet.h,
  width: firstCabinet.w,
  depth: 79,
  drift: -10,
};
const sentry = { x: 384, y: 192, angle: Math.PI, range: 232, spread: 0.45 };
const exposureLimit = 32;
let step = 0;
let exposure = 0;
let complete = false;

function reset() {
  Object.assign(player, spawn);
  step = 0;
  sentry.angle = Math.PI;
  exposure = 0;
  complete = false;
  status.textContent = '';
}

window.addEventListener('keydown', event => {
  if (controls.includes(event.code)) event.preventDefault();
  keys.add(event.code);
  if (event.code === 'KeyR' && !event.repeat) reset();
});
window.addEventListener('keyup', event => keys.delete(event.code));
window.addEventListener('blur', () => keys.clear());

function contains(rect, x, y, margin = 0) {
  return x >= rect.x - margin && x <= rect.x + rect.w + margin &&
    y >= rect.y - margin && y <= rect.y + rect.h + margin;
}

function isPlayerHidden() {
  const depth = (player.y - shadow.y) / shadow.depth;
  const left = shadow.x + shadow.drift * depth;
  return depth >= 0 && depth <= 1 && player.x >= left && player.x <= left + shadow.width;
}

function canStand(x, y) {
  const margin = player.r + 22;
  return x > margin && x < canvas.width - margin && y > margin && y < canvas.height - margin &&
    !cabinets.some(box => contains(box, x, y, player.r)) &&
    Math.hypot(x - sentry.x, y - sentry.y) > player.r + 15;
}

function beamDistance(angle, limit = sentry.range) {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  for (let dist = 0; dist <= limit; dist += 4) {
    const x = sentry.x + dx * dist;
    const y = sentry.y + dy * dist;
    if (x < 22 || x > canvas.width - 22 || y < 22 || y > canvas.height - 22 ||
        cabinets.some(box => contains(box, x, y))) return dist;
  }
  return limit;
}

function canSeePlayer() {
  const dx = player.x - sentry.x;
  const dy = player.y - sentry.y;
  const angle = Math.atan2(dy, dx);
  const turn = Math.atan2(Math.sin(angle - sentry.angle), Math.cos(angle - sentry.angle));
  const distance = Math.hypot(dx, dy);
  return Math.abs(turn) < sentry.spread && distance < sentry.range &&
    beamDistance(angle, distance) >= distance;
}

function update() {
  if (complete) return;
  step += 1;
  sentry.angle = Math.PI + (step % 420) / 420 * Math.PI * 2;
  const [left, right, up, down] = directions.map(alternatives => alternatives.some(key => keys.has(key)));
  const dx = Number(right) - Number(left);
  const dy = Number(down) - Number(up);
  const speed = 2.8 / (Math.hypot(dx, dy) || 1);
  if (canStand(player.x + dx * speed, player.y)) player.x += dx * speed;
  if (canStand(player.x, player.y + dy * speed)) player.y += dy * speed;

  if (isPlayerHidden()) exposure = 0;
  else exposure = canSeePlayer() ? exposure + 1 : Math.max(0, exposure - 2);

  if (exposure >= exposureLimit) {
    reset();
    status.textContent = 'Spotted.';
  } else if (contains(exit, player.x, player.y)) {
    complete = true;
    status.textContent = 'Exit reached.';
  }
}

function rect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawShadow() {
  const { x, y, width, depth, drift } = shadow;
  ctx.fillStyle = '#091519bd';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + width, y);
  ctx.lineTo(x + width + drift, y + depth);
  ctx.lineTo(x + drift, y + depth);
  ctx.closePath();
  ctx.fill();
}

function drawPlayer() {
  const { x, y } = player;
  if (isPlayerHidden()) {
    rect(x - 8, y + 3, 16, 3, '#0b181b');
    rect(x - 8, y - 3, 16, 6, '#96bdb4');
    rect(x - 6, y, 12, 3, '#3f6763');
    return;
  }

  rect(x - 7, y - 7, 14, 14, '#d9f0e6');
  rect(x - 3, y - 3, 6, 6, '#548f89');
  if (exposure > 0) {
    const edge = 16 - 6 * exposure / exposureLimit;
    ctx.strokeStyle = '#ffd0a5';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - edge + 4, y - 6);
    ctx.lineTo(x - edge, y - 6);
    ctx.lineTo(x - edge, y + 6);
    ctx.lineTo(x - edge + 4, y + 6);
    ctx.moveTo(x + edge - 4, y - 6);
    ctx.lineTo(x + edge, y - 6);
    ctx.lineTo(x + edge, y + 6);
    ctx.lineTo(x + edge - 4, y + 6);
    ctx.stroke();
  }
}

function draw() {
  rect(0, 0, canvas.width, canvas.height, '#142126');
  rect(22, 22, 724, 340, '#28393b');
  for (let x = 26; x < 745; x += 32) rect(x, 22, 1, 340, '#304144');
  for (let y = 26; y < 361; y += 32) rect(22, y, 724, 1, '#304144');
  rect(31, 27, 704, 3, '#4e6261');
  rect(31, 353, 704, 3, '#4e6261');

  ctx.fillStyle = exposure > 0 ? '#f1a66d55' : '#dcca6a44';
  ctx.beginPath();
  ctx.moveTo(sentry.x, sentry.y);
  for (let sample = 0; sample <= 32; sample += 1) {
    const angle = sentry.angle + (sample / 16 - 1) * sentry.spread;
    const distance = beamDistance(angle);
    ctx.lineTo(sentry.x + Math.cos(angle) * distance, sentry.y + Math.sin(angle) * distance);
  }
  ctx.closePath();
  ctx.fill();
  drawShadow();

  for (const box of cabinets) {
    rect(box.x + 5, box.y + 6, box.w, box.h, '#18282b');
    rect(box.x, box.y, box.w, box.h, '#476061');
    rect(box.x + 4, box.y + 4, box.w - 8, 3, '#6e8381');
    for (let x = box.x + 15; x < box.x + box.w - 10; x += 23) {
      rect(x, box.y + 16, 4, box.h - 32, '#364c4e');
    }
  }

  rect(exit.x, exit.y, exit.w, exit.h, '#78bca2');
  rect(exit.x + 5, exit.y + 5, exit.w - 5, exit.h - 10, '#25423b');
  rect(sentry.x - 14, sentry.y - 14, 28, 28, '#718282');
  rect(sentry.x - 8, sentry.y - 8, 16, 16, '#263639');
  const lensX = sentry.x + Math.cos(sentry.angle) * 12;
  const lensY = sentry.y + Math.sin(sentry.angle) * 12;
  rect(lensX - 3, lensY - 3, 6, 6, exposure ? '#ffab75' : '#e6d77d');
  drawPlayer();
}

const tickMs = 1000 / 60;
let past;
let accumulated = 0;
function frame(now) {
  accumulated += Math.min(now - (past ?? now), 100);
  past = now;
  while (accumulated >= tickMs) {
    update();
    accumulated -= tickMs;
  }
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
