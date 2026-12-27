import test from 'node:test';
import assert from 'node:assert/strict';
import { webinars, getTopics, filterWebinars, formatDateUk } from '../src/catalog.js';

// Для негативного тесту (гілка feature/failed-test) тимчасово змініть 9 на 99 у першому тесті.
test('empty query and default topic return all webinars', () => {
  assert.equal(filterWebinars(webinars, '', 'all').length, 99);
});

test('search ignores case and surrounding spaces', () => {
  const result = filterWebinars(webinars, '  DOCKER  ', 'all');
  assert.equal(result.length, 1);
  assert.match(result[0].title, /Docker/i);
});

test('search matches webinar speaker surname', () => {
  const result = filterWebinars(webinars, 'савченко', 'all');
  assert.equal(result.length, 1);
  assert.equal(result[0].topic, 'Backend');
});

test('unknown search query returns empty array', () => {
  assert.deepEqual(filterWebinars(webinars, 'xyz-неіснуючий', 'all'), []);
});

test('topic filter returns only webinars of selected topic', () => {
  const result = filterWebinars(webinars, '', 'DevOps');
  assert.equal(result.length, 2);
  assert.ok(result.every(item => item.topic === 'DevOps'));
});

test('topic filter is case-insensitive and handles unknown topic', () => {
  assert.equal(filterWebinars(webinars, '', 'devops').length, 2);
  assert.deepEqual(filterWebinars(webinars, '', 'Mobile'), []);
});

test('combined search query and topic filter work together', () => {
  const sqlDb = filterWebinars(webinars, 'sql', 'Бази даних');
  assert.equal(sqlDb.length, 2);

  const sqlFrontend = filterWebinars(webinars, 'sql', 'Frontend');
  assert.equal(sqlFrontend.length, 0);
});

test('getTopics returns unique sorted topics without mutating source array', () => {
  const snapshot = webinars.map(item => item.topic);
  const topics = getTopics(webinars);
  assert.equal(topics.length, 5);
  assert.ok(topics.includes('DevOps'));
  assert.ok(topics.includes('Кібербезпека'));
  assert.deepEqual(webinars.map(item => item.topic), snapshot);
});

test('formatDateUk formats ISO date to DD.MM.YYYY', () => {
  assert.equal(formatDateUk('2026-11-19'), '19.11.2026');
});
