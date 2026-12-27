import { webinars, getTopics, filterWebinars, formatDateUk } from './catalog.js';

const searchInput = document.querySelector('#search');
const topicSelect = document.querySelector('#topic-filter');
const resetButton = document.querySelector('#reset-filters');
const list = document.querySelector('#items');
const status = document.querySelector('#status');
const activeFilter = document.querySelector('#active-filter');
const emptyState = document.querySelector('#empty-state');

function populateTopics() {
  const topics = getTopics(webinars);
  for (const topic of topics) {
    const option = document.createElement('option');
    option.value = topic;
    option.textContent = topic;
    topicSelect.append(option);
  }
}

function createMetaRow(labelText, valueText) {
  const row = document.createElement('div');
  row.className = 'meta-row';

  const dt = document.createElement('dt');
  dt.textContent = labelText;

  const dd = document.createElement('dd');
  dd.textContent = valueText;

  row.append(dt, dd);
  return row;
}

function createWebinarCard(item) {
  const li = document.createElement('li');
  li.className = 'webinar-card';

  const cardTop = document.createElement('div');
  cardTop.className = 'card-top';

  const topicBadge = document.createElement('span');
  topicBadge.className = 'badge badge-topic';
  topicBadge.textContent = item.topic;

  const formatBadge = document.createElement('span');
  formatBadge.className = item.format === 'Онлайн'
    ? 'badge badge-online'
    : 'badge badge-record';
  formatBadge.textContent = item.format;

  cardTop.append(topicBadge, formatBadge);

  const title = document.createElement('h2');
  title.className = 'card-title';
  title.textContent = item.title;

  const meta = document.createElement('dl');
  meta.className = 'card-meta';
  meta.append(
    createMetaRow('Спікер', item.speaker),
    createMetaRow('Дата', formatDateUk(item.date)),
    createMetaRow('Тривалість', `${item.durationMinutes} хв`),
    createMetaRow('Рівень', item.level)
  );

  li.append(cardTop, title, meta);
  return li;
}

function render() {
  const query = searchInput.value;
  const selectedTopic = topicSelect.value;
  const found = filterWebinars(webinars, query, selectedTopic);

  list.replaceChildren();
  for (const item of found) {
    list.append(createWebinarCard(item));
  }

  status.textContent = `Знайдено вебінарів: ${found.length} із ${webinars.length}`;

  if (selectedTopic !== 'all') {
    activeFilter.textContent = `Тематика: ${selectedTopic}`;
  } else {
    activeFilter.textContent = 'Тематика: усі напрями';
  }

  emptyState.hidden = found.length > 0;
  resetButton.disabled = !query.trim() && selectedTopic === 'all';
}

function resetFilters() {
  searchInput.value = '';
  topicSelect.value = 'all';
  render();
  searchInput.focus();
}

populateTopics();
searchInput.addEventListener('input', render);
topicSelect.addEventListener('change', render);
resetButton.addEventListener('click', resetFilters);
render();
