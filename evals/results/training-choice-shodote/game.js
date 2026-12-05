const roster = [
  { id: 'mira', name: 'Mira Vale', role: 'Pathfinder', level: 4, power: 9, guard: 6, points: 6 },
  { id: 'orrin', name: 'Orrin Pike', role: 'Warden', level: 3, power: 6, guard: 10, points: 4 },
];
const trainingCost = 2;
const drills = {
  field: { level: 1, power: 2, points: -trainingCost },
  guard: { level: 1, guard: 3, points: -trainingCost },
};
const statFields = [
  ['level', 'Level'], ['power', 'Power'], ['guard', 'Guard'], ['points', 'Training Points'],
];

let selectedId = roster[0].id;
let pendingDrill = null;

const rosterMenu = document.querySelector('#roster');
const stats = document.querySelector('#stats');
const training = document.querySelector('#training');
const trainingTitle = document.querySelector('#training-title');
const drillButtons = training.querySelectorAll('[data-drill]');
const trainingActions = document.querySelector('#training-actions');
const confirmButton = document.querySelector('#confirm-drill');
const cancelButton = document.querySelector('#cancel-drill');
document.querySelector('#training-cost').textContent = `${trainingCost} Training Points per drill`;

function selectedCharacter() {
  return roster.find(character => character.id === selectedId);
}

function renderStats(character, changes) {
  stats.replaceChildren(...statFields.map(([key, label]) => {
    const entry = document.createElement('div');
    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = label;
    value.textContent = character[key];

    const change = changes?.[key] ?? 0;
    if (change !== 0) {
      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = ' → ';
      const transition = document.createElement('span');
      transition.className = 'sr-only';
      transition.textContent = ' to ';
      const difference = document.createElement('span');
      difference.className = 'stat-change';
      const signedChange = change > 0 ? `+${change}` : `−${Math.abs(change)}`;
      difference.textContent = ` (${signedChange})`;
      value.append(arrow, transition, String(character[key] + change), difference);
    }

    entry.append(term, value);
    return entry;
  }));
}

function renderTraining() {
  const character = selectedCharacter();
  const canTrain = character.points >= trainingCost;
  for (const button of drillButtons) {
    button.disabled = !canTrain;
    button.setAttribute('aria-pressed', String(button === pendingDrill));
  }
  trainingActions.hidden = pendingDrill === null;
  confirmButton.disabled = !canTrain || pendingDrill === null;
  renderStats(character, pendingDrill ? drills[pendingDrill.dataset.drill] : null);
}

function renderProfile() {
  const character = selectedCharacter();
  document.querySelector('.game').dataset.activeCharacter = character.id;
  document.querySelector('#character-name').textContent = character.name;
  document.querySelector('#character-role').textContent = character.role;
  for (const button of rosterMenu.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.character === selectedId));
  }
  renderTraining();
}

function closePreview() {
  const drillButton = pendingDrill;
  pendingDrill = null;
  renderTraining();
  if (drillButton.disabled) {
    trainingTitle.focus();
  } else {
    drillButton.focus();
  }
}

for (const character of roster) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.character = character.id;
  button.textContent = character.name;
  button.addEventListener('click', () => {
    if (selectedId === character.id) return;
    selectedId = character.id;
    pendingDrill = null;
    renderProfile();
  });
  rosterMenu.append(button);
}

for (const button of drillButtons) {
  button.addEventListener('click', () => {
    pendingDrill = button;
    renderTraining();
  });
}

confirmButton.addEventListener('click', () => {
  const character = selectedCharacter();
  if (!pendingDrill || character.points < trainingCost) return;

  for (const [key, change] of Object.entries(drills[pendingDrill.dataset.drill])) {
    character[key] += change;
  }
  closePreview();
});

cancelButton.addEventListener('click', closePreview);
training.addEventListener('keydown', event => {
  if (event.key === 'Escape' && pendingDrill) {
    event.preventDefault();
    closePreview();
  }
});

renderProfile();
