const canvas = document.querySelector('canvas');
const renderNightRelay = createNightRelayView(canvas);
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

function draw(now) {
  renderNightRelay({ cabinets, exit, sentry, player, shadow, hidden: isPlayerHidden(),
    exposure, limit: exposureLimit, complete, beamDistance });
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
  draw(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
