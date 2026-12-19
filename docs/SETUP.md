# Setup guide and dependencies

This guide covers everything the card needs, in the order you'll need it.

## What you need

| Dependency | Needed? | Why |
|---|---|---|
| Home Assistant **2024.8+** | Required | The card's visual editor and the device and entity lookups it relies on |
| **One** of: `ha_kia_hyundai` (US cars) or `kia_uvo` (other regions) | Required | Supplies every sensor the card shows |
| A Hyundai **Bluelink** or Kia **Connect / UVO** account | Required | `kia_uvo` signs in with it |
| **HACS** | Optional | The easiest way to install both `kia_uvo` and this card, and to get updates |
| **Bubble Card** | Optional | Not required. If installed, the card follows its theme variables so the two match |
| **card-mod** | Optional | Only if you want per-card style overrides |
| Node.js **18+** | Developers only | Only to rebuild `dist/ioniq5-card.js` from source |

The card itself has **no runtime dependencies**. It's a single JavaScript file with its icons built
in.

## 1. Install an integration

Pick one:

- **US-registered car (e.g. a US Ioniq 5):** use `ha_kia_hyundai`. See 1A.
- **Anywhere else:** use `kia_uvo`. See 1B.

`kia_uvo` also lists US support, but its US coverage is limited.

### 1A. Kia / Hyundai / Genesis US (`ha_kia_hyundai`)

1. In HACS, open ⋮ → **Custom repositories**, add
   <https://github.com/MarcusTaz/ha_kia_hyundai_USA> with the type **Integration**, and download it.
2. Restart Home Assistant.
3. Go to **Settings → Devices & services → Add integration → Kia / Hyundai / Genesis US**.
4. Choose Hyundai and sign in with your Bluelink email, password and PIN.
5. Open the vehicle device and check the **EV Battery** sensor has a value.
6. **Optional:** on the same device page, set the climate options (temperature, defrost, seat and
   steering-wheel heat). The card's **Start climate** button uses them.

### 1B. Hyundai / Kia Connect (`kia_uvo`)

1. Install HACS if you haven't: <https://hacs.xyz/docs/use/>.
2. In HACS, search for **Kia Uvo / Hyundai Bluelink** and download it. The source is
   <https://github.com/Hyundai-Kia-Connect/kia_uvo>.
3. Restart Home Assistant.
4. Go to **Settings → Devices & services → Add integration → Kia Uvo / Hyundai Bluelink**.
5. Choose your region and brand, then sign in with your Bluelink / Kia Connect account.
6. Open the new vehicle device and check that its sensors have values. The most important one is
   the EV battery level.

### About what your account reports

How much data you get depends on your region, your model and your Bluelink / Connect
subscription. Free or basic accounts may report only part of the car's status, and some sensors
may never be created. The card hides anything that's missing or unknown. Turn on `debug: true`
to see exactly what was found.

### Protecting the 12V battery

Every request that *wakes* the car (a "force update") draws on its 12V battery, and frequent ones
can drain it. Keep the integration's force-refresh interval long, or turn it off. The card's
refresh button only reads the status Hyundai/Kia already has and never wakes the car. On
`ha_kia_hyundai`, avoid pressing its **Request Wake Up from Car** button often.

Remote climate start does wake the car, so the card asks for a second tap before sending it.

## 2. Install the card

### Option A: HACS

1. In HACS, open ⋮ → **Custom repositories**.
2. Add this repository's URL with the type **Dashboard**.
3. Download **Ioniq 5 Card**, then refresh the browser.

### Option B: manual

1. Copy `dist/ioniq5-card.js` to `/config/www/`. Create the `www` folder if needed, and restart
   Home Assistant the first time you create it.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**, enter
   `/local/ioniq5-card.js?v=1.3.1` and choose **JavaScript module**.
3. Hard-refresh the browser: Ctrl+Shift+R, or Cmd+Shift+R on a Mac.

If your dashboards are in YAML mode, add the resource to `configuration.yaml` instead:

```yaml
lovelace:
  resources:
    - url: /local/ioniq5-card.js?v=1.3.1
      type: module
```

## 3. Add the card

Edit a dashboard, choose **Add card**, search for **Ioniq 5 Card**, or paste this into the code
editor:

```yaml
type: custom:ioniq5-card
```

For a custom car image, copy it to `/config/www/` and see the image options in the README.

## Updating and caching

Browsers and the Companion app cache dashboard resources aggressively. After replacing the file:

1. **Change the version** in the resource URL, for example from `?v=1.3.1` to `?v=1.3.2`. Without
   this, devices keep using their saved copy.
2. **Keep only one resource for this card.** Two resources that both load an `ioniq5-card` will
   conflict: the first one to load wins and the other is silently ignored.
3. **Refresh each device:**
   - In a browser, hard-refresh the page.
   - In the Companion app, go to **Settings → Companion app → Troubleshooting → Reset frontend
     cache**, then fully close and reopen the app.
4. **Check which version loaded:** open the browser console on the dashboard and look for the
   **IONIQ5-CARD vX.Y.Z** line.

## Troubleshooting

| Symptom | Fix |
|---|---|
| "Custom element doesn't exist: ioniq5-card" | The resource is missing or its path is wrong. Open `https://<your-ha>/local/ioniq5-card.js` in a browser to check the file is there |
| Card shows "Waiting for Bluelink…" | No battery or range data yet. Check the integration's sensors in **Settings → Devices** |
| A button you expect never appears | Turn on `debug: true`. Red rows mean no entity was found; grey rows mean the entity reports `unknown` (often not supported by your account) |
| Wrong car shown (several vehicles) | Set `device:` (the visual editor has a picker) |
| Card didn't change after updating | See **Updating and caching** above |
| No **Start climate** button | On `ha_kia_hyundai`, check the device has a **Remote Start** button; the integration only adds it if your car supports remote start. If you set `chips:`, add `remote` |
| Wrong integration detected | Set `integration: ha_kia_hyundai` (or `kia_uvo`) |
| Lamps not lit | `lights: auto` follows Home Assistant's dark mode; use `lights: on` to test |
