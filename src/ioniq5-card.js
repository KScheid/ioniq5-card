/*
 * Ioniq 5 Card — a compact, Bubble Card–style status card for Hyundai / Kia EVs in
 * Home Assistant. Works with either integration:
 *   - Hyundai / Kia Connect (kia_uvo)                    — most regions
 *   - Kia / Hyundai / Genesis US (ha_kia_hyundai)       — US-registered cars
 *
 *   type: custom:ioniq5-card
 *
 * Every option is optional. Entities are discovered automatically; anything your
 * account does not expose is simply hidden.
 */

const IONIQ5_CARD_VERSION = '1.3.1';

const ICONS = __ICONS__;

const KIA_UVO = 'kia_uvo';
const US = 'ha_kia_hyundai';
const PLATFORMS = [KIA_UVO, US];

/*
 * slot: [domain, kia_uvo translation_key, kia_uvo entity-id suffix, ha_kia_hyundai entity-id suffix]
 * ha_kia_hyundai has no translation keys; its entity IDs are "<car name> <entity name>", slugified.
 * null means that integration doesn't provide the entity.
 */
const SLOTS = {
  battery:         ['sensor', 'ev_battery_percentage', 'ev_battery_level', 'ev_battery'],
  range:           ['sensor', 'ev_driving_range', 'ev_range', 'range_by_ev'],
  total_range:     ['sensor', 'total_driving_range', 'total_driving_range', 'range_total'],
  charging:        ['binary_sensor', 'ev_battery_is_charging', 'ev_battery_charge', 'charging'],
  plugged:         ['binary_sensor', 'ev_battery_is_plugged_in', 'ev_battery_plug', 'plugged_in'],
  charge_time:     ['sensor', 'ev_estimated_current_charge_duration', 'estimated_charge_duration', 'estimated_current_charge_duration'],
  charge_power:    ['sensor', 'ev_charging_power', 'ev_charging_power', null],
  limit_ac:        ['number', 'ev_charge_limits_ac', 'ac_charging_limit', 'ac_charging_limit'],
  limit_dc:        ['number', 'ev_charge_limits_dc', 'dc_charging_limit', 'dc_charging_limit'],
  lock:            ['lock', 'door_lock', 'door_lock', 'door_lock'],
  unlocked:        ['binary_sensor', 'is_locked', 'locked', 'locked'],
  climate_on:      ['binary_sensor', 'air_control_is_on', 'air_conditioner', 'hvac'],
  set_temp:        ['sensor', 'air_temperature', 'set_temperature', 'set_temperature'],
  defrost:         ['binary_sensor', 'defrost_is_on', 'defrost', 'defroster'],
  engine:          ['binary_sensor', 'engine_is_running', 'engine', 'engine'],
  aux_battery:     ['sensor', 'car_battery_percentage', 'car_battery_level', '12v_battery'],
  aux_fault:       ['binary_sensor', 'battery_auxiliary_fail_warning_is_on', '12v_battery_fault', null],
  outside_temp:    ['sensor', 'outside_temperature', 'outside_temperature', null],
  odometer:        ['sensor', 'odometer', 'odometer', 'odometer'],
  soh:             ['sensor', 'ev_battery_soh_percentage', 'ev_battery_state_of_health', null],
  tires:           ['binary_sensor', 'tire_pressure_all_warning_is_on', 'tire_pressure_all', 'tire_pressure_all'],
  smart_key:       ['binary_sensor', 'smart_key_battery_warning_is_on', 'smart_key_battery_warning', null],
  washer:          ['binary_sensor', 'washer_fluid_warning_is_on', 'washer_fluid_warning', null],
  brake_fluid:     ['binary_sensor', 'brake_fluid_warning_is_on', 'brake_fluid_warning', null],
  location:        ['device_tracker', 'location', 'location', 'location'],
  geocode:         ['sensor', 'geocode_name', 'geocoded_location', null],
  updated:         ['sensor', 'last_updated_at', 'last_updated_at', 'last_synced_to_cloud'],
  door_fl:         ['binary_sensor', 'front_left_door_is_open', 'front_left_door', 'door_front_left'],
  door_fr:         ['binary_sensor', 'front_right_door_is_open', 'front_right_door', 'door_front_right'],
  door_rl:         ['binary_sensor', 'back_left_door_is_open', 'back_left_door', 'door_rear_left'],
  door_rr:         ['binary_sensor', 'back_right_door_is_open', 'back_right_door', 'door_rear_right'],
  trunk:           ['binary_sensor', 'trunk_is_open', 'trunk', 'trunk'],
  hood:            ['binary_sensor', 'hood_is_open', 'hood', 'hood'],
  sunroof:         ['binary_sensor', 'sunroof_is_open', 'sunroof', null],
  charge_port:     ['binary_sensor', 'ev_charge_port_door_is_open', 'ev_charge_port', null],
  win_fl:          ['binary_sensor', 'front_left_window_is_open', 'front_left_window', null],
  win_fr:          ['binary_sensor', 'front_right_window_is_open', 'front_right_window', null],
  win_rl:          ['binary_sensor', 'back_left_window_is_open', 'back_left_window', null],
  win_rr:          ['binary_sensor', 'back_right_window_is_open', 'back_right_window', null],
  /* ha_kia_hyundai only: remote start/stop buttons and its "API Action In Progress" sensor */
  remote_start:    ['button', null, null, 'remote_start'],
  remote_stop:     ['button', null, null, 'remote_stop'],
  api_action:      ['sensor', null, null, 'api_action_in_progress'],
};

/* Built-in Ioniq 5 picture and its paint map: R = paint shading, G = how much of the pixel is paint */
const IONIQ5_IMG = __IONIQ5_IMG__;
const IONIQ5_PAINT = __IONIQ5_PAINT__;
const IONIQ5_LAMPS = { head: '95.3% 50.9% 5%', tail: '4.3% 41.4%', port: '8.4% 43.1%' };

/*
 * Factory Ioniq 5 paints (US, 2022–2027, including Ioniq 5 N): [name, approximate hex, matte].
 * The hex values are eyeballed approximations, not official paint codes.
 */
const PAINTS = {
  atlas_white:       ['Atlas White', '#f1f2f0'],
  cyber_gray:        ['Cyber Gray Metallic', '#6e7377'],
  phantom_black:     ['Phantom Black Pearl', '#1c1d20'],
  abyss_black:       ['Abyss Black Pearl', '#1a1c22'],
  shooting_star:     ['Shooting Star (matte gray)', '#7f8486', true],
  lucid_blue:        ['Lucid Blue Pearl', '#a9c0cf'],
  digital_teal:      ['Digital Teal Pearl', '#4e6b69'],
  gravity_gold:      ['Gravity Gold Matte', '#8a7f5c', true],
  mystic_olive:      ['Mystic Olive Green', '#5f6650'],
  ecotronic_gray:    ['Ecotronic Gray Matte', '#7d8389', true],
  ultimate_red:      ['Ultimate Red Metallic', '#8e1c22'],
  cosmic_blue:       ['Cosmic Blue', '#2d3e5c'],
  sage_silver:       ['Sage Silver Matte', '#a2a89e', true],
  performance_blue:  ['Performance Blue Matte (N)', '#4d7fb5', true],
  soultronic_orange: ['Soultronic Orange (N)', '#d9612b'],
};

/* A preset key or name ("Gravity Gold Matte", "gravity_gold") or a hex colour → { hex, matte } */
function paintSpec(v) {
  if (!v) return null;
  const raw = String(v).trim();
  const key = raw.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')
    .replace(/_(matte|pearl|metallic|n)$/, '').replace(/_(matte|pearl|metallic)$/, '');
  if (PAINTS[key]) return { hex: PAINTS[key][1], matte: !!PAINTS[key][2] };
  const m = raw.match(/^#?([0-9a-f]{6}|[0-9a-f]{3})$/i);
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  return { hex: `#${h.toLowerCase()}`, matte: false };
}

const loadImg = (src) => new Promise((res, rej) => {
  const i = new Image();
  i.onload = () => res(i);
  i.onerror = rej;
  i.src = src;
});
let paintSources = null;
const paintCache = new Map();

/* Repaint the built-in picture. Returns a promise of an image URL; cached per colour. */
function paintedIoniq5(spec) {
  const key = spec.hex + (spec.matte ? 'm' : '');
  if (paintCache.has(key)) return paintCache.get(key);
  if (!paintSources) {
    paintSources = Promise.all([loadImg(IONIQ5_IMG), loadImg(IONIQ5_PAINT)]).then(([base, map]) => {
      const w = base.naturalWidth, h = base.naturalHeight;
      const cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(base, 0, 0);
      const px = ctx.getImageData(0, 0, w, h);
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(map, 0, 0);
      return { w, h, px, map: ctx.getImageData(0, 0, w, h).data };
    });
  }
  const job = paintSources.then(({ w, h, px, map }) => {
    const out = new ImageData(new Uint8ClampedArray(px.data), w, h);
    const d = out.data;
    const t = [1, 3, 5].map((i) => parseInt(spec.hex.substr(i, 2), 16) / 255);
    const tl = 0.299 * t[0] + 0.587 * t[1] + 0.114 * t[2];
    const BASE = 0.82;                      // typical paint brightness in the source picture
    const hi = spec.matte ? 0.35 : 0.6;     // how far real highlights go toward white; less on matte
    for (let i = 0; i < d.length; i += 4) {
      const m = map[i + 1] / 255;
      if (!m) continue;
      const s = map[i] / 255 - BASE;
      for (let c = 0; c < 3; c++) {
        // shadows darken the colour (plus a little, so dark paints keep their shape);
        // highlights lift it toward white
        // (the curve keeps the brighter upper panels close to the chosen colour; only real highlights whiten)
        const v = s < 0 ? t[c] * (1 + s / BASE * 1.1) + s * 0.25 * (1 - tl) : t[c] + (1 - t[c]) * Math.pow(s / (1 - BASE), 1.6) * hi;
        d[i + c] = d[i + c] * (1 - m) + Math.min(1, Math.max(0, v)) * 255 * m;
      }
    }
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    cv.getContext('2d').putImageData(out, 0, 0);
    return cv.toDataURL('image/webp', 0.92);  // browsers without WebP encoding return PNG
  });
  job.catch(() => paintCache.delete(key));
  paintCache.set(key, job);
  return job;
}

/* How long the "Tap to start" confirmation waits, and how long we show "Starting…" at most */
const CONFIRM_MS = 4000;
const PENDING_MS = 120000;

const OPENINGS = {
  door_fl: 'Driver door', door_fr: 'Passenger door', door_rl: 'Rear door', door_rr: 'Rear door',
  trunk: 'Liftgate', hood: 'Hood', sunroof: 'Sunroof',
  win_fl: 'Window', win_fr: 'Window', win_rl: 'Window', win_rr: 'Window',
};

const DEFAULT_CHIPS = ['alerts', 'remote', 'lock', 'climate', 'aux_battery', 'location', 'outside_temp', 'odometer', 'soh', 'updated'];

/* An original, stylised crossover — or use `image: ioniq5` (paintable) or a picture of your own */
const CAR_SVG = `
<svg viewBox="0 20 400 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="ev-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset=".55" stop-color="#f5f3ef"/>
      <stop offset="1" stop-color="#d9d5ce"/>
    </linearGradient>
    <linearGradient id="ev-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3b4149"/>
      <stop offset=".5" stop-color="#1f2328"/>
      <stop offset="1" stop-color="#2c3138"/>
    </linearGradient>
    <linearGradient id="ev-rim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e6e8ea"/>
      <stop offset="1" stop-color="#9ba0a6"/>
    </linearGradient>
    <linearGradient id="ev-beam" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="#fff4dc" stop-opacity=".55"/>
      <stop offset="1" stop-color="#fff4dc" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="ev-pool-red" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ff3b2f" stop-opacity=".45"/>
      <stop offset="1" stop-color="#ff3b2f" stop-opacity="0"/>
    </radialGradient>
    <filter id="ev-bloom" x="-50%" y="-200%" width="200%" height="500%">
      <feGaussianBlur stdDeviation="3.2"/>
    </filter>
    <radialGradient id="ev-shadow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#000" stop-opacity=".4"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <g id="ev-wheel">
      <circle r="31" fill="#1b1c1e"/>
      <circle r="28.6" fill="none" stroke="#2d2e31" stroke-width="2"/>
      <circle r="21.5" fill="url(#ev-rim)"/>
      <g fill="#7b8188">
        <path d="M0-19 L3.8-5 L-3.8-5Z"/>
        <path d="M0-19 L3.8-5 L-3.8-5Z" transform="rotate(72)"/>
        <path d="M0-19 L3.8-5 L-3.8-5Z" transform="rotate(144)"/>
        <path d="M0-19 L3.8-5 L-3.8-5Z" transform="rotate(216)"/>
        <path d="M0-19 L3.8-5 L-3.8-5Z" transform="rotate(288)"/>
      </g>
      <circle r="21.5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>
      <circle r="4.8" fill="#2b2c2f"/>
    </g>
  </defs>
  <ellipse cx="202" cy="161" rx="188" ry="9" fill="url(#ev-shadow)"/>
  <path d="M34 128 C28 126 26 116 27 106 C28 98 34 93 44 91 L122 80 C132 78 140 74 148 68 L176 48
           C181 44.5 187 43 194 43 L330 41 C342 41 350 44 355 51 L372 78 C377 86 379 100 377 114
           C376 122 371 127 362 128 L340 128 A40 40 0 0 0 260 128 L138 128 A40 40 0 0 0 58 128
           L44 128 C39 128 36 128.5 34 128 Z"
        fill="url(#ev-body)" stroke="#000" stroke-opacity=".10" stroke-width="1"/>
  <path d="M156 70 L178 50.5 C183 47 188 46.5 195 46.5 L327 44.5 C337 44.5 343 47 347 53 L360 74
           C361.5 76.5 360 78 357 78 L160 78 C155 78 153 73 156 70 Z" fill="url(#ev-glass)"/>
  <path d="M186 50 L236 49 L216 77 L170 77 Z" fill="#fff" opacity=".07"/>
  <rect x="246" y="45.5" width="7" height="32.5" fill="#15171a"/>
  <rect x="314" y="44.5" width="6" height="33.5" fill="#15171a"/>
  <path d="M155 72 L170 69.5 C172 69.2 173.5 70.5 173.5 72.5 L173 76 L157 77.5 C155 77.6 154 76 154.5 74 Z" fill="#1d1f22"/>
  <path d="M50 100 L372 94" stroke="#000" stroke-opacity=".07" stroke-width="1.2" fill="none"/>
  <path d="M155 79 C151 96 150 110 152 122" stroke="#000" stroke-opacity=".14" fill="none"/>
  <path d="M249 79 L251 122" stroke="#000" stroke-opacity=".14" fill="none"/>
  <path d="M318 79 C318 86 319 90 321 93" stroke="#000" stroke-opacity=".14" fill="none"/>
  <rect x="192" y="86" width="18" height="3" rx="1.5" fill="#000" opacity=".16"/>
  <rect x="274" y="85.5" width="18" height="3" rx="1.5" fill="#000" opacity=".16"/>
  <path d="M138 128 L260 128 L260 120.5 L138 122.5 Z" fill="#2a2b2e"/>
  <path d="M56 128 A42 42 0 0 1 140 128" stroke="#2a2b2e" stroke-width="5" fill="none"/>
  <path d="M258 128 A42 42 0 0 1 342 128" stroke="#2a2b2e" stroke-width="5" fill="none"/>
  <path d="M29 116 C30 122 33 126 40 127.5 L58 128 L58 121 L31 118 Z" fill="#2a2b2e"/>
  <path d="M342 128 L362 128 C371 127 376 122 377 114 L342 120.5 Z" fill="#2a2b2e"/>
  <path d="M30 99 L58 94.5" stroke="#fffdf6" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M30 101.4 L58 96.9" stroke="#000" stroke-opacity=".16" stroke-width=".8" stroke-linecap="round"/>
  <path d="M366 70 L375 86" stroke="#8f2f28" stroke-width="3.2" stroke-linecap="round"/>
  <g class="lamp lamp-head">
    <path d="M30 95 L0 86 L0 116 L30 103 Z" fill="url(#ev-beam)"/>
    <path d="M30 99 L58 94.5" stroke="#fff3d6" stroke-width="7" stroke-linecap="round" filter="url(#ev-bloom)"/>
    <path d="M30 99 L58 94.5" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
  </g>
  <g class="lamp lamp-tail">
    <ellipse cx="380" cy="80" rx="20" ry="16" fill="url(#ev-pool-red)"/>
    <path d="M366 70 L375 86" stroke="#ff3b2f" stroke-width="7" stroke-linecap="round" filter="url(#ev-bloom)"/>
    <path d="M366 70 L375 86" stroke="#ff5a48" stroke-width="3.2" stroke-linecap="round"/>
  </g>
  <use href="#ev-wheel" x="98" y="130"/>
  <use href="#ev-wheel" x="300" y="130"/>
</svg>`;

const css = String.raw;

const STYLES = css`
  :host {
    --ev-accent: #e8964a;
    --ev-low: #e0604c;
    --ev-warn: #e0604c;
    --ev-ok: #6fae7c;
    --ev-radius: var(--bubble-border-radius, 32px);
    --ev-bg: var(--bubble-main-background-color, var(--background-color-2, var(--secondary-background-color, #eceae6)));
    --ev-surface: var(--bubble-secondary-background-color, var(--card-background-color, var(--ha-card-background, #fff)));
    --ev-text: var(--primary-text-color, #1c1b1a);
    display: block;
  }
  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  ha-card, .card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 8px;
    border-radius: var(--ev-radius);
    background: color-mix(in srgb, var(--ev-bg) 95%, var(--ev-accent));
    border: var(--bubble-border, none);
    box-shadow: var(--bubble-box-shadow, none);
    color: var(--ev-text);
    overflow: hidden;
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, inherit));
    user-select: none;
    -webkit-user-select: none;
  }

  /* hero */
  .hero {
    position: relative;
    display: flex;
    align-items: stretch;
    min-height: 104px;
    cursor: pointer;
    border-radius: calc(var(--ev-radius) - 8px);
  }
  .hero-text {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    padding: 6px 0 4px 12px;
    min-width: 0;
    /* narrow fixed column sized for the range; a longer status line spills over the car */
    flex: 0 0 var(--ev-text-width, 108px);
  }
  .name {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: .08em;
    text-transform: uppercase;
    opacity: .55;
    white-space: nowrap;
  }
  .range { display: flex; align-items: baseline; gap: 4px; line-height: 1; margin-top: 6px; }
  .range-val {
    font-size: 38px;
    font-weight: 300;
    letter-spacing: -.03em;
    font-variant-numeric: tabular-nums;
  }
  .range-unit { font-size: 14px; font-weight: 500; opacity: .6; }
  .status {
    display: flex; align-items: center; gap: 6px;
    margin-top: 3px;
    font-size: 12px; font-weight: 500;
    white-space: nowrap;
  }
  .status-text {
    opacity: .75;
    text-shadow: 0 0 4px var(--ev-bg), 0 0 8px var(--ev-bg), 0 0 12px var(--ev-bg);
  }
  .status { width: max-content; }
  .dot {
    position: relative;
    width: 8px; height: 8px; border-radius: 50%;
    background: color-mix(in srgb, var(--ev-text) 35%, transparent);
    flex: none;
  }
  .state-charging .dot, .state-plugged .dot, .state-climate .dot, .state-ready .dot { background: var(--ev-accent); }
  .state-charging .dot::after {
    content: ''; position: absolute; inset: -4px; border-radius: 50%;
    border: 2px solid var(--ev-accent);
    animation: ping 1.8s cubic-bezier(0, 0, .2, 1) infinite;
  }

  .car-wrap {
    position: relative;
    /* fixed share of the card, so the car never resizes with the status text */
    flex: 1 1 auto;
    min-width: 0;
    margin: -2px -4px -4px 4px;
  }
  .car {
    position: absolute; inset: 0;
    display: flex; align-items: flex-end; justify-content: flex-end;
  }
  .car-box { position: relative; width: 95%; max-width: 285px; }
  .car-box svg, .car-box img {
    display: block; width: 100%; height: auto;
    filter: drop-shadow(0 6px 10px rgba(60, 40, 20, .12));
  }
  /* headlight wash across the text, dark mode only */
  .hero-beam {
    position: absolute; inset: -8px 0 -8px -8px;
    z-index: 1; pointer-events: none;
    filter: blur(7px);
    mix-blend-mode: screen;
    opacity: 0;
    transition: opacity .6s ease;
  }
  .hero-beam i {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 95% 85% at var(--hx, 80%) var(--hy, 60%),
      rgba(255, 240, 212, .30), rgba(255, 238, 206, .12) 45%, rgba(255, 236, 200, 0) 80%);
    clip-path: polygon(var(--hx, 80%) calc(var(--hy, 60%) - 2px), 0 calc(var(--hy, 60%) - 78px),
      0 calc(var(--hy, 60%) + 60px), var(--hx, 80%) calc(var(--hy, 60%) + 3px));
  }
  .dark .hero-beam { opacity: 1; animation: lamp-on 1.3s ease-out both; }
  .hero-text .name, .hero-text .range, .hero-text .status-text { transition: text-shadow .8s ease, color .8s ease; }
  .dark .hero-text .range {
    color: #fff6e8;
    text-shadow: -3px -1px 2px rgba(0, 0, 0, .55), -9px -2px 8px rgba(0, 0, 0, .35);
  }
  .dark .hero-text .name { text-shadow: -2px -1px 2px rgba(0, 0, 0, .5), -6px -2px 6px rgba(0, 0, 0, .3); }
  .dark .hero-text .status-text { text-shadow: -2px -1px 2px rgba(0, 0, 0, .5), -6px -2px 6px rgba(0, 0, 0, .3), 0 0 8px var(--ev-bg), 0 0 14px var(--ev-bg); }

  /* car on the left, text on the right */
  .car-left .hero { flex-direction: row-reverse; }
  .car-left .hero-text { margin-top: -4px; padding: 0 12px 4px 0; align-items: flex-end; text-align: right; }
  .car-left .car-wrap { margin: -4px 4px -4px 2px; }
  .car-left { padding-top: 6px; }
  .car-left .hero { min-height: 98px; }
  .car-left .car { justify-content: flex-start; }
  .car-left .hero-beam { inset: -8px -8px -8px 0; }
  .car-left .hero-beam i {
    clip-path: polygon(var(--hx, 20%) calc(var(--hy, 60%) - 2px), 100% calc(var(--hy, 60%) - 78px),
      100% calc(var(--hy, 60%) + 60px), var(--hx, 20%) calc(var(--hy, 60%) + 3px));
  }
  .car-left.dark .hero-text .range { text-shadow: 3px -1px 2px rgba(0, 0, 0, .55), 9px -2px 8px rgba(0, 0, 0, .35); }
  .car-left.dark .hero-text .name { text-shadow: 2px -1px 2px rgba(0, 0, 0, .5), 6px -2px 6px rgba(0, 0, 0, .3); }
  .car-left.dark .hero-text .status-text { text-shadow: 2px -1px 2px rgba(0, 0, 0, .5), 6px -2px 6px rgba(0, 0, 0, .3), 0 0 8px var(--ev-bg), 0 0 14px var(--ev-bg); }

  .glow {
    position: absolute;
    left: 6%; right: 2%; bottom: -10%; height: 70%;
    background: radial-gradient(50% 50% at 50% 60%, color-mix(in srgb, var(--ev-accent) 55%, transparent), transparent 70%);
    opacity: 0;
    transition: opacity 1.2s ease;
    pointer-events: none;
  }
  .plugged .glow { opacity: .35; }
  .state-charging .glow { opacity: .8; animation: breathe 3.2s ease-in-out infinite; }
  /* a small, soft light on the charge-port door */
  .port {
    position: absolute;
    width: 6px; height: 6px; margin: -3px 0 0 -3px;
    border-radius: 50%;
    background: radial-gradient(circle, color-mix(in srgb, var(--ev-accent) 60%, #fff) 0%, var(--ev-accent) 55%, transparent 100%);
    box-shadow: 0 0 6px 1px color-mix(in srgb, var(--ev-accent) 45%, transparent);
    opacity: 0; transform: scale(.4);
    transition: opacity .6s ease, transform .6s ease;
    pointer-events: none;
  }
  .plugged .port { opacity: .75; transform: scale(1); }
  .state-charging .port { opacity: .95; }
  .car-box svg { overflow: visible; }
  .lamp { opacity: 0; transition: opacity .6s ease; }
  .lamp-dot {
    position: absolute;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  .lamp-dot.head {
    width: var(--w, 8%); aspect-ratio: 3.6;
    border-radius: 50%;
    background: radial-gradient(closest-side, #fff 0%, #fdfaf2 45%, rgba(255, 243, 214, .55) 72%, transparent 100%);
    box-shadow: 0 0 10px 3px rgba(255, 243, 214, .6), 0 0 24px 8px rgba(255, 243, 214, .22);
  }
  .lamp-dot.tail {
    width: var(--w, 2.4%); aspect-ratio: .5;
    border-radius: 40%;
    background: radial-gradient(closest-side, #ffd6cf 0%, #ff4b3a 45%, rgba(255, 40, 28, .45) 75%, transparent 100%);
    box-shadow: 0 0 9px 3px rgba(255, 50, 36, .65), 0 0 22px 8px rgba(255, 40, 28, .25);
  }
  .beam {
    position: absolute; top: 50%; width: 520%; aspect-ratio: 2.4;
    background: linear-gradient(90deg, rgba(255, 244, 220, .5), rgba(255, 244, 220, 0) 85%);
    clip-path: polygon(0 42%, 100% 0, 100% 100%, 0 58%);
    filter: blur(3px);
  }
  .to-right .beam { left: 60%; transform: translateY(-40%); }
  .to-left .beam { right: 60%; transform: translateY(-40%) scaleX(-1); }
  .car-box.has-img::before {
    content: ''; position: absolute; left: 3%; right: 3%; bottom: -3%; height: 12%;
    background: radial-gradient(closest-side, rgba(0, 0, 0, .4), transparent);
  }
  .car-box img { transition: filter 1s ease; }
  .dark .car-box img { filter: drop-shadow(0 6px 10px rgba(0, 0, 0, .25)) brightness(.84); }
  /* a painted car is rarely glaring white, so dim it less or the colour turns muddy */
  .dark .car-box.painted img { filter: drop-shadow(0 6px 10px rgba(0, 0, 0, .25)) brightness(.95); }
  .dark .lamp { opacity: 1; animation: lamp-on 1.1s ease-out both; }
  .dark .lamp-tail, .dark .lamp-dot.tail { animation-delay: .25s; }
  .state-charging .port::after {
    content: ''; position: absolute; inset: -4px; border-radius: 50%;
    border: 1px solid color-mix(in srgb, var(--ev-accent) 70%, transparent);
    animation: ping 1.8s cubic-bezier(0, 0, .2, 1) infinite;
  }

  /* battery pill — the Bubble slider look */
  .pill {
    position: relative;
    display: flex; align-items: center;
    height: 50px;
    border-radius: 25px;
    background: var(--ev-surface);
    overflow: hidden;
    cursor: pointer;
  }
  .fill {
    position: absolute; inset: 0 auto 0 0;
    width: 50px;
    background: linear-gradient(90deg,
      color-mix(in srgb, var(--ev-fill, var(--ev-accent)) 42%, transparent),
      color-mix(in srgb, var(--ev-fill, var(--ev-accent)) 78%, transparent));
    border-radius: 0 25px 25px 0;
    transition: width 1.4s cubic-bezier(.2, .8, .2, 1), background .6s ease;
    overflow: hidden;
  }
  .low .fill { --ev-fill: var(--ev-low); }
  .shimmer {
    position: absolute; inset: 0;
    background: linear-gradient(100deg, transparent 0%, transparent 35%,
      rgba(255, 255, 255, .55) 50%, transparent 65%, transparent 100%);
    background-size: 220% 100%;
    opacity: 0;
    mix-blend-mode: soft-light;
  }
  .state-charging .shimmer { opacity: 1; animation: sweep 2.4s linear infinite; }
  .fill::after {
    content: ''; position: absolute; top: 8px; bottom: 8px; right: 3px; width: 3px;
    border-radius: 2px;
    background: #fff;
    opacity: 0;
  }
  .state-charging .fill::after { animation: edge 1.6s ease-in-out infinite; }
  .limit {
    position: absolute; top: 12px; bottom: 12px; width: 2px; margin-left: -1px;
    border-radius: 1px;
    background: var(--ev-text);
    opacity: 0;
    transition: left 1s ease, opacity .4s ease;
  }
  .has-limit .limit { opacity: .22; }
  .state-charging.has-eta .limit { opacity: 0; }

  .icon-wrap {
    position: relative; z-index: 1;
    display: flex; align-items: center; justify-content: center;
    width: 38px; height: 38px; margin: 6px; flex: none;
    border-radius: 50%;
    background: var(--ev-surface);
  }
  .state-charging .icon-wrap { animation: halo 2.4s ease-out infinite; }
  .bat { width: 22px; height: 22px; overflow: visible; }
  .bat .shell { fill: none; stroke: var(--ev-text); stroke-opacity: .7; stroke-width: 1.6; }
  .bat .cap { fill: var(--ev-text); opacity: .7; }
  .bat .level { fill: var(--ev-accent); transition: y 1.2s ease, height 1.2s ease; }
  .low .bat .level { fill: var(--ev-low); }
  .bat .bolt { fill: var(--ev-text); opacity: 0; transition: opacity .4s ease; }
  .state-charging .bat .bolt { opacity: 1; }
  .state-charging .bat .level { animation: level-pulse 2.4s ease-in-out infinite; }

  .pill-text {
    position: relative; z-index: 1;
    display: flex; flex-direction: column; justify-content: center;
    min-width: 0; flex: 1 1 auto;
    margin-inline: 4px 8px;
    line-height: 18px;
  }
  .pct { font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .pct small { font-size: 12px; font-weight: 600; opacity: .7; margin-left: 1px; }
  .sub { font-size: 12px; opacity: .72; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .pill-right {
    position: relative; z-index: 1;
    display: none; flex-direction: column; align-items: flex-end; justify-content: center;
    margin-right: 16px; line-height: 16px; white-space: nowrap;
  }
  .state-charging .pill-right.has { display: flex; }
  .pill-right b { font-size: 14px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .pill-right span { font-size: 11px; opacity: .65; }

  /* chips — Bubble sub-buttons */
  .chips-scroll {
    position: relative;
    margin: 0 -8px;
    padding: 0 8px;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 8px, #000 calc(100% - 22px), transparent);
            mask-image: linear-gradient(90deg, transparent 0, #000 8px, #000 calc(100% - 22px), transparent);
  }
  .chips-scroll::-webkit-scrollbar { display: none; }
  .chips-scroll.empty { display: none; }
  .chips { display: flex; gap: 6px; width: max-content; padding-right: 16px; }
  .chip {
    display: inline-flex; align-items: center; gap: 5px;
    height: 34px; padding: 0 12px 0 9px;
    border-radius: var(--bubble-sub-button-border-radius, 17px);
    background: var(--bubble-sub-button-background-color, var(--ev-surface));
    font-size: 12px; font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
    transition: background .4s ease, transform .15s ease;
    animation: chip-in .45s cubic-bezier(.2, .8, .2, 1) both;
  }
  .chip:active { transform: scale(.96); }
  .chip svg { width: 16px; height: 16px; fill: currentColor; opacity: .75; flex: none; }
  .chip .muted { font-weight: 500; opacity: .6; }
  .chip.warn { background: color-mix(in srgb, var(--ev-warn) 18%, var(--ev-surface)); }
  .chip.warn svg { fill: var(--ev-warn); opacity: 1; }
  .chip.active { background: color-mix(in srgb, var(--ev-accent) 24%, var(--ev-surface)); }
  .chip.active svg { fill: var(--ev-accent); opacity: 1; }
  .chip.stale { opacity: .7; }
  .chip.spin svg { animation: spin 1s linear infinite; }
  .chip.confirm { animation: chip-in .45s cubic-bezier(.2, .8, .2, 1) both, nudge 1s ease-in-out infinite; }

  .unavailable .hero, .unavailable .pill { opacity: .5; }
  .debug { font: 11px/1.35 ui-monospace, Menlo, monospace; padding: 4px 6px 8px; user-select: text; -webkit-user-select: text; overflow-x: auto; }
  .debug table { border-collapse: collapse; width: 100%; }
  .debug td { padding: 2px 8px 2px 0; white-space: nowrap; vertical-align: top; }
  .debug td.eid { opacity: .5; }
  .debug tr.unk td { opacity: .55; }
  .debug tr.miss td { color: var(--ev-warn); opacity: .8; }
  .dbg-head { opacity: .6; margin-bottom: 4px; }

  @keyframes ping { 0% { transform: scale(.6); opacity: .9; } 100% { transform: scale(2.2); opacity: 0; } }
  @keyframes breathe { 0%, 100% { opacity: .55; transform: scaleX(.94); } 50% { opacity: .95; transform: scaleX(1.02); } }
  @keyframes sweep { from { background-position: 120% 0; } to { background-position: -120% 0; } }
  @keyframes edge { 0%, 100% { opacity: .15; } 50% { opacity: .85; } }
  @keyframes halo {
    0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--ev-accent) 55%, transparent); }
    100% { box-shadow: 0 0 0 9px color-mix(in srgb, var(--ev-accent) 0%, transparent); }
  }
  @keyframes level-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
  @keyframes chip-in { from { opacity: 0; transform: translateX(8px); } to { opacity: 1; transform: none; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes nudge { 0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--ev-warn) 40%, transparent); } 50% { box-shadow: 0 0 0 4px color-mix(in srgb, var(--ev-warn) 0%, transparent); } }
  @keyframes lamp-on { 0% { opacity: 0; } 12% { opacity: .9; } 18% { opacity: .15; } 30% { opacity: 1; } 100% { opacity: 1; } }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;

const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name] || ''}"/></svg>`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BAD = new Set(['unavailable', 'unknown', 'none', '']);

class Ioniq5Card extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._vals = {};
    this._raf = {};
    this._sig = null;
    this._chipSig = null;
  }

  static getStubConfig() { return {}; }

  static getConfigForm() {
    const labels = {
      device: 'Vehicle',
      name: 'Name',
      image: 'Car image (pick one, or type an image URL)',
      paint: 'Paint color (Ioniq 5 picture; pick one or type a hex like #3fa9f5)',
      accent_color: 'Accent color',
      aux_battery_warning: 'Warn when 12V battery is below',
      chips: 'Chips (comma separated)',
      lights: 'Headlight & taillight',
      confirm_remote: 'Tap twice to start or stop climate',
      climate_temperature: 'Climate temperature (kia_uvo only)',
    };
    return {
      schema: [
        { name: 'device', selector: { device: { filter: PLATFORMS.map((integration) => ({ integration })) } } },
        { name: 'name', selector: { text: {} } },
        { name: 'image', selector: { select: { mode: 'dropdown', custom_value: true, options: [
          { value: 'drawing', label: 'Simple drawing' },
          { value: 'ioniq5', label: 'Ioniq 5 (paintable)' }] } } },
        { name: 'paint', selector: { select: { mode: 'dropdown', custom_value: true,
          options: Object.entries(PAINTS).map(([value, [label]]) => ({ value, label })) } } },
        { name: 'accent_color', selector: { text: {} } },
        { name: 'lights', selector: { select: { mode: 'dropdown', options: [
          { value: 'auto', label: 'On in dark mode' }, { value: 'on', label: 'Always on' }, { value: 'off', label: 'Off' }] } } },
        { name: 'aux_battery_warning', selector: { number: { min: 0, max: 100, mode: 'box', unit_of_measurement: '%' } } },
        { name: 'confirm_remote', selector: { boolean: {} } },
        { name: 'climate_temperature', selector: { number: { min: 16, max: 85, step: 0.5, mode: 'box' } } },
      ],
      computeLabel: (s) => labels[s.name] || s.name,
    };
  }

  setConfig(config) {
    this._config = { aux_battery_warning: 60, confirm_remote: true, ...(config || {}) };
    this._map = null;
    this._sig = null;
    this._chipSig = null;
    if (this.shadowRoot.firstChild) this._build();
    if (this._hass) this.hass = this._hass;
  }

  getCardSize() { return 4; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto' }; }

  connectedCallback() {
    this._tick = setInterval(() => { this._chipSig = null; this._sig = null; if (this._hass) this.hass = this._hass; }, 60000);
  }
  disconnectedCallback() {
    clearInterval(this._tick);
    clearTimeout(this._confirmTimer);
    clearTimeout(this._pendTimer);
    if (this._ro) this._ro.disconnect();
  }

  /* where the headlamp sits inside the hero, so the beam can start there */
  _placeBeam() {
    const hero = this.shadowRoot.querySelector('.hero');
    const lamp = this.shadowRoot.querySelector('.lamp-head path:nth-child(3), .lamp-dot.head');
    if (!hero || !lamp) return;
    const h = hero.getBoundingClientRect();
    const l = lamp.getBoundingClientRect();
    if (!h.width || !l.width) return;
    const facingRight = this._config.car_position === 'left';
    const x = l.left + l.width * (facingRight ? .75 : .25) - h.left + (facingRight ? 0 : 8);
    const y = l.top + l.height / 2 - h.top + 8;
    hero.style.setProperty('--hx', `${x.toFixed(1)}px`);
    hero.style.setProperty('--hy', `${y.toFixed(1)}px`);
  }

  /* ---------- entity discovery ---------- */

  _discover(hass) {
    const cfg = this._config;
    const regs = hass.entities ? Object.values(hass.entities).filter((e) => PLATFORMS.includes(e.platform)) : [];
    const isBattery = (e) => e.entity_id.startsWith('sensor.') && (e.platform === KIA_UVO
      ? e.translation_key === 'ev_battery_percentage'
      : e.entity_id.endsWith('_ev_battery'));
    let deviceId = cfg.device;
    if (!deviceId) {
      const b = regs.find(isBattery);
      deviceId = b && b.device_id;
    }
    const mine = deviceId ? regs.filter((e) => e.device_id === deviceId) : regs;

    // Which integration this car comes from. Without the entity registry, guess from entity IDs.
    let platform = cfg.integration || ((mine.find(isBattery) || mine[0] || {}).platform);
    if (!platform) {
      const ids = Object.keys(hass.states);
      platform = !ids.some((id) => /^sensor\..+_ev_battery_level$/.test(id)) &&
        ids.some((id) => /^sensor\..+_ev_battery$/.test(id)) ? US : KIA_UVO;
    }
    const us = platform === US;

    const byKey = {};
    if (!us) for (const e of mine) if (e.translation_key) byKey[`${e.entity_id.split('.')[0]}:${e.translation_key}`] = e.entity_id;

    let prefix = cfg.prefix;
    if (!prefix) {
      const re = us ? /^sensor\.(.+)_ev_battery$/ : /^sensor\.(.+)_ev_battery_level$/;
      const reg = mine.find(isBattery);
      const bid = (us ? reg && reg.entity_id : byKey['sensor:ev_battery_percentage']) ||
        Object.keys(hass.states).find((id) => re.test(id));
      const m = bid && bid.match(re);
      if (m) prefix = m[1];
    }

    const mineIds = mine.map((e) => e.entity_id);
    const map = {};
    for (const [slot, [dom, tk, suffix, usSuffix]] of Object.entries(SLOTS)) {
      const sfx = us ? usSuffix : suffix;
      const guess = prefix && sfx ? `${dom}.${prefix}_${sfx}` : null;
      let id = (cfg.entities && cfg.entities[slot]) || (!us && tk && byKey[`${dom}:${tk}`]) ||
        (guess && hass.states[guess] ? guess : null);
      // ha_kia_hyundai: if the car's entities were renamed with a different prefix, match the end of the ID
      if (!id && us && sfx) id = mineIds.find((x) => x.startsWith(`${dom}.`) && x.endsWith(`_${sfx}`));
      map[slot] = id || null;
    }
    if (!deviceId && map.battery && hass.entities && hass.entities[map.battery]) deviceId = hass.entities[map.battery].device_id;
    const dev = deviceId && hass.devices ? hass.devices[deviceId] : null;
    this._platform = platform;
    this._deviceId = deviceId;
    this._deviceName = dev ? (dev.name_by_user || dev.name) : null;
    this._map = map;
  }

  /* ---------- state helpers ---------- */

  _s(slot) { const id = this._map[slot]; return id ? this._hass.states[id] : undefined; }
  _ok(s) { return !!s && !BAD.has(String(s.state).toLowerCase()); }
  _num(slot) { const s = this._s(slot); if (!this._ok(s)) return null; const n = parseFloat(s.state); return Number.isFinite(n) ? n : null; }
  _on(slot) { const s = this._s(slot); return this._ok(s) ? s.state === 'on' : null; }
  _unit(slot) { const s = this._s(slot); return (s && s.attributes.unit_of_measurement) || ''; }
  _lang() { return (this._hass.locale && this._hass.locale.language) || this._hass.language || navigator.language; }
  _fmt(n, digits = 0) { return new Intl.NumberFormat(this._lang(), { maximumFractionDigits: digits }).format(n); }

  _minutes(slot) {
    const n = this._num(slot);
    if (n == null) return null;
    const u = this._unit(slot);
    if (u === 'h') return n * 60;
    if (u === 's') return n / 60;
    if (u === 'd') return n * 1440;
    return n;
  }
  _dur(min) {
    const m = Math.max(0, Math.round(min));
    const h = Math.floor(m / 60);
    return h ? `${h}h ${String(m % 60).padStart(2, '0')}m` : `${m}m`;
  }
  _ago(iso) {
    const t = Date.parse(iso);
    if (!Number.isFinite(t)) return null;
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 1) return { text: 'now', min: 0 };
    if (m < 60) return { text: `${m}m ago`, min: m };
    if (m < 1440) return { text: `${Math.round(m / 60)}h ago`, min: m };
    return { text: `${Math.round(m / 1440)}d ago`, min: m };
  }

  /* ---------- DOM ---------- */

  _build() {
    const cfg = this._config;
    // `image`: 'drawing' (default), 'ioniq5' (built-in, paintable) or a URL. Setting only `paint` picks 'ioniq5'.
    // A link to the repo's own ioniq5.webp is the same picture, so it's paintable too.
    const builtIn = cfg.image === 'ioniq5' || (!cfg.image && !!cfg.paint) ||
      (!!cfg.paint && /(^|\/)ioniq5\.webp(\?.*)?$/i.test(String(cfg.image || '')));
    const url = builtIn ? IONIQ5_IMG : (cfg.image && cfg.image !== 'drawing' ? cfg.image : null);
    const c = !builtIn ? { ...cfg, image: url } : {
      ...cfg, image: url,
      headlight_position: cfg.headlight_position || IONIQ5_LAMPS.head,
      taillight_position: cfg.taillight_position || IONIQ5_LAMPS.tail,
      charge_port_position: cfg.charge_port_position || IONIQ5_LAMPS.port,
    };
    const img = c.image
      ? `<img src="${esc(c.image)}" alt="" draggable="false">`
      : CAR_SVG;
    // "x y [width]" — several lamps may be given, separated by commas
    const pairs = (v) => String(v || '').split(',').map((x) => x.trim().split(/\s+/)).filter((x) => x.length >= 2);
    const lampDot = (k, [x, y, w]) =>
      `<div class="lamp lamp-dot ${k} ${parseFloat(x) > 50 ? 'to-right' : 'to-left'}" ` +
      `style="left:${esc(x)};top:${esc(y)}${w ? `;--w:${esc(w)}` : ''}">${k === 'head' ? '<i class="beam"></i>' : ''}</div>`;
    const lampDots = !c.image ? '' :
      pairs(c.headlight_position).map((p) => lampDot('head', p)).join('') +
      pairs(c.taillight_position).map((p) => lampDot('tail', p)).join('');
    const port = (c.charge_port_position || (c.image ? '' : '88% 54%')).split(/\s+/);
    this.shadowRoot.innerHTML = `
      <style>${STYLES}</style>
      <ha-card class="card${c.car_position === 'left' ? ' car-left' : ''}">
        <div class="hero" data-act="hero">
          <div class="hero-beam"><i></i></div>
          <div class="hero-text">
            <div class="name"></div>
            <div class="status"><span class="dot"></span><span class="status-text"></span></div>
            <div class="range"><span class="range-val">–</span><span class="range-unit"></span></div>
          </div>
          <div class="car-wrap">
            <div class="glow"></div>
            <div class="car"><div class="car-box${c.image ? ' has-img' : ''}">${img}
              ${port.length === 2 ? `<div class="port" style="left:${esc(port[0])};top:${esc(port[1])}"></div>` : ''}
              ${lampDots}
            </div></div>
          </div>
        </div>
        <div class="pill" data-act="battery">
          <div class="fill"><div class="shimmer"></div></div>
          <div class="limit"></div>
          <div class="icon-wrap">
            <svg class="bat" viewBox="0 0 24 24">
              <rect class="cap" x="9" y="1.6" width="6" height="2.4" rx="1"/>
              <rect class="shell" x="5.8" y="3.8" width="12.4" height="18.4" rx="3"/>
              <rect class="level" x="8" y="20" width="8" height="0" rx="1.4"/>
              <path class="bolt" d="M12.9 7.2 L9 13.4 H11.6 L10.9 18.6 L15 12 H12.3 Z" stroke="var(--ev-surface)" stroke-width="1.1" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="pill-text">
            <div class="pct"><span class="pct-val">–</span><small>%</small></div>
            <div class="sub"></div>
          </div>
          <div class="pill-right"><b class="eta"></b><span class="eta-label"></span></div>
        </div>
        <div class="chips-scroll"><div class="chips"></div></div>
        ${c.debug ? '<div class="debug"></div>' : ''}
      </ha-card>`;
    const $ = (s) => this.shadowRoot.querySelector(s);
    this._el = {
      card: $('.card'), name: $('.name'), range: $('.range-val'), rangeUnit: $('.range-unit'),
      status: $('.status-text'), fill: $('.fill'), limit: $('.limit'), level: $('.level'),
      pct: $('.pct-val'), sub: $('.sub'), right: $('.pill-right'), eta: $('.eta'), etaLabel: $('.eta-label'),
      chips: $('.chips'), chipsScroll: $('.chips-scroll'), debug: $('.debug'),
    };
    if (c.accent_color) this.style.setProperty('--ev-accent', c.accent_color);
    else this.style.removeProperty('--ev-accent');

    const spec = builtIn && paintSpec(cfg.paint);
    if (spec) {
      const el = $('.car-box img');
      $('.car-box').classList.add('painted');
      el.style.opacity = '0';  // avoid a flash of the white car while the paint is applied
      const token = this._paintToken = {};
      paintedIoniq5(spec)
        .then((src) => { if (this._paintToken === token) el.src = src; })
        .catch(() => {})
        .finally(() => { el.style.transition = 'opacity .25s ease, filter 1s ease'; el.style.opacity = ''; });
    }

    this.shadowRoot.addEventListener('click', (ev) => {
      const t = ev.composedPath().find((n) => n.dataset && n.dataset.act);
      if (!t) return;
      const act = t.dataset.act;
      if (act === 'refresh') return this._refresh(t);
      if (act === 'remote') return this._remote();
      if (act === 'hero') return this._moreInfo(this._map.location || this._map.battery);
      if (act === 'battery') return this._moreInfo(this._map.battery);
      if (act === 'entity') return this._moreInfo(t.dataset.entity);
    });
    this._vals = {};
    if (this._ro) this._ro.disconnect();
    if (window.ResizeObserver) {
      this._ro = new ResizeObserver(() => this._placeBeam());
      this._ro.observe(this.shadowRoot.querySelector('.hero'));
    }
    requestAnimationFrame(() => this._placeBeam());
  }

  _moreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
  }

  _haptic(kind = 'light') {
    this.dispatchEvent(new CustomEvent('haptic', { detail: kind, bubbles: true, composed: true }));
  }

  _refresh(chip) {
    if (!this._hass) return;
    const us = this._platform === US;
    if (us ? !this._map.battery : !this._deviceId) return this._moreInfo(this._map.updated);
    this._haptic();
    chip.classList.add('spin');
    // Both calls only re-read the status Hyundai/Kia already has in the cloud; neither wakes the car.
    //  - kia_uvo: `update` (never `force_update`)
    //  - ha_kia_hyundai: refreshing any of its entities re-polls the cached status
    //    (never its "Request Wake Up from Car" button)
    const call = us
      ? this._hass.callService('homeassistant', 'update_entity', { entity_id: this._map.battery })
      : this._hass.callService(KIA_UVO, 'update', { device_id: this._deviceId });
    call.catch(() => {})
      .finally(() => setTimeout(() => chip.classList.remove('spin'), 900));
  }

  /* ---------- remote climate ---------- */

  _canRemote() {
    const h = this._hass;
    if (!h) return false;
    if (this._platform === US) return !!this._map.remote_start;
    // kia_uvo: only if the integration offers the service (hass.services is missing in some test harnesses)
    return !!this._deviceId && (!h.services || !!(h.services[KIA_UVO] && h.services[KIA_UVO].start_climate));
  }

  /* Text for a remote command that's still running, or null */
  _busy() {
    const p = this._pending;
    if (p) {
      const on = this._on('climate_on') === true;
      if (on === p.want || Date.now() > p.until) {
        this._pending = null;
        clearTimeout(this._pendTimer);
      } else return p.want ? 'Starting…' : 'Stopping…';
    }
    // ha_kia_hyundai reports its own in-flight commands ("None" when idle, which _ok treats as empty)
    if (this._ok(this._s('api_action'))) return 'Working…';
    return null;
  }

  _remote() {
    if (!this._canRemote() || this._busy()) return;
    const on = this._on('climate_on') === true;
    if (this._config.confirm_remote !== false && !this._confirm) {
      this._confirm = true;
      this._haptic('warning');
      clearTimeout(this._confirmTimer);
      this._confirmTimer = setTimeout(() => { this._confirm = false; this._renderChips(); }, CONFIRM_MS);
      return this._renderChips();
    }
    this._confirm = false;
    clearTimeout(this._confirmTimer);
    this._haptic('success');
    const want = !on;
    this._pending = { want, until: Date.now() + PENDING_MS };
    clearTimeout(this._pendTimer);
    this._pendTimer = setTimeout(() => this._renderChips(), PENDING_MS + 500);
    this._renderChips();
    this._callRemote(want).catch((err) => {
      this._pending = null;
      this._renderChips();
      // Home Assistant shows its own toast for failed service calls; this covers our own errors.
      if (err && err.cardMessage) {
        this.dispatchEvent(new CustomEvent('hass-notification',
          { detail: { message: err.cardMessage }, bubbles: true, composed: true }));
      }
    });
  }

  _callRemote(start) {
    const h = this._hass;
    if (this._platform === US) {
      // The integration's own buttons use the climate settings chosen on its device page
      // (temperature, defrost, seat and steering-wheel heat).
      const id = start ? this._map.remote_start : this._map.remote_stop;
      if (!id) return Promise.reject(Object.assign(new Error(), { cardMessage: 'Remote start button not found for this car' }));
      return h.callService('button', 'press', { entity_id: id });
    }
    if (!start) return h.callService(KIA_UVO, 'stop_climate', { device_id: this._deviceId });
    const cfg = this._config;
    return h.callService(KIA_UVO, 'start_climate', {
      device_id: this._deviceId,
      climate: true,
      temperature: this._climateTemp(),
      heating: false,
      defrost: !!cfg.climate_defrost,
      duration: cfg.climate_duration ?? 10,
    });
  }

  _climateTemp() {
    const t = parseFloat(this._config.climate_temperature);
    if (Number.isFinite(t)) return t;
    const set = this._num('set_temp');
    if (set != null) return set;
    const unit = this._hass.config && this._hass.config.unit_system && this._hass.config.unit_system.temperature;
    return unit === '°F' ? 72 : 21;
  }

  _tween(key, el, to, digits = 0) {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (to == null) { el.textContent = '–'; this._vals[key] = null; return; }
    const from = this._vals[key];
    this._vals[key] = to;
    cancelAnimationFrame(this._raf[key]);
    if (reduce || from === to) { el.textContent = this._fmt(to, digits); return; }
    const start = from == null ? 0 : from;
    const t0 = performance.now();
    const d = from == null ? 1100 : 800;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / d);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = this._fmt(start + (to - start) * e, digits);
      if (p < 1) this._raf[key] = requestAnimationFrame(step);
    };
    this._raf[key] = requestAnimationFrame(step);
  }

  /* ---------- update ---------- */

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    if (!this._el) this._build();
    if (!this._map || this._entCount !== Object.keys(hass.entities || hass.states).length) {
      this._entCount = Object.keys(hass.entities || hass.states).length;
      this._discover(hass);
    }
    const ids = Object.values(this._map).filter(Boolean);
    const sig = ids.map((id) => hass.states[id]).concat(hass.locale, hass.themes && hass.themes.darkMode);
    if (this._sig && sig.length === this._sig.length && sig.every((s, i) => s === this._sig[i])) return;
    this._sig = sig;
    this._render();
  }

  _render() {
    const el = this._el;
    const cfg = this._config;
    const soc = this._num('battery');
    const range = this._num('range') ?? this._num('total_range');
    const charging = this._on('charging') === true;
    const plugged = this._on('plugged') === true || charging;
    const ready = this._on('engine') === true;
    const climate = this._on('climate_on') === true;
    const power = this._num('charge_power');
    const isDc = power != null && power > 25;
    const limit = this._num(isDc ? 'limit_dc' : 'limit_ac') ?? this._num('limit_ac');
    const left = this._minutes('charge_time');

    let state = 'parked';
    if (charging) state = 'charging';
    else if (ready) state = 'ready';
    else if (climate) state = 'climate';
    else if (plugged) state = 'plugged';

    const card = el.card;
    card.className = `card state-${state}` + (cfg.car_position === 'left' ? ' car-left' : '') + (plugged ? ' plugged' : '') + (this._isDark() ? ' dark' : '') +
      (soc != null && soc <= 20 ? ' low' : '') +
      (limit != null ? ' has-limit' : '') +
      (soc == null && range == null ? ' unavailable' : '');

    el.name.textContent = cfg.name || this._deviceName || 'Ioniq 5';
    this._tween('range', el.range, range);
    el.rangeUnit.textContent = range != null ? (this._unit('range') || this._unit('total_range') || 'mi') : '';

    /* status line */
    let status;
    if (state === 'charging') {
      status = power != null && power > 0 ? `${isDc ? 'Fast charging' : 'Charging'} · ${this._fmt(power, 1)} kW` : 'Charging';
    } else if (state === 'ready') status = 'Ready';
    else if (state === 'climate') {
      const t = this._num('set_temp');
      status = t != null ? `Climate on · ${this._fmt(t)}°` : 'Climate on';
    } else if (state === 'plugged') {
      status = limit != null && soc != null && soc >= limit ? 'Charge complete' : 'Plugged in';
    } else {
      const where = this._where();
      status = where ? `Parked · ${where}` : 'Parked';
    }
    if (soc == null && range == null) status = 'Waiting for Bluelink…';
    el.status.textContent = status;

    /* battery pill */
    const pct = soc == null ? 0 : Math.max(0, Math.min(100, soc));
    const track = (p) => `calc(50px + (100% - 50px) * ${p / 100})`;
    requestAnimationFrame(() => { el.fill.style.width = track(pct); });
    el.limit.style.left = track(limit ?? 100);
    const h = 15.4 * pct / 100;
    el.level.setAttribute('height', h.toFixed(2));
    el.level.setAttribute('y', (20.6 - h).toFixed(2));
    this._tween('soc', el.pct, soc);

    let sub = '';
    if (charging) {
      if (limit != null && left != null && left > 0) {
        const eta = new Date(Date.now() + left * 60000)
          .toLocaleTimeString(this._lang(), { hour: 'numeric', minute: '2-digit' });
        sub = `To ${this._fmt(limit)}% by ${eta}`;
      } else if (limit != null) sub = `Charging to ${this._fmt(limit)}%`;
      else sub = 'Charging';
    } else if (plugged) {
      sub = limit != null ? `Plugged in · limit ${this._fmt(limit)}%` : 'Plugged in';
    } else if (limit != null) {
      sub = `Charge limit ${this._fmt(limit)}%`;
    } else if (soc && range) {
      sub = `≈ ${this._fmt(range / soc * 100)} ${el.rangeUnit.textContent} at 100%`;
    } else sub = 'Battery';
    el.sub.textContent = sub;

    if (charging && left != null && left > 0) {
      el.right.classList.add('has');
      card.classList.add('has-eta');
      el.eta.textContent = this._dur(left);
      el.etaLabel.textContent = 'remaining';
    } else el.right.classList.remove('has');

    this._renderChips({ plugged });
  }

  _isDark() {
    const mode = this._config.lights || 'auto';
    if (mode === 'on') return true;
    if (mode === 'off') return false;
    const t = this._hass && this._hass.themes;
    if (t && typeof t.darkMode === 'boolean') return t.darkMode;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  _where() {
    const loc = this._s('location');
    const geo = this._s('geocode');
    if (this._ok(loc)) {
      if (loc.state === 'home') return 'Home';
      if (loc.state !== 'not_home') {
        const zone = this._hass.states[`zone.${loc.state}`];
        return (zone && zone.attributes.friendly_name) || loc.state.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
      }
    }
    if (this._ok(geo)) return String(geo.state).split(',')[0];
    return this._ok(loc) ? 'Away' : null;
  }

  _chipModel({ plugged }) {
    const chips = [];
    const cfg = this._config;
    const order = Array.isArray(cfg.chips) ? cfg.chips
      : typeof cfg.chips === 'string' ? cfg.chips.split(',').map((s) => s.trim()) : DEFAULT_CHIPS;

    const add = (o) => chips.push(o);
    for (const id of order) {
      switch (id) {
        case 'alerts': {
          const open = Object.keys(OPENINGS).filter((k) => this._on(k) === true);
          if (this._on('charge_port') === true && !plugged) open.push('charge_port');
          if (open.length) {
            const label = open.length === 1
              ? `${open[0] === 'charge_port' ? 'Charge port' : OPENINGS[open[0]]} open`
              : `${open.length} open`;
            add({ icon: open[0] === 'trunk' ? 'carBack' : 'carDoor', text: label, cls: 'warn', entity: this._map[open[0]] });
          }
          if (this._on('tires') === true) add({ icon: 'carTireAlert', text: 'Tire pressure', cls: 'warn', entity: this._map.tires });
          if (cfg.show_ok) {
            const doorKeys = Object.keys(OPENINGS).filter((k) => this._on(k) != null);
            if (!open.length && doorKeys.length) add({ icon: 'carDoor', text: 'All closed', entity: this._map[doorKeys[0]] });
            if (this._on('tires') === false) add({ icon: 'carTireAlert', text: 'Tires OK', entity: this._map.tires });
          }
          if (this._on('smart_key') === true) add({ icon: 'keyAlert', text: 'Key fob battery', cls: 'warn', entity: this._map.smart_key });
          if (this._on('washer') === true) add({ icon: 'wiperWash', text: 'Washer fluid', cls: 'warn', entity: this._map.washer });
          if (this._on('brake_fluid') === true) add({ icon: 'carBrakeAlert', text: 'Brake fluid', cls: 'warn', entity: this._map.brake_fluid });
          break;
        }
        case 'lock': {
          const l = this._s('lock');
          let locked = null;
          if (this._ok(l)) locked = l.state === 'locked' ? true : l.state === 'unlocked' || l.state === 'open' ? false : null;
          if (locked == null) { const u = this._on('unlocked'); if (u != null) locked = !u; }
          if (locked != null) {
            add({ icon: locked ? 'lock' : 'lockOpenVariant', text: locked ? 'Locked' : 'Unlocked',
              cls: locked ? '' : 'warn', entity: this._map.lock || this._map.unlocked });
          }
          break;
        }
        case 'remote': {
          if (!this._canRemote()) break;
          const on = this._on('climate_on') === true;
          const t = this._num('set_temp');
          const busy = this._busy();
          if (busy) add({ icon: 'refresh', text: busy, cls: 'active spin', act: 'none' });
          else if (this._confirm) add({ icon: on ? 'carOff' : 'carKey', text: on ? 'Tap to stop' : 'Tap to start', cls: 'warn confirm', act: 'remote' });
          else if (on) add({ icon: 'carOff', text: t != null ? `Climate ${this._fmt(t)}° · Stop` : 'Stop climate', cls: 'active', act: 'remote' });
          else add({ icon: 'carKey', text: 'Start climate', act: 'remote' });
          break;
        }
        case 'climate': {
          // The remote chip already shows "Climate 72° · Stop" while it's running
          const remoteShown = order.includes('remote') && this._canRemote();
          if (this._on('climate_on') === true && !remoteShown) {
            const t = this._num('set_temp');
            add({ icon: 'fan', text: t != null ? `Climate ${this._fmt(t)}°` : 'Climate on', cls: 'active',
              entity: this._map.climate_on });
          }
          if (this._on('defrost') === true) add({ icon: 'carDefrostFront', text: 'Defrost', cls: 'active', entity: this._map.defrost });
          break;
        }
        case 'aux_battery': {
          const v = this._num('aux_battery');
          const fault = this._on('aux_fault') === true;
          if (fault) add({ icon: 'carBattery', text: v != null ? `12V ${this._fmt(v)}%` : '12V fault', cls: 'warn', entity: this._map.aux_fault });
          else if (v != null) add({ icon: 'carBattery', text: `12V ${this._fmt(v)}%`,
            cls: v < (cfg.aux_battery_warning ?? 60) ? 'warn' : '', entity: this._map.aux_battery });
          break;
        }
        case 'location': {
          const w = this._where();
          if (w) add({ icon: w === 'Home' ? 'home' : 'mapMarker', text: w, entity: this._map.location || this._map.geocode });
          break;
        }
        case 'outside_temp': {
          const t = this._num('outside_temp');
          if (t != null) add({ icon: 'thermometer', text: `${this._fmt(t)}°`, entity: this._map.outside_temp });
          break;
        }
        case 'odometer': {
          const o = this._num('odometer');
          if (o != null) add({ icon: 'counter', text: `${this._fmt(o)} <span class="muted">${esc(this._unit('odometer'))}</span>`, html: true, entity: this._map.odometer });
          break;
        }
        case 'soh': {
          const h = this._num('soh');
          if (h != null) add({ icon: 'heartPulse', text: `Health ${this._fmt(h)}%`, entity: this._map.soh });
          else if (cfg.show_ok && this._map.soh) add({ icon: 'heartPulse', text: 'Health –', cls: 'stale', entity: this._map.soh });
          break;
        }
        case 'updated': {
          const u = this._s('updated');
          const a = this._ok(u) ? this._ago(u.state) : null;
          if (a) add({ icon: a.min > 720 ? 'clockOutline' : 'refresh', text: a.text, cls: a.min > 720 ? 'stale' : '', act: 'refresh' });
          break;
        }
        default: break;
      }
    }
    return chips;
  }

  _renderDebug() {
    if (!this._el.debug) return;
    const rows = Object.keys(SLOTS).map((slot) => {
      const id = this._map[slot];
      const st = id ? this._hass.states[id] : null;
      const val = !id ? 'no entity found' : !st ? 'not in hass.states (disabled?)' :
        `${st.state}${st.attributes.unit_of_measurement ? ' ' + st.attributes.unit_of_measurement : ''}`;
      const cls = !id || !st ? 'miss' : BAD.has(String(st.state).toLowerCase()) ? 'unk' : 'ok';
      return `<tr class="${cls}"><td>${slot}</td><td>${esc(val)}</td><td class="eid">${esc(id || '')}</td></tr>`;
    }).join('');
    this._el.debug.innerHTML = `<div class="dbg-head">Integration: ${esc(this._platform || '?')} · vehicle device: ${esc(this._deviceId || 'not found')} — red: no entity · grey: unknown/unavailable</div><table>${rows}</table>`;
  }

  _renderChips(ctx = this._ctx) {
    if (!ctx || !this._el) return;
    this._ctx = ctx;
    this._renderDebug();
    const chips = this._chipModel(ctx);
    const sig = JSON.stringify(chips);
    if (sig === this._chipSig) return;
    const first = this._chipSig == null;
    this._chipSig = sig;
    this._el.chipsScroll.classList.toggle('empty', chips.length === 0);
    this._el.chips.innerHTML = chips.map((c, i) => `
      <div class="chip ${c.cls || ''}" data-act="${c.act || 'entity'}" data-entity="${esc(c.entity || '')}"
           style="animation-delay:${first ? i * 45 : 0}ms${first ? '' : String(c.cls).includes('confirm') ? ';animation:nudge 1s ease-in-out infinite' : ';animation:none'}">
        ${icon(c.icon)}<span>${c.html ? c.text : esc(c.text)}</span>
      </div>`).join('');
  }
}

if (!customElements.get('ioniq5-card')) customElements.define('ioniq5-card', Ioniq5Card);

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'ioniq5-card')) {
  window.customCards.push({
    type: 'ioniq5-card',
    name: 'Ioniq 5 Card',
    description: 'Compact Bubble-style EV status card for Hyundai / Kia (kia_uvo, or ha_kia_hyundai for US cars), with remote climate start.',
    preview: true,
    documentationURL: 'https://github.com/KScheid/ioniq5-card',
  });
}

console.info(`%c IONIQ5-CARD %c v${IONIQ5_CARD_VERSION} `,
  'background:#e8964a;color:#fff;border-radius:4px 0 0 4px;padding:2px 4px',
  'background:#2b2a28;color:#fff;border-radius:0 4px 4px 0;padding:2px 4px');
