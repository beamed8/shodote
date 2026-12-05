const roster = [
  { id: 'mira', name: 'Mira Vale', role: 'Pathfinder', level: 4, power: 9, guard: 6, points: 6 },
  { id: 'orrin', name: 'Orrin Pike', role: 'Warden', level: 3, power: 6, guard: 10, points: 4 },
];
const trainingCost = 2;
const drills = [
  { name: 'Field Drill', power: 2, guard: 0 },
  { name: 'Guard Drill', power: 0, guard: 3 },
];
const statFields = [
  ['level', 'Level'], ['power', 'Power'], ['guard', 'Guard'], ['points', 'Training Points'],
];
let selectedId = roster[0].id;

const rosterMenu = document.querySelector('#roster');
const characterName = document.querySelector('#character-name');
const stats = document.querySelector('#stats');
const trainButton = document.querySelector('#train');
const trainingRequirement = document.querySelector('#training-requirement');
const trainingStatus = document.querySelector('#training-status');
const trainingDialog = document.querySelector('#training-dialog');
const trainingTitle = document.querySelector('#training-title');
const drillList = document.querySelector('#drills');

trainingRequirement.textContent = `Training requires ${trainingCost} Training Points.`;
document.querySelector('#training-cost').textContent = `Each drill costs ${trainingCost} Training Points. Arrows show the change from current to new values.`;

function selectedCharacter() {
  return roster.find(character => character.id === selectedId);
}

function statEntry(label, current, next = current) {
  const entry = document.createElement('div');
  const term = document.createElement('dt');
  const value = document.createElement('dd');
  term.textContent = label;
  if (current === next) {
    value.textContent = current;
  } else {
    entry.classList.add('changed');
    value.textContent = `${current} → ${next}`;
  }
  entry.append(term, value);
  return entry;
}

function renderProfile() {
  const character = selectedCharacter();
  document.querySelector('.game').dataset.activeCharacter = character.id;
  characterName.textContent = character.name;
  document.querySelector('#character-role').textContent = character.role;
  stats.replaceChildren(...statFields.map(([key, label]) => statEntry(label, character[key])));
  trainButton.disabled = character.points < trainingCost;
  trainingRequirement.hidden = !trainButton.disabled;
  for (const button of rosterMenu.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.character === selectedId));
  }
}

function trainingResult(character, drill) {
  return {
    level: character.level + 1,
    power: character.power + drill.power,
    guard: character.guard + drill.guard,
    points: character.points - trainingCost,
  };
}

function createDrillChoice(character, drill) {
  const result = trainingResult(character, drill);
  const choice = document.createElement('section');
  choice.className = 'drill';
  const heading = document.createElement('h3');
  heading.textContent = drill.name;
  const preview = document.createElement('dl');
  preview.className = 'preview';
  preview.append(...statFields.map(([key, label]) => statEntry(label, character[key], result[key])));

  const applyButton = document.createElement('button');
  applyButton.type = 'button';
  applyButton.textContent = `Apply ${drill.name}`;
  applyButton.addEventListener('click', () => {
    if (!trainingDialog.open || character.id !== selectedId || character.points < trainingCost) return;

    Object.assign(character, result);
    trainingDialog.close();
    renderProfile();
    if (trainButton.disabled) characterName.focus();
    trainingStatus.textContent = `${character.name} completed ${drill.name}.`;
  });
  choice.append(heading, preview, applyButton);
  return choice;
}

trainButton.addEventListener('click', () => {
  const character = selectedCharacter();
  if (trainingDialog.open || character.points < trainingCost) return;

  trainingTitle.textContent = `Train ${character.name}`;
  drillList.replaceChildren(...drills.map(drill => createDrillChoice(character, drill)));
  trainingDialog.showModal();
});

for (const character of roster) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.character = character.id;
  button.textContent = character.name;
  button.addEventListener('click', () => {
    if (selectedId !== character.id) trainingStatus.textContent = '';
    selectedId = character.id;
    renderProfile();
  });
  rosterMenu.append(button);
}
renderProfile();