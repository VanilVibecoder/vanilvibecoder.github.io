/* global document, matchMedia, Path2D */
const order = globalThis.repairOrder;
const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});
const parts = [...order.parts, order.common];
const partTotal = (part) =>
  [...part.work, ...part.materials].reduce((sum, line) => sum + line.amount, 0);
const total = parts.reduce((sum, part) => sum + partTotal(part), 0);
const markers = document.querySelector('#markers');
const list = document.querySelector('#parts');
const photo = document.querySelector('#part-photo');
const photoImage = photo.querySelector('img');
const positions = document.querySelector('#positions');
const diagram = document.querySelector('canvas').getContext('2d');
const confirmation = document.querySelector('#confirmation');
const mapControls = [];

document.querySelector('#vehicle').textContent = order.vehicle + ' · ' + order.year;
for (const selector of ['#intro-total', '#action-total']) {
  document.querySelector(selector).textContent = currency.format(total);
}

function drawShape(outline, fill, stroke = '#72879c', width = 1.4) {
  const shape = new Path2D(outline);
  diagram.lineWidth = width;
  diagram.strokeStyle = stroke;
  if (fill) {
    diagram.fillStyle = fill;
    diagram.fill(shape);
  }
  diagram.stroke(shape);
}

function drawCar(selected) {
  diagram.setTransform(2, 0, 0, 2, 0, 0);
  diagram.clearRect(0, 0, 420, 210);
  diagram.setLineDash([5, 5]);
  drawShape('M 18 105 H 402 M 210 16 V 194', null, '#536577', 1);
  diagram.setLineDash([]);
  for (const [x, y] of [
    [85, 49],
    [85, 147],
    [291, 49],
    [291, 147],
  ]) {
    diagram.fillStyle = '#0f1823';
    diagram.fillRect(x, y, 42, 14);
    diagram.strokeStyle = '#586b7e';
    diagram.strokeRect(x, y, 42, 14);
  }
  drawShape(
    'M 52 72 Q 57 58 86 55 L 297 55 Q 338 55 363 71 Q 380 82 380 105 Q 380 128 363 139 Q 338 155 297 155 L 86 155 Q 57 152 52 138 Q 42 105 52 72 Z',
    '#35495c',
    '#9eb0c0',
    2,
  );
  drawShape(
    'M 112 78 L 143 67 Q 195 60 248 68 L 284 81 L 284 129 L 248 142 Q 195 150 143 143 L 112 132 Z',
    '#172736',
  );
  drawShape(
    'M 166 75 Q 200 68 239 77 L 248 87 L 248 123 L 239 133 Q 200 142 166 135 L 157 124 L 157 86 Z',
    '#41576b',
  );
  drawShape(
    'M 114 83 L 151 85 L 151 125 L 114 129 M 251 85 L 282 81 M 251 125 L 282 129 M 193 68 V 76 M 193 134 V 143 M 287 79 Q 323 71 349 81 L 353 129 Q 323 139 287 131 M 100 58 L 112 78 M 100 152 L 112 132',
    null,
  );
  drawShape('M 56 73 L 68 69 L 68 84 L 51 90 M 56 137 L 68 141 L 68 126 L 51 120', '#9c6e67');
  drawShape(
    'M 348 70 Q 365 75 372 87 L 353 82 Z M 348 140 Q 365 135 372 123 L 353 128 Z',
    '#b8ccdc',
  );
  drawShape(
    'M 250 65 L 258 49 Q 266 46 267 55 L 266 64 Z M 250 145 L 258 161 Q 266 164 267 155 L 266 146 Z',
    '#35495c',
  );
  for (const { id, marker } of order.parts) {
    if (!marker) continue;
    drawShape(
      marker.outline,
      selected === id ? '#b08749' : '#665947',
      '#ffcd70',
      selected === id ? 2 : 1,
    );
  }
}

function showPart(part, announce = true) {
  for (const { id, button } of mapControls) {
    button.setAttribute('aria-pressed', String(id === part.id));
  }
  drawCar(part.id);
  document.querySelector('#part-title').textContent = part.name;
  document.querySelector('#part-total').textContent = currency.format(partTotal(part));
  document.querySelector('#part-description').textContent = part.description;
  photo.hidden = !part.photo;
  if (part.photo) {
    photoImage.src = part.photo.src;
    photoImage.alt = part.photo.alt;
    photoImage.style.setProperty('--crop', part.photo.position);
    photoImage.style.setProperty('--zoom', part.photo.zoom);
    photo.querySelector('figcaption').textContent = 'Иллюстрация к условной смете';
  }
  positions.replaceChildren();
  for (const [title, lines] of [
    ['Работы', part.work],
    ['Материалы', part.materials],
  ]) {
    if (!lines.length) continue;
    const group = document.createElement('section');
    group.className = 'position-group';
    const heading = document.createElement('h3');
    heading.textContent = title;
    const breakdown = document.createElement('dl');
    for (const line of lines) {
      const row = document.createElement('div');
      row.className = 'position';
      const name = document.createElement('dt');
      name.textContent = line.name;
      const amount = document.createElement('dd');
      amount.textContent = currency.format(line.amount);
      row.append(name, amount);
      breakdown.append(row);
    }
    group.append(heading, breakdown);
    positions.append(group);
  }
  if (announce) {
    document.querySelector('#selection-status').textContent =
      part.name + ', ' + currency.format(partTotal(part));
  }
}

function createControl(part, container, className) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.setAttribute('aria-controls', 'details');
  button.addEventListener('click', () => {
    showPart(part);
    if (matchMedia('(max-width: 740px)').matches) {
      document.querySelector('#details').scrollIntoView({ block: 'nearest' });
    }
  });
  container.append(button);
  mapControls.push({ id: part.id, button });
  return button;
}

parts.forEach((part, index) => {
  const number = part.marker ? String(index + 1) : '∑';
  if (part.marker) {
    const marker = createControl(part, markers, 'marker');
    marker.style.left = part.marker.x + '%';
    marker.style.top = part.marker.y + '%';
    marker.setAttribute('aria-label', part.name);
    const label = document.createElement('span');
    label.textContent = number;
    marker.append(label);
  }

  const item = createControl(part, list, 'part-button');
  const label = document.createElement('span');
  label.className = 'part-number';
  label.setAttribute('aria-hidden', 'true');
  label.textContent = number;
  const name = document.createElement('span');
  name.textContent = part.name;
  const amount = document.createElement('strong');
  amount.textContent = currency.format(partTotal(part));
  item.append(label, name, amount);
});

document.querySelector('#discuss').addEventListener('click', () => confirmation.showModal());
showPart(parts[0], false);
