/* global document, window, navigator, Option */
const required = [
  {
    name: 'Пакет сцепления',
    cost: 54000,
    description:
      'Фрикционные диски изношены. Новый пакет нужен, чтобы коробка передавала тягу без пробуксовок.',
    photo: '04',
    caption: 'Общий вид сцепления и других деталей после разборки АКПП',
    position: '80% 56%',
  },
  {
    name: 'Подшипники валов',
    cost: 12500,
    description:
      'При разборке выявлен износ отдельных подшипников. Меняем их, чтобы валы работали без лишнего люфта.',
    photo: '03',
    caption: 'Валы и шестерни после разборки. Снимок показывает узел целиком.',
    photoNote: 'На фото общий вид валов.',
    position: '50% 50%',
  },
  {
    name: 'Масло, фильтр и уплотнения',
    cost: 17500,
    description:
      'Масло перегрелось и утратило свойства. После разборки ставим новый фильтр и уплотнения, затем заливаем свежее масло.',
  },
  {
    name: 'Переборка мехатроника',
    cost: 23000,
    description:
      'После перегрева масла в смету включена очистка гидравлического блока. При переборке очищаем каналы, по которым подаётся масло для работы сцепления.',
  },
  {
    name: 'Сборка, установка и адаптация',
    cost: 27000,
    description: 'Собираем коробку, устанавливаем её и настраиваем работу нового сцепления.',
    photo: '02',
    caption: 'Корпус коробки DSG 7, снятой с Audi Q3',
    position: '52% 48%',
  },
];

const optional = [
  {
    name: 'Проверка охлаждения АКПП',
    cost: 4900,
    description: 'Проверим, как контур охлаждения отводит тепло после прогрева коробки.',
  },
  {
    name: 'Контроль масла после обкатки',
    cost: 2900,
    description: 'При повторном визите проверим уровень масла и осмотрим коробку на утечки.',
  },
];

const find = (selector) => document.querySelector(selector);
const formatter = new Intl.NumberFormat('ru-RU');
const money = (value) => formatter.format(value) + '\u00A0₽';
const sum = (items) => items.reduce((total, item) => total + item.cost, 0);
const subtotal = sum(required);

function renderPart(item) {
  const photo = item.photo
    ? `
    <button class="photo part-photo" type="button" data-photo="${item.photo}"
      data-caption="${item.caption}" aria-label="Увеличить фото: ${item.caption}">
      <img src="assets/audi-${item.photo}.jpg" alt="${item.caption}" style="object-position:${item.position}">
      <span class="photo-icon" aria-hidden="true"></span>
    </button>`
    : '';
  return `<article class="part ${photo ? 'with-photo' : ''}">
    ${photo}
    <div class="part-copy"><h3>${item.name}</h3><p>${item.description}</p>
      ${item.photoNote ? `<p class="photo-note">${item.photoNote}</p>` : ''}</div>
    <strong class="price">${money(item.cost)}</strong>
  </article>`;
}

find('#required').innerHTML = required.map(renderPart).join('');
find('#optional').innerHTML = optional
  .map(
    (item, index) => `
  <label class="option">
    <input type="checkbox" value="${index}" aria-labelledby="option-name-${index}"
      aria-describedby="option-description-${index} option-price-${index}" autocomplete="off">
    <div class="option-copy"><strong id="option-name-${index}">${item.name}</strong>
      <span id="option-description-${index}">${item.description}</span></div>
    <strong class="price" id="option-price-${index}">+${money(item.cost)}</strong>
  </label>`,
  )
  .join('');

const inputs = [...document.querySelectorAll('#optional input')];
const reviewButtons = document.querySelectorAll('[data-review]');
const resetButtons = document.querySelectorAll('.reset');
const review = find('#review');
const gallery = find('#gallery');
const mobileReview = find('.mobile-bar [data-review]');
const estimateLink = find('#view-estimate');
const question = find('#question');
const requiredSection = find('#required-section');
let approved = false;

function selection() {
  return inputs.filter((input) => input.checked).map((input) => optional[Number(input.value)]);
}

function updateTotals(announce = false) {
  const selected = selection();
  const extras = sum(selected);
  const total = money(subtotal + extras);

  find('#subtotal').textContent = money(subtotal);
  find('#option-count').textContent = selected.length ? `(${selected.length})` : '';
  find('#extras').textContent = money(extras);
  find('#total').textContent = total;
  find('#mobile-total').textContent = total;
  if (announce) find('#announcement').textContent = `Итог по смете — ${total}`;
}

function updateMobileAction() {
  const inEstimate = requiredSection.getBoundingClientRect().top <= 180;
  estimateLink.hidden = approved || inEstimate;
  mobileReview.hidden = approved || !inEstimate;
}

function setApproved(value) {
  approved = value;
  const selected = selection();
  find('#status').classList.toggle('is-approved', approved);
  find('#status').innerHTML = `<span></span>${approved ? 'Согласовано' : 'На согласовании'}`;
  find('#total-label').textContent = approved ? 'Согласованная сумма' : 'К согласованию';
  find('#mobile-label').textContent = approved ? 'Согласовано' : 'К согласованию';
  find('#receipt').hidden = !approved;
  find('#receipt-total').textContent = money(subtotal + sum(selected));
  find('#receipt-scope').textContent = selected.length
    ? 'Обязательные работы и дополнительно: ' +
      selected.map((item) => item.name.toLowerCase()).join(', ') +
      '.'
    : 'В согласование вошли только обязательные работы.';
  inputs.forEach((input) => {
    input.disabled = approved;
  });
  reviewButtons.forEach((button) => {
    button.hidden = approved;
  });
  resetButtons.forEach((button) => {
    button.hidden = !approved;
  });
  updateMobileAction();
  find('#announcement').textContent = approved
    ? `Ремонт согласован. ${find('#total').textContent}`
    : 'Выбор работ сброшен';
}

find('#optional').addEventListener('change', () => updateTotals(true));

reviewButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = selection();
    find('#review-lines').innerHTML = [...required, ...selected]
      .map((item) => `<li><span>${item.name}</span><strong>${money(item.cost)}</strong></li>`)
      .join('');
    find('#review-total').textContent = money(subtotal + sum(selected));
    review.showModal();
  });
});

find('#confirm').addEventListener('click', () => {
  review.close();
  setApproved(true);
  find('#receipt-title').focus({ preventScroll: true });
  find('#receipt').scrollIntoView({ block: 'center' });
});

resetButtons.forEach((button) => {
  button.addEventListener('click', () => {
    inputs.forEach((input) => {
      input.checked = false;
    });
    updateTotals();
    setApproved(false);
    const actions = [estimateLink, ...reviewButtons];
    actions.find((control) => control.getClientRects().length)?.focus();
  });
});

document.querySelectorAll('[data-photo]').forEach((button) => {
  button.addEventListener('click', () => {
    find('#large-photo').src = `assets/audi-${button.dataset.photo}.jpg`;
    find('#large-photo').alt = button.querySelector('img').alt;
    find('#photo-caption').textContent = button.dataset.caption;
    gallery.showModal();
  });
});

const questionItem = find('#question-item');
const questionBody = find('#question-body');
const message = find('#question-message');
const copyStatus = find('#copy-status');
for (const item of [...required, ...optional]) {
  questionItem.add(new Option(item.name, item.name));
}

document.querySelectorAll('[data-question]').forEach((button) => {
  button.addEventListener('click', () => question.showModal());
});
find('#question-form').addEventListener('input', () => {
  message.hidden = true;
  find('#message-label').hidden = true;
  copyStatus.textContent = '';
});

find('#question-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const body = questionBody.value.trim();
  if (!body) {
    copyStatus.textContent = 'Напишите вопрос для мастера.';
    questionBody.focus();
    return;
  }
  const topic = questionItem.value ? '\nПозиция: ' + questionItem.value : '';
  message.value = `Здравствуйте! У меня вопрос по заказ-наряду № GT-0248 (Audi Q3).${topic}\n${body}`;
  try {
    await navigator.clipboard.writeText(message.value);
    copyStatus.textContent = 'Вопрос скопирован. Его можно вставить в чат с мастером.';
  } catch {
    find('#message-label').hidden = false;
    message.hidden = false;
    message.focus();
    message.select();
    copyStatus.textContent = 'Скопируйте выделенный текст и вставьте в чат с мастером.';
  }
});

window.addEventListener('scroll', updateMobileAction, { passive: true });
window.addEventListener('resize', updateMobileAction);

updateTotals();
updateMobileAction();
