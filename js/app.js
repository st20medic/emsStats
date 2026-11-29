/**
 * Statistics form, live preview wiring, localStorage, and download.
 */

import {
  CATEGORIES,
  DEFAULTS,
  LEGACY_STORAGE_KEY,
  MONTHS,
  PRIMARY_STATS,
  STORAGE_KEY,
} from './config.js';
import { GraphicRenderer } from './graphic-renderer.js';

const form = document.getElementById('stats-form');
const fieldsRoot = document.getElementById('stat-fields');
const monthSelect = document.getElementById('month');
const yearSelect = document.getElementById('year');
const canvas = document.getElementById('graphic-canvas');
const generateBtn = document.getElementById('generate-btn');
const downloadBtn = document.getElementById('download-btn');
const resetBtn = document.getElementById('reset-btn');
const statusEl = document.getElementById('status');

const renderer = new GraphicRenderer(canvas);

function populateDateFields() {
  MONTHS.forEach((name) => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    monthSelect.append(option);
  });

  const currentYear = new Date().getFullYear();
  for (let year = currentYear - 3; year <= currentYear + 2; year += 1) {
    const option = document.createElement('option');
    option.value = String(year);
    option.textContent = String(year);
    yearSelect.append(option);
  }
}

function createNumberField(spec) {
  const row = document.createElement('label');
  row.className = 'field-row';
  row.setAttribute('for', spec.key);

  const name = document.createElement('span');
  name.className = 'field-label';
  name.textContent = spec.label;

  const input = document.createElement('input');
  input.id = spec.key;
  input.name = spec.key;
  input.type = 'number';
  input.min = '0';
  input.step = '1';
  input.inputMode = 'numeric';
  input.required = true;
  input.value = '0';

  row.append(name, input);
  return row;
}

function buildStatFields() {
  for (const spec of [...PRIMARY_STATS, ...CATEGORIES]) {
    fieldsRoot.append(createNumberField(spec));
  }
}

/**
 * Blank → 0, negatives → 0, decimals truncated, invalid → 0.
 * Does not strip a leading minus into a positive value.
 */
function sanitizeNumber(value) {
  if (value === '' || value === null || value === undefined) return 0;
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.trunc(n);
}

function readForm() {
  const data = {
    month: monthSelect.value,
    year: parseInt(yearSelect.value, 10),
  };
  for (const spec of [...PRIMARY_STATS, ...CATEGORIES]) {
    const input = form.elements[spec.key];
    data[spec.key] = sanitizeNumber(input?.value);
  }
  return data;
}

function writeForm(data) {
  monthSelect.value = data.month;
  yearSelect.value = String(data.year);
  for (const spec of [...PRIMARY_STATS, ...CATEGORIES]) {
    const input = form.elements[spec.key];
    if (input) input.value = String(sanitizeNumber(data[spec.key]));
  }
}

function persist(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/**
 * Migrate once from the v1 10-category storage key.
 * Keeps month/year and primary stats; zeros all 12 categories.
 * Leaves the legacy key intact so the original record is preserved.
 */
function migrateFromLegacy() {
  try {
    const raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return null;
    const legacy = JSON.parse(raw);
    const next = DEFAULTS();
    if (legacy.month) next.month = legacy.month;
    if (legacy.year != null) next.year = sanitizeNumber(legacy.year) || next.year;
    next.totalCalls = sanitizeNumber(legacy.totalCalls);
    next.milesDriven = sanitizeNumber(legacy.milesDriven);
    persist(next);
    return next;
  } catch {
    return null;
  }
}

function restore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...DEFAULTS(), ...JSON.parse(raw) };
    }
    const migrated = migrateFromLegacy();
    if (migrated) return migrated;
    return DEFAULTS();
  } catch {
    return DEFAULTS();
  }
}

function setStatus(message) {
  statusEl.textContent = message;
}

function renderGraphic() {
  const data = readForm();
  persist(data);
  renderer.render(data);
}

function onNumericInput(event) {
  const input = event.target;
  if (input.type !== 'number') return;
  if (input.value === '') {
    renderGraphic();
    return;
  }
  const next = sanitizeNumber(input.value);
  if (String(next) !== input.value) input.value = String(next);
  renderGraphic();
}

async function init() {
  populateDateFields();
  buildStatFields();

  const hadV2 = Boolean(localStorage.getItem(STORAGE_KEY));
  const hadLegacy = Boolean(localStorage.getItem(LEGACY_STORAGE_KEY));
  writeForm(restore());
  setStatus('Loading graphic assets…');

  try {
    await renderer.init();
    renderGraphic();
    if (!hadV2 && hadLegacy) {
      setStatus(
        'Reporting categories updated. Month, year, Total Calls, and Miles Driven were kept. Re-enter the 12 category values using the new classifications.',
      );
    } else {
      setStatus('Preview updates as you type.');
    }
  } catch (err) {
    console.error(err);
    setStatus('Could not load fonts or images. Check the assets folder.');
  }

  form.addEventListener('input', onNumericInput);
  form.addEventListener('change', renderGraphic);

  generateBtn.addEventListener('click', (event) => {
    event.preventDefault();
    renderGraphic();
    setStatus('Graphic generated.');
  });

  downloadBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const data = readForm();
    persist(data);
    renderer.download(data);
    setStatus(`Downloading lincoln-ems-${String(data.month).toLowerCase()}-${data.year}-statistics.png`);
  });

  resetBtn.addEventListener('click', (event) => {
    event.preventDefault();
    localStorage.removeItem(STORAGE_KEY);
    writeForm(DEFAULTS());
    renderGraphic();
    setStatus('Form reset.');
  });
}

init();
