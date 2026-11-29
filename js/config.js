/**
 * Lincoln EMS Monthly Statistics — shared configuration
 *
 * Add, remove, rename, or reorder category cards here. The form fields
 * and the generated graphic both read from this array.
 */

export const CANVAS_SIZE = 1080;

export const ASSETS = {
  background: 'assets/images/wv-mountains.jpg',
  logo: 'assets/images/lincoln-ems-logo.png',
  logoWhite: 'assets/images/lincoln-ems-logo-white.png',
  wvHeart: 'assets/images/west-virginia-heart.png',
};

export const COLORS = {
  navy: '#0A2342',
  navyDeep: '#06172C',
  navyMid: '#12315C',
  emsBlue: '#1E4F8F',
  banner: '#0E2F5C',
  red: '#D32F2F',
  redDeep: '#C62828',
  white: '#FFFFFF',
  card: '#F7F9FC',
  textNavy: '#0A2342',
  muted: '#3D5270',
};

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Primary headline statistics (not part of the category grid). */
export const PRIMARY_STATS = [
  {
    key: 'totalCalls',
    label: 'Total Calls',
    graphicLabel: 'TOTAL 911 CALLS',
    icon: 'phone',
    tone: 'red',
  },
  {
    key: 'milesDriven',
    label: 'Miles Driven',
    graphicLabel: 'MILES DRIVEN',
    icon: 'highway',
    tone: 'navy',
  },
];

/**
 * Individual call-type categories (12-card grid).
 * icon: key in js/icons.js
 * iconColor: accent used on the category card
 */
export const CATEGORIES = [
  { key: 'chestPain', label: 'Chest Pain', icon: 'heart', iconColor: '#D32F2F' },
  { key: 'shortnessOfBreath', label: 'Breathing Problems', icon: 'lungs', iconColor: '#1E4F8F' },
  { key: 'trauma', label: 'Trauma / Injuries', icon: 'bandage', iconColor: '#D32F2F' },
  { key: 'motorVehicleAtvAccidents', label: 'Motor Vehicle / ATV Accidents', icon: 'collision', iconColor: '#1E4F8F' },
  { key: 'strokeNeurological', label: 'Stroke / Neurological', icon: 'brain', iconColor: '#1E4F8F' },
  { key: 'cardiacArrest', label: 'Cardiac Arrests', icon: 'heartPulse', iconColor: '#D32F2F' },
  { key: 'diabetic', label: 'Diabetic Emergencies', icon: 'droplet', iconColor: '#D32F2F' },
  { key: 'overdoses', label: 'Overdoses', icon: 'pill', iconColor: '#1E4F8F' },
  { key: 'behavioralHealth', label: 'Behavioral Health', icon: 'mentalHealth', iconColor: '#1E4F8F' },
  { key: 'publicAssists', label: 'Public Assists', icon: 'publicAssist', iconColor: '#1E4F8F' },
  { key: 'other', label: 'Other Medical', icon: 'medicalBag', iconColor: '#D32F2F' },
  { key: 'otherEmsResponses', label: 'Other EMS Responses', icon: 'starOfLife', iconColor: '#1E4F8F' },
];

/** Current localStorage key. v1 was `lems-monthly-stats` (10 categories). */
export const STORAGE_KEY = 'lems-monthly-stats-v2';
export const LEGACY_STORAGE_KEY = 'lems-monthly-stats';

export const DEFAULTS = () => {
  const now = new Date();
  const values = {
    month: MONTHS[now.getMonth()],
    year: now.getFullYear(),
  };
  for (const field of [...PRIMARY_STATS, ...CATEGORIES]) {
    values[field.key] = 0;
  }
  return values;
};
