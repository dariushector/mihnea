# GTA VI Cloud Play — Mihnea Secret Santa Prank

A convincing **Rockstar Cloud Play — Grand Theft Auto VI (Private Access)** browser prank built for Mihnea's Secret Santa.

### What Mihnea experiences
1. **Private Cloud Launcher** — Dedicated invite for `MIHNEA_VIP`, Bucharest-EU-East edge latency (`11 ms`), fake `RTX 6090 Ti Cloud Blade` specs, and a working Graphics & Controls modal (`Piața Victoriei at 18:00` NPC traffic mode).
2. **Classic GTA Loading Screen** — Ken Burns slideshow across custom painted Vice Beach artwork, synthesized Miami sunset music, and escalating loading tips (`Downloading 64 GB of extra RAM...`).
3. **Fake Playable Stream & Interactive HUD** — Fullscreen + Pointer Lock (hides cursor), live rotating GTA minimap/radar, mouse/WASD micro-parallax, gunshot SFX + muzzle flash + ammo counter + wanted stars, slow-mo **Weapon Wheel (`Tab`)** (*Sarma Launcher*, *Shaorma cu de toate*, *Nokia 3310*, *Factură Enel*), **Radio Wheel (`Q`)** (*Manele FM 104.2*), fake **Pause Menu (`Esc`)**, mobile touch controls, and Gamepad API support.
4. **Escalating Chaos → `BUSTED` Reveal** — After ~44 seconds of gaslighting (*"Character has developed free will"*, 5-star Take-Two legal team, `114°C — Frying mici`), the stream "crashes" into a classic **BUSTED — YOU JUST PLAYED AN MP4 FILE, MIHNEA** splash with his real live stats (keys mashed, shots fired at a video, seconds fooled) and a customizable Secret Santa reveal card.

---

## Plugging In Your 60 GB `Downloads/gta6.mp*` Video

Because GitHub has a **100 MB per-file limit** (and browsers can't smoothly stream a raw 60 GB file), pick whichever option is easiest for you:

### Option A (Fastest for the Full 60 GB Video — Free): Unlisted YouTube
1. Upload `Downloads/gta6.mp4` to YouTube set to **Unlisted** (YouTube accepts up to 256 GB and handles all transcoding & fast streaming).
2. Open `config.js` and paste your link:
   ```js
   video: {
     source: "https://youtu.be/YOUR_VIDEO_ID",
     startTime: 15,
     volume: 0.85,
   }
   ```
   The site automatically strips YouTube controls, zooms past edge chrome, and places the full interactive GTA HUD + input shield on top.

### Option B (Zero YouTube Branding — Best Quality): Shrink a 2–3 Min Highlight Clip
Run one command on your computer to auto-find `gta6.*` in your `Downloads` folder and create a crisp ~40 MB web-ready `media/gta6.mp4`:

- **Windows (PowerShell):**
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\scripts\shrink-gta6.ps1
  ```
- **macOS / Linux:**
  ```bash
  chmod +x scripts/shrink-gta6.sh
  ./scripts/shrink-gta6.sh
  ```
Then commit and push `media/gta6.mp4` — `config.js` already points to `"media/gta6.mp4"` by default!

### Option C (Full Video, Zero Branding): Cloudflare R2 / Direct URL / HLS
Upload a web-encoded `.mp4` or `.m3u8` HLS playlist to Cloudflare R2 (10 GB free, zero egress) and paste the public URL into `config.js`.

### Instant Local Preview (Before Uploading Anything)
Open the site with `?setup=1` at the end of the URL (or triple-click `v0.9.4-LEONIDA-RC2` in the top-left corner) and pick your local `Downloads/gta6.mp4` file directly in the browser to preview it instantly.

---

## Customize Your Secret Santa Message
Open `config.js` and edit the `reveal` section (`message`, `giftBoxValue`, `fromSignature`) with Mihnea's real gift or voucher clue.

## Connecting Your Custom Domain (GitHub Pages)
1. Push/merge this project to `main`.
2. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/ (root)`)**.
3. Under **Custom domain**, enter your domain and point your DNS `CNAME` / `A` records to GitHub Pages.
