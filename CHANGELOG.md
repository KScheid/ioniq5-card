# Changelog

## 1.2.0
- Supports US cars on the `ha_kia_hyundai` integration (MarcusTaz/ha_kia_hyundai_USA), detected automatically alongside `kia_uvo`.
- New `remote` button: start or stop remote climate, with a tap-twice confirmation (`confirm_remote`) and a "Starting…" state.
- Refresh on `ha_kia_hyundai` re-reads cached status and never wakes the car.
- New options: `integration`, `confirm_remote`, `climate_temperature`, `climate_duration`, `climate_defrost`.

## 1.1.0
- Optional custom car image with `car_position: left` layout.
- Headlights and taillights in dark mode, with a headlamp beam across the range and text shadows.
- Fixed text column (`--ev-text-width`); a long status line spills over the car instead of shrinking it.
- `show_ok` and `debug` options.

## 1.0.0
- First release: auto-discovery of `kia_uvo` entities, Bubble-style battery bar, charging animations and status buttons.
