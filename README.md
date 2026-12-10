## Disclaimer
This was a quick project built by Claude, and by downloading you agree to use at your own risk and that you are solely responsible for any consequences that result from the adoption of code that has not been manually reviewed.

# Ioniq 5 Card

A compact, mobile-friendly Home Assistant dashboard card for Hyundai / Kia EVs. It works with
either integration:

- **[Hyundai / Kia Connect](https://github.com/Hyundai-Kia-Connect/kia_uvo)** (`kia_uvo`), for most regions.
- **[Kia / Hyundai / Genesis US](https://github.com/MarcusTaz/ha_kia_hyundai_USA)** (`ha_kia_hyundai`),
  for US-registered cars. This is the better choice for a US Hyundai.
Its look is inspired by [Bubble Card](https://github.com/Clooos/Bubble-Card): pill shapes, soft
surfaces and theme-aware colours, with a warm accent.

![Charging, light and dark](docs/preview-charging.webp)
![Low battery with alerts, light and dark](docs/preview-alerts.webp)

**Features**

- **Finds your car's entities automatically** from `kia_uvo` or `ha_kia_hyundai`, and works out
  which one you use. Anything your Bluelink / Kia Connect account doesn't report is hidden.
- **Range, status and car image** at the top: charging power, Ready, Climate on, Plugged in or
  Parked · location.
- **Battery bar in Bubble Card's slider style**, with a charge-limit marker and an
  "80% by 9:40 PM" estimate. It turns coral at 20% or below.
- **Charging animations:** a light sweeps across the battery bar, the car glows from underneath, the
  charge port pulses and the numbers count up. All motion turns off when "reduce motion" is set
  on the device.
- **Headlights and taillights in dark mode,** with the headlamp beam shining across the range and the
  text casting soft shadows.
- **Status buttons** for warnings (open doors, tires, key fob, fluids), lock, climate, 12V
  battery, location, temperature, odometer, battery health and last update. Tap any button for
  its details.
- **Paintable Ioniq 5 picture**, with every factory Ioniq 5 color as a preset, or any hex color.
- **Remote climate start and stop** from a status button. Tap it twice to confirm, so a stray tap
  can't start the car.
- **Refresh button** that pulls the latest status Hyundai/Kia already has. It never wakes the car,
  which would drain its 12V battery.
- **No runtime dependencies:** one JavaScript file with the icons built in.

> Not affiliated with or endorsed by Hyundai, Kia or the Bubble Card project.
> "Hyundai" and "IONIQ" are trademarks of their respective owners.

## Requirements

You need Home Assistant 2024.8 or newer and one of the two integrations above, set up and reporting
your vehicle. See **[docs/SETUP.md](docs/SETUP.md)** for every dependency, installation step and
troubleshooting tip.

## Installation

### HACS (custom repository)

1. In HACS, open ⋮ → **Custom repositories**.
2. Add this repository's URL with the type **Dashboard**.
3. Find **Ioniq 5 Card**, download it, then reload the browser.

HACS adds the dashboard resource for you.

### Manual

1. Copy `dist/ioniq5-card.js` to `/config/www/ioniq5-card.js`.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**, enter
   `/local/ioniq5-card.js?v=1.3.1` and choose **JavaScript module**.
3. Hard-refresh the browser.

### Car image and paint color

The card has two built-in pictures:

- **`image: drawing`** (default): a simple drawing.
- **`image: ioniq5`**: a detailed Ioniq 5 picture you can repaint with `paint:`. Its headlight,
  taillight and charge-port positions are already set.

```yaml
type: custom:ioniq5-card
image: ioniq5
paint: digital_teal      # a preset below, or any hex color like "#3fa9f5"
```

Setting `paint:` without `image:` also picks the Ioniq 5 picture. In the visual editor, both are
dropdowns, and you can type a hex color into the paint box.

| Preset | Color | Preset | Color |
|---|---|---|---|
| `atlas_white` | Atlas White | `gravity_gold` | Gravity Gold Matte |
| `cyber_gray` | Cyber Gray Metallic | `mystic_olive` | Mystic Olive Green |
| `phantom_black` | Phantom Black Pearl | `ecotronic_gray` | Ecotronic Gray Matte |
| `abyss_black` | Abyss Black Pearl | `ultimate_red` | Ultimate Red Metallic |
| `shooting_star` | Shooting Star (matte gray) | `cosmic_blue` | Cosmic Blue |
| `lucid_blue` | Lucid Blue Pearl | `sage_silver` | Sage Silver Matte |
| `digital_teal` | Digital Teal Pearl | `performance_blue` | Performance Blue Matte (N) |
| `soultronic_orange` | Soultronic Orange (N) | | |

The preset colors are close approximations, not official paint codes. Matte presets get softer
highlights. A custom hex is painted glossy.

**Your own picture:** put a transparent PNG or WebP side view in `/config/www/` and set `image:`
to its URL, e.g. `/local/mycar.png`. `paint:` doesn't apply to your own pictures. See
"Positioning lamps on your own image" to line up the lights.

## Quick start

```yaml
type: custom:ioniq5-card
```

With the paintable Ioniq 5 picture:

```yaml
type: custom:ioniq5-card
image: ioniq5
paint: gravity_gold
car_position: left
```

## Configuration

Every option is optional.

| Option | Default | Description |
|---|---|---|
| `name` | the car's name in HA | Label above the status line |
| `device` | first vehicle found | Device ID of the car to show, if you have several |
| `integration` | detected | `kia_uvo` or `ha_kia_hyundai`, only if detection guesses wrong |
| `prefix` | detected | Fallback entity prefix, e.g. `ioniq_5` for `sensor.ioniq_5_ev_battery_level` (or `sensor.ioniq_5_ev_battery` on `ha_kia_hyundai`) |
| `image` | `drawing` | `drawing`, `ioniq5` (paintable), or the URL of your own transparent side-view image |
| `paint` | none | Paint color for the `ioniq5` picture: a preset name or a hex color |
| `car_position` | `right` | `left` puts the car on the left and the text on the right |
| `headlight_position` | set for both built-in pictures | `x% y% [width%]` on the image; separate several lamps with commas |
| `taillight_position` | set for both built-in pictures | `x% y% [width%]` |
| `charge_port_position` | set for both built-in pictures | `x% y%`; a small light on the charge-port door that glows when plugged in and pulses while charging. `none` turns it off |
| `lights` | `auto` | `auto` (follows dark mode), `on` or `off` |
| `accent_color` | `#e8964a` | Battery fill, charging glow, status dot, active buttons |
| `chips` | all, in the order below | Which status buttons to show, and in what order |
| `aux_battery_warning` | `60` | The 12V button turns red below this % |
| `show_ok` | `false` | Also show "All closed", "Tires OK", and Health when it has no value |
| `confirm_remote` | `true` | Tap the climate button twice to start or stop. `false` acts on the first tap |
| `climate_temperature` | car's set temperature, else 72 °F / 21 °C | Temperature for remote start (`kia_uvo` only) |
| `climate_duration` | `10` | Minutes of remote climate (`kia_uvo` only) |
| `climate_defrost` | `false` | Front defrost with remote climate (`kia_uvo` only) |
| `debug` | `false` | Shows a table of every entity the card looks for and its state |
| `entities` | auto | Override individual entities (see below) |

### Status buttons (`chips`)

`alerts`, `remote`, `lock`, `climate`, `aux_battery`, `location`, `outside_temp`, `odometer`, `soh`, `updated`

- **`alerts`:** open doors, liftgate, hood, sunroof or windows; a charge port left open while
  unplugged; tire pressure, key fob battery, washer fluid and brake fluid warnings. These only
  appear when something is wrong, unless `show_ok` is on.
- **`remote`:** **Start climate** when climate is off, **Climate 72° · Stop** while it runs. The first
  tap changes it to **Tap to start**, and a second tap within 4 seconds sends the command. It then
  shows **Starting…** until the car reports back. On `ha_kia_hyundai` it presses the integration's
  own Remote Start / Remote Stop buttons, so it uses the temperature, defrost, seat and
  steering-wheel settings chosen on the car's device page. On `kia_uvo` it calls
  `kia_uvo.start_climate` / `stop_climate`. Hidden if your car or account can't remote start.
  If you set your own `chips:` list, add `remote` to it.
- **`climate`:** only appears while climate control or defrost is running. With the `remote` button
  shown, it only shows defrost.
- **`updated`:** shows how long ago the car last reported. Tapping it re-reads the cached status
  (`kia_uvo.update`, or a refresh of the `ha_kia_hyundai` entities). It never wakes the car.

### Entity overrides

Normally you don't need these. If auto-detection picks the wrong entity or misses one, set it
here, using only the lines you need. The IDs shown are examples; use your own.

```yaml
entities:
  battery: sensor.my_car_ev_battery_level
  range: sensor.my_car_ev_range
  charging: binary_sensor.my_car_ev_battery_charge
```

<details>
<summary>All entity names you can override</summary>

The suffixes below are for `kia_uvo`. On `ha_kia_hyundai` they follow its entity names instead,
e.g. `sensor.*_ev_battery`, `sensor.*_range_by_ev`, `binary_sensor.*_hvac`,
`sensor.*_last_synced_to_cloud`. `debug: true` shows exactly what was found.

| Slot | Entity (usual suffix) |
|---|---|
| `battery` | `sensor.*_ev_battery_level` |
| `range` / `total_range` | `sensor.*_ev_range` / `sensor.*_total_driving_range` |
| `charging` / `plugged` | `binary_sensor.*_ev_battery_charge` / `*_ev_battery_plug` |
| `charge_time` / `charge_power` | `sensor.*_estimated_charge_duration` / `*_ev_charging_power` |
| `limit_ac` / `limit_dc` | `number.*_ac_charging_limit` / `*_dc_charging_limit` |
| `lock` / `unlocked` | `lock.*_door_lock` / `binary_sensor.*_locked` |
| `climate_on` / `set_temp` / `defrost` | `binary_sensor.*_air_conditioner` / `sensor.*_set_temperature` / `binary_sensor.*_defrost` |
| `engine` | `binary_sensor.*_engine` |
| `aux_battery` / `aux_fault` | `sensor.*_car_battery_level` / `binary_sensor.*_12v_battery_fault` |
| `outside_temp` / `odometer` / `soh` | `sensor.*_outside_temperature` / `*_odometer` / `*_ev_battery_state_of_health` |
| `tires` / `smart_key` / `washer` / `brake_fluid` | `binary_sensor.*_tire_pressure_all` / `*_smart_key_battery_warning` / `*_washer_fluid_warning` / `*_brake_fluid_warning` |
| `location` / `geocode` / `updated` | `device_tracker.*_location` / `sensor.*_geocoded_location` / `sensor.*_last_updated_at` |
| `door_fl` `door_fr` `door_rl` `door_rr` | `binary_sensor.*_front_left_door` … |
| `trunk` `hood` `sunroof` `charge_port` | `binary_sensor.*_trunk` / `*_hood` / `*_sunroof` / `*_ev_charge_port` |
| `win_fl` `win_fr` `win_rl` `win_rr` | `binary_sensor.*_front_left_window` … |
| `remote_start` / `remote_stop` / `api_action` | `ha_kia_hyundai` only: `button.*_remote_start` / `button.*_remote_stop` / `sensor.*_api_action_in_progress` |

</details>

### Styling

Set these in your theme, or with [card-mod](https://github.com/thomasloven/lovelace-card-mod).
The card also follows Bubble Card's variables if your theme sets them.

| Variable | Default | Controls |
|---|---|---|
| `--ev-accent` | `#e8964a` | Same as `accent_color` |
| `--ev-low` | `#e0604c` | Battery fill at 20% or below |
| `--ev-warn` | `#e0604c` | Warning buttons |
| `--ev-text-width` | `108px` | Width of the text column; the car fills the rest |
| `--bubble-border-radius` | `32px` | Card corner rounding |
| `--bubble-main-background-color` | theme secondary background | Card background (a faint warm tint is mixed in) |
| `--bubble-secondary-background-color` | card background | Battery bar and button backgrounds |
| `--bubble-sub-button-background-color` | same as above | Button background only |
| `--bubble-sub-button-border-radius` | `17px` | Button rounding |
| `--bubble-border`, `--bubble-box-shadow` | none | Card border and shadow |

```yaml
card_mod:
  style: |
    :host { --ev-text-width: 120px; --ev-accent: #d98a4e; }
```

### Positioning lamps on your own image

Positions are percentages of the image, measured from its top-left corner:

- `x` is the distance across, `y` the distance down, and the optional third value is the lamp's
  width.
- The headlight beam points away from the centre of the car on its own, so it works whichever
  way the car faces.
- Set `lights: on` while you adjust the positions so the lamps stay visible.

## Development

```bash
npm install          # installs @mdi/js, used only at build time
npm run build        # writes dist/ioniq5-card.js from src/ioniq5-card.js
```

Open `dev/preview.html` in a browser to see the card with mock data in several states, in light
and dark themes. Some browsers block local files from loading each other; if the preview stays
blank, serve the folder instead, e.g. `npx serve .`, then open `/dev/preview.html`.

## License

MIT. See [LICENSE](LICENSE). Icons are from [Material Design Icons](https://pictogrammers.com/library/mdi/)
(Apache-2.0); see [NOTICE](NOTICE).
