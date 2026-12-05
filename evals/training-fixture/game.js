const roster = [
  { id: 'mira', name: 'Mira Vale', role: 'Pathfinder', level: 4, power: 9, guard: 6, points: 6 },
  { id: 'orrin', name: 'Orrin Pike', role: 'Warden', level: 3, power: 6, guard: 10, points: 4 },
];
let selectedId = roster[0].id;
const rosterMenu = document.querySelector('#roster');
const stats = document.querySelector('#stats');
const statFields = [
  ['level', 'Level'], ['power', 'Power'], ['guard', 'Guard'], ['points', 'Training Points'],
];

function selectedCharacter() {
  return roster.find(character => character.id === selectedId);
}

function renderProfile() {
  const character = selectedCharacter();
  document.querySelector('#crest').textContent = character.name[0];
  document.querySelector('#character-name').textContent = character.name;
  document.querySelector('#character-role').textContent = character.role;
  stats.replaceChildren(...statFields.map(([key, label]) => {
    const entry = document.createElement('div');
    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = label;
    value.textContent = character[key];
    entry.append(term, value);
    return entry;
  }));
  for (const button of rosterMenu.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.character === selectedId));
  }
}

for (const character of roster) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.character = character.id;
  button.textContent = character.name;
  button.addEventListener('click', () => {
    selectedId = character.id;
    renderProfile();
  });
  rosterMenu.append(button);
}
renderProfile();
