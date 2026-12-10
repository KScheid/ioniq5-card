// Builds dist/ioniq5-card.js from src/ioniq5-card.js by inlining the
// Material Design Icons paths the card uses (so it has no runtime dependencies).
//
//   npm install
//   npm run build

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import * as mdi from '@mdi/js';

const ICONS = [
  'mdiLightningBolt', 'mdiLock', 'mdiLockOpenVariant', 'mdiCarDoor', 'mdiCarBack', 'mdiFan',
  'mdiThermometer', 'mdiCarBattery', 'mdiCarTireAlert', 'mdiCounter', 'mdiHeartPulse',
  'mdiMapMarker', 'mdiHome', 'mdiRefresh', 'mdiEvPlugCcs1', 'mdiKeyAlert', 'mdiAlertCircle',
  'mdiSnowflake', 'mdiWiperWash', 'mdiCarBrakeAlert', 'mdiEvStation', 'mdiSteering',
  'mdiCarElectric', 'mdiBatteryCharging', 'mdiBattery', 'mdiPowerPlug', 'mdiCarDefrostFront',
  'mdiClockOutline', 'mdiCarWindshield', 'mdiCarKey', 'mdiCarOff',
];

const icons = {};
for (const name of ICONS) {
  if (!mdi[name]) throw new Error(`Unknown MDI icon: ${name}`);
  const key = name.replace(/^mdi/, '').replace(/^./, (c) => c.toLowerCase());
  icons[key] = mdi[name];
}

const src = await readFile(new URL('../src/ioniq5-card.js', import.meta.url), 'utf8');
if (!src.includes('__ICONS__')) throw new Error('src/ioniq5-card.js is missing the __ICONS__ placeholder');

// The paintable Ioniq 5 picture and its paint map (see scripts/paintmap.py) are inlined as data
// URIs, so they work offline and need no extra files in /config/www.
const dataUri = async (file) =>
  'data:image/webp;base64,' + (await readFile(new URL(`../assets/${file}`, import.meta.url))).toString('base64');
for (const ph of ['__ICONS__', '__IONIQ5_IMG__', '__IONIQ5_PAINT__']) {
  if (!src.includes(ph)) throw new Error(`src/ioniq5-card.js is missing the ${ph} placeholder`);
}

const banner = '/* Ioniq 5 Card — built file, edit src/ioniq5-card.js instead. Icons: Material Design Icons (Apache-2.0). */\n';
const out = banner + src
  .replace('__ICONS__', JSON.stringify(icons))
  .replace('__IONIQ5_IMG__', JSON.stringify(await dataUri('ioniq5.webp')))
  .replace('__IONIQ5_PAINT__', JSON.stringify(await dataUri('ioniq5-paint.webp')));

await mkdir(new URL('../dist/', import.meta.url), { recursive: true });
await writeFile(new URL('../dist/ioniq5-card.js', import.meta.url), out);
console.log(`dist/ioniq5-card.js written (${(out.length / 1024).toFixed(1)} KB, ${ICONS.length} icons)`);
