const court = document.getElementById('court');
const lineLayer = document.getElementById('lineLayer');
const addPlayerBtn = document.getElementById('addPlayerBtn');
const clearLinesBtn = document.getElementById('clearLinesBtn');
const infoText = document.getElementById('infoText');

let selectedPlayer = null;
let playerCount = 3;
let draggedPlayer = null;
let offsetX = 0;
let offsetY = 0;

const initialPlayers = [
  { number: 1, x: 100, y: 70 },
  { number: 2, x: 220, y: 180 },
  { number: 3, x: 340, y: 70 }
];

function createPlayerElement(player) {
  const element = document.createElement('div');
  element.className = 'player';
  element.textContent = player.number;
  element.style.left = player.x + 'px';
  element.style.top = player.y + 'px';
  element.dataset.playerId = player.number;

  element.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    draggedPlayer = element;
    offsetX = event.clientX - element.offsetLeft;
    offsetY = event.clientY - element.offsetTop;
    element.classList.add('dragging');
  });

  element.addEventListener('click', (event) => {
    event.stopPropagation();
    handlePlayerClick(element);
  });

  court.appendChild(element);
}

function handlePlayerClick(playerElement) {
  if (draggedPlayer) {
    return;
  }

  if (!selectedPlayer) {
    selectedPlayer = playerElement;
    playerElement.classList.add('selected');
    infoText.textContent = `Selected player ${playerElement.textContent}. Click another player to draw pass.`;
    return;
  }

  if (selectedPlayer === playerElement) {
    selectedPlayer.classList.remove('selected');
    selectedPlayer = null;
    infoText.textContent = 'Selection cleared. Click a player to start drawing a pass.';
    return;
  }

  drawPassLine(selectedPlayer, playerElement);
  selectedPlayer.classList.remove('selected');
  selectedPlayer = null;
  infoText.textContent = 'Pass added. Click another player to draw a new pass.';
}

function drawPassLine(fromElement, toElement) {
  const fromRect = fromElement.getBoundingClientRect();
  const toRect = toElement.getBoundingClientRect();
  const courtRect = court.getBoundingClientRect();

  const startX = fromRect.left + fromRect.width / 2 - courtRect.left;
  const startY = fromRect.top + fromRect.height / 2 - courtRect.top;
  const endX = toRect.left + toRect.width / 2 - courtRect.left;
  const endY = toRect.top + toRect.height / 2 - courtRect.top;

  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', startX);
  line.setAttribute('y1', startY);
  line.setAttribute('x2', endX);
  line.setAttribute('y2', endY);
  line.classList.add('pass-line');
  lineLayer.appendChild(line);
}

function addPlayer() {
  playerCount += 1;
  const newX = 100 + (playerCount % 5) * 110;
  const newY = 120 + ((playerCount % 2) * 90);
  createPlayerElement({ number: playerCount, x: newX, y: newY });
}

function clearLines() {
  const lines = lineLayer.querySelectorAll('line');
  lines.forEach((line) => lineLayer.removeChild(line));
  infoText.textContent = 'All pass lines cleared.';
}

function handlePointerMove(event) {
  if (!draggedPlayer) {
    return;
  }

  const courtRect = court.getBoundingClientRect();
  let newLeft = event.clientX - offsetX - courtRect.left;
  let newTop = event.clientY - offsetY - courtRect.top;

  newLeft = Math.max(0, Math.min(newLeft, courtRect.width - draggedPlayer.offsetWidth));
  newTop = Math.max(0, Math.min(newTop, courtRect.height - draggedPlayer.offsetHeight));

  draggedPlayer.style.left = `${newLeft}px`;
  draggedPlayer.style.top = `${newTop}px`;
}

function handlePointerUp() {
  if (!draggedPlayer) {
    return;
  }

  draggedPlayer.classList.remove('dragging');
  draggedPlayer = null;
}

function init() {
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');

  marker.setAttribute('id', 'arrow');
  marker.setAttribute('markerWidth', '10');
  marker.setAttribute('markerHeight', '10');
  marker.setAttribute('refX', '8');
  marker.setAttribute('refY', '3');
  marker.setAttribute('orient', 'auto');
  path.setAttribute('d', 'M0,0 L0,6 L9,3 z');

  marker.appendChild(path);
  defs.appendChild(marker);
  lineLayer.appendChild(defs);

  initialPlayers.forEach(createPlayerElement);

  addPlayerBtn.addEventListener('click', addPlayer);
  clearLinesBtn.addEventListener('click', clearLines);
  court.addEventListener('pointermove', handlePointerMove);
  court.addEventListener('pointerup', handlePointerUp);
  court.addEventListener('pointerleave', handlePointerUp);
  court.addEventListener('click', () => {
    if (selectedPlayer) {
      selectedPlayer.classList.remove('selected');
      selectedPlayer = null;
      infoText.textContent = 'Selection cleared. Click a player to start drawing a pass.';
    }
  });
}

init();
