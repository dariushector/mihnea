/**
 * GTA VI Secret Santa Cloud Prank — Core Application & Comedy Engine
 */
(function () {
  const CFG = window.GTA_PRANK_CONFIG || {};
  const AudioFX = window.GTAAudio;

  // =========================================================================
  // DOM REFERENCES
  // =========================================================================
  const $ = (id) => document.getElementById(id);

  const screens = {
    launcher: $("screen-launcher"),
    loading: $("screen-loading"),
    game: $("screen-game"),
  };

  const els = {
    buildTag: $("build-tag"),
    launcherServer: $("launcher-server-label"),
    launcherPing: $("launcher-ping"),
    launcherAccount: $("launcher-account"),
    launcherInvite: $("launcher-invite"),
    launcherSubtitle: $("launcher-subtitle"),
    specGpu: $("spec-gpu"),
    specProfile: $("spec-profile"),
    specInput: $("spec-input"),
    btnLaunch: $("btn-launch"),
    btnMuteLauncher: $("btn-mute-launcher"),
    btnOpenSettings: $("btn-open-settings"),
    settingsModal: $("settings-modal"),
    btnCloseSettings: $("btn-close-settings"),
    btnSaveSettings: $("btn-save-settings"),
    setResolution: $("set-resolution"),
    setRaytracing: $("set-raytracing"),
    setTraffic: $("set-traffic"),
    setAim: $("set-aim"),
    settingsFeedback: $("settings-feedback"),

    setupDrawer: $("setup-drawer"),
    btnCloseSetup: $("btn-close-setup"),
    setupFileInput: $("setup-file-input"),
    setupUrlInput: $("setup-url-input"),
    btnApplyUrl: $("btn-apply-url"),
    setupStatus: $("setup-status"),

    loadingTip: $("loading-tip"),
    loadingPhase: $("loading-phase"),
    loadingPercent: $("loading-percent"),
    loadingBarFill: $("loading-bar-fill"),
    loadingRamStat: $("loading-ram-stat"),
    loadingSlides: Array.from(document.querySelectorAll(".loading-slide")),

    cameraRig: $("camera-rig"),
    video: $("gameplay-video"),
    ytWrap: $("youtube-player-wrap"),
    fallbackCanvas: $("fallback-canvas"),
    inputShield: $("input-shield"),
    gameHud: $("game-hud"),
    cleanWatchBar: $("clean-watch-bar"),
    btnRestoreHud: $("btn-restore-hud"),
    btnShowGiftAgain: $("btn-show-gift-again"),

    hudToasts: $("hud-toasts"),
    telFps: $("tel-fps"),
    telPing: $("tel-ping"),
    telRes: $("tel-res"),
    telTemp: $("tel-temp"),
    hudStars: $("hud-stars"),
    hudCash: $("hud-cash"),
    hudWeaponName: $("hud-weapon-name"),
    hudAmmo: $("hud-ammo"),
    hudCrosshair: $("hud-crosshair"),
    pointerPrompt: $("pointer-prompt"),
    minimapCanvas: $("minimap-canvas"),
    hudStreet: $("hud-street"),
    barHealth: $("bar-health-fill"),
    barArmor: $("bar-armor-fill"),
    barStamina: $("bar-stamina-fill"),
    hudRadioPill: $("hud-radio-pill"),
    hudRadioName: $("hud-radio-name"),
    hudBtnWeapons: $("hud-btn-weapons"),
    hudBtnRadio: $("hud-btn-radio"),
    hudBtnPause: $("hud-btn-pause"),
    touchControls: $("touch-controls"),

    fxMuzzle: $("fx-muzzle"),
    fxPolice: $("fx-police"),
    fxDamage: $("fx-damage"),
    fxGlitch: $("fx-glitch"),
    glitchTitle: $("glitch-title"),
    glitchSub: $("glitch-sub"),

    weaponWheel: $("weapon-wheel"),
    weaponWheelSlots: $("weapon-wheel-slots"),
    wheelSelectedName: $("wheel-selected-name"),
    wheelSelectedDesc: $("wheel-selected-desc"),

    radioWheel: $("radio-wheel"),
    radioWheelSlots: $("radio-wheel-slots"),
    radioSelectedName: $("radio-selected-name"),
    radioSelectedDesc: $("radio-selected-desc"),

    pauseMenu: $("pause-menu"),
    pauseSessionTime: $("pause-session-time"),
    pauseInfoTitle: $("pause-info-title"),
    pauseInfoBody: $("pause-info-body"),
    pauseStatKeys: $("pause-stat-keys"),
    pauseStatShots: $("pause-stat-shots"),
    btnResumeGame: $("btn-resume-game"),
    btnPauseMap: $("btn-pause-map"),
    btnPauseSupport: $("btn-pause-support"),
    btnPauseReveal: $("btn-pause-reveal"),
    btnPauseQuit: $("btn-pause-quit"),

    revealOverlay: $("reveal-overlay"),
    revealBustedBanner: $("reveal-busted-banner"),
    revealStamp: $("reveal-stamp"),
    revealRoastLine: $("reveal-roast-line"),
    revealSantaCard: $("reveal-santa-card"),
    revealChristmasTitle: $("reveal-christmas-title"),
    revealMessage: $("reveal-message"),
    statKeys: $("stat-keys"),
    statShots: $("stat-shots"),
    statTime: $("stat-time"),
    giftBox: $("gift-box"),
    giftBoxLabel: $("gift-box-label"),
    giftBoxValue: $("gift-box-value"),
    revealSignature: $("reveal-signature"),
    btnKeepPretending: $("btn-keep-pretending"),
    btnWatchClean: $("btn-watch-clean"),
    btnReplayPrank: $("btn-replay-prank"),
  };

  // =========================================================================
  // COMEDY DATA & WEAPON / RADIO LISTS
  // =========================================================================
  const recipient = CFG.recipientName || "Mihnea";

  const WEAPONS = [
    { name: "GLOCK 19", tag: "Sidearm", desc: "Standard Vice Beach pistol. Totally real bullets.", clip: 30, reserve: 120 },
    { name: "SARMA LAUNCHER", tag: "Heavy RO", desc: "Fires piping-hot sarmale at 900 RPM.", clip: 6, reserve: 42 },
    { name: "SHAORMA CU DE TOATE", tag: "Tactical Heal", desc: "Restores +100 HP and +500% garlic aura.", clip: 1, reserve: 9 },
    { name: "NOKIA 3310", tag: "Throwable", desc: "Indestructible blunt weapon. Breaks concrete.", clip: 1, reserve: 99 },
    { name: "FACTURĂ ENEL", tag: "Psychic DMG", desc: "Instantly bankrupts any Leonida NPC on contact.", clip: 4, reserve: 16 },
    { name: "SECRET SANTA GIFT", tag: "Locked", desc: "Keep playing ~40s to unlock your actual gift.", clip: 0, reserve: 0, locked: true },
  ];

  const RADIOS = [
    { name: "VICE CITY FM", tag: "98.3 MHz", desc: "80s Sunset Synthwave & Neon Heat" },
    { name: "MANELE FM 104.2", tag: "VIP RO", desc: "Fără număr — exclusiv pe serverul din București", manele: true },
    { name: "RADIO LOS SANTOS", tag: "Classic", desc: "West Coast legends & highway anthems" },
    { name: "MIHNEA COPIUM MIX", tag: "24/7 Live", desc: "Lo-fi beats to press WASD to an MP4 file" },
  ];

  const LOADING_TIPS = [
    `Connecting to ${CFG.cloud?.serverName || "Bucharest-EU-East"} (${CFG.cloud?.ispHint || "DIGI 10Gbps Fiber"} Detected)...`,
    `Allocating ${CFG.cloud?.gpuName || "NVIDIA RTX 6090 Ti Cloud Blade"} #07...`,
    "Compiling 418,920 palm tree shaders & Vice Beach humidity physics...",
    "Syncing Leonida traffic AI... still calmer than Piața Victoriei at 18:00.",
    `Loading ${recipient}'s save profile (0% completed, 100% confident)...`,
    "Bypassing Rockstar NDA firewall... please do not tell Take-Two.",
    "Verifying Secret Santa Cloud Key: M1HN-EA26-GTA6-FREE...",
    "Downloading 64 GB of extra RAM directly into your browser tab...",
  ];

  const STREETS = [
    "OCEAN DRIVE · VICE BEACH",
    "WASHINGTON AVE · SOUTH BEACH",
    "LEONIDA KEYS CAUSEWAY",
    "BULEVARDUL UNIRII · VICE SECTOR",
    "STARFISH ISLAND BRIDGE",
    "LITTLE HAVANA · PALM BLVD",
  ];

  const KEY_ROASTS = [
    "Pressing W harder increases character speed by exactly 0%.",
    "Notice: Your protagonist has developed free will and ignored that input.",
    "Cloud Input Assist™ is currently driving better than you anyway.",
    `Pro Tip: ${recipient}, try shouting 'STÂNGA!' at the monitor.`,
    "Steering request received. Character politely declined.",
    "That button worked in GTA V. Here it just builds character.",
  ];

  // =========================================================================
  // APPLICATION STATE
  // =========================================================================
  const state = {
    screen: "launcher",
    overrideSource: null, // Local blob URL or custom URL from ?setup=1
    activeMediaMode: "none", // "video" | "youtube" | "fallback"
    ytPlayer: null,
    hlsInstance: null,

    playing: false,
    paused: false,
    revealed: false,
    prankFinished: false, // Once revealed, user can keep watching without re-triggering reveal
    weaponWheelOpen: false,
    radioWheelOpen: false,
    pointerLocked: false,

    playStartMs: 0,
    playElapsedSec: 0,
    keysPressedCount: 0,
    shotsFired: 0,
    wantedStars: 0,
    cash: 1420,
    stamina: 100,
    armor: 72,
    health: 100,

    weaponIdx: 0,
    ammoInClip: 30,
    ammoReserve: 120,
    radioIdx: 0,

    // Camera micro-parallax & minimap heading
    camX: 0,
    camY: 0,
    targetCamX: 0,
    targetCamY: 0,
    recoilY: 0,
    jumpOffset: 0,
    headingRad: -Math.PI / 2,
    mapScrollY: 0,
    keysDown: new Set(),

    // Escalation milestones fired
    firedMilestones: new Set(),
    lastKeyRoastMs: 0,
    buildClicks: 0,
    buildClickTimer: null,

    loopRaf: null,
    telemetryInterval: null,
    loadingIntervals: [],
  };

  // =========================================================================
  // INITIALIZATION & CONFIG HYDRATION
  // =========================================================================
  function hydrateFromConfig() {
    els.buildTag.textContent = CFG.cloud?.buildVersion || "v0.9.4-LEONIDA-RC2";
    els.launcherServer.textContent = CFG.cloud?.serverName || "Bucharest-EU-East";
    els.launcherPing.textContent = `${CFG.cloud?.basePingMs || 11} ms`;
    els.launcherAccount.textContent = CFG.cloud?.accountHandle || "MIHNEA_VIP";
    els.launcherInvite.textContent = CFG.cloud?.inviteCode || "INVITE #0042-RO";
    els.specGpu.textContent = CFG.cloud?.gpuName || "NVIDIA RTX 6090 Ti (48 GB)";
    els.launcherSubtitle.innerHTML = `Dedicated cloud instance reserved for <strong>${escapeHtml(recipient)}</strong>. Streamed directly from the Bucharest edge cluster with zero local install required.`;

    els.revealStamp.textContent = CFG.reveal?.stampText || "BUSTED";
    els.revealChristmasTitle.textContent = CFG.reveal?.christmasTitle || `MERRY CHRISTMAS, ${recipient.toUpperCase()}`;
    els.revealMessage.textContent = CFG.reveal?.message || "";
    els.revealSignature.textContent = CFG.reveal?.fromSignature || "— Your Secret Santa";

    if (CFG.reveal?.giftBoxValue) {
      els.giftBoxLabel.textContent = CFG.reveal.giftBoxLabel || "REAL SECRET SANTA GIFT";
      els.giftBoxValue.textContent = CFG.reveal.giftBoxValue;
      els.giftBox.classList.remove("hidden");
    } else {
      els.giftBox.classList.add("hidden");
    }

    buildWheelSlots();
    detectTouchAndGamepad();

    // Check URL query param (?setup=1) so host can immediately drop local gta6.mp4
    const params = new URLSearchParams(window.location.search);
    if (params.get("setup") === "1") {
      els.setupDrawer.classList.remove("hidden");
    }
    if (params.get("video")) {
      state.overrideSource = params.get("video");
    }

    // Preload YouTube IFrame API immediately so Launch has zero script-fetch lag
    const initialSource = (state.overrideSource || CFG.video?.source || "").trim();
    if (extractYouTubeId(initialSource)) {
      ensureYouTubeApi();
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function switchScreen(name) {
    state.screen = name;
    Object.entries(screens).forEach(([key, node]) => {
      node.classList.toggle("is-active", key === name);
    });
  }

  // =========================================================================
  // TOUCH & GAMEPAD DETECTION
  // =========================================================================
  function detectTouchAndGamepad() {
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch) {
      els.touchControls.classList.remove("hidden");
      els.specInput.textContent = "Touch Controller (Auto-Mapped)";
      els.pointerPrompt.querySelector(".pointer-prompt-key").textContent = "TAP TO START · USE ON-SCREEN CONTROLS";
    }

    window.addEventListener("gamepadconnected", (e) => {
      const name = (e.gamepad.id || "Controller").slice(0, 26);
      els.specInput.textContent = `Gamepad: ${name}`;
      if (state.playing) {
        showToast("CONTROLLER CONNECTED", `${name} synced with Bucharest Cloud Blade.`, "achievement");
      }
    });
  }

  // Subtle ping fluctuation on launcher for realism
  setInterval(() => {
    if (state.screen !== "launcher") return;
    const base = CFG.cloud?.basePingMs || 11;
    const jitter = Math.floor(Math.random() * 4) - 1;
    els.launcherPing.textContent = `${Math.max(8, base + jitter)} ms`;
  }, 2400);

  // =========================================================================
  // MEDIA SOURCE ENGINE (Local MP4, Direct URL, HLS .m3u8, YouTube Unlisted, Fallback)
  // =========================================================================
  function extractYouTubeId(url) {
    if (!url) return null;
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
    ];
    for (const re of patterns) {
      const match = url.match(re);
      if (match) return match[1];
    }
    return null;
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function initMediaPlayback(preloadMuted = false) {
    stopActiveMedia();

    const rawSource = (state.overrideSource || CFG.video?.source || "").trim();
    const startSec = Number(CFG.video?.startTime || 0);
    const ytId = extractYouTubeId(rawSource);

    if (ytId) {
      await startYouTubePlayer(ytId, startSec, preloadMuted);
      return;
    }

    if (rawSource) {
      const ok = await tryStartHtmlVideo(rawSource, startSec, preloadMuted);
      if (ok) return;
    }

    // Fallback: smooth stylized Vice Beach coastal driving canvas
    state.activeMediaMode = "fallback";
    els.fallbackCanvas.classList.remove("hidden");
    window.ViceFallbackCanvas.start(els.fallbackCanvas);
  }

  async function tryStartHtmlVideo(sourceUrl, startSec, preloadMuted = false) {
    const isHls = /\.m3u8(\?|$)/i.test(sourceUrl);
    const video = els.video;

    try {
      // Quick availability check for relative repo files so missing media/gta6.mp4 fails fast
      if (!sourceUrl.startsWith("blob:") && !/^https?:\/\//i.test(sourceUrl)) {
        const res = await fetch(sourceUrl, { method: "HEAD" });
        if (!res.ok) return false;
      }

      video.classList.remove("hidden");
      video.muted = preloadMuted || AudioFX.isMuted();
      video.volume = CFG.video?.volume ?? 0.85;

      if (isHls && !video.canPlayType("application/vnd.apple.mpegurl")) {
        await loadScriptOnce("https://cdn.jsdelivr.net/npm/hls.js@1.5.15/dist/hls.min.js");
        if (window.Hls && window.Hls.isSupported()) {
          state.hlsInstance = new window.Hls();
          state.hlsInstance.loadSource(sourceUrl);
          state.hlsInstance.attachMedia(video);
        } else {
          video.src = sourceUrl;
        }
      } else {
        video.src = sourceUrl;
      }

      await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error("timeout")), 5000);
        video.onloadedmetadata = () => {
          clearTimeout(timer);
          if (startSec > 0 && startSec < (video.duration || Infinity)) {
            video.currentTime = startSec;
          }
          resolve();
        };
        video.onerror = () => {
          clearTimeout(timer);
          reject(new Error("video error"));
        };
      });

      await video.play().catch(() => {
        video.muted = true;
        return video.play();
      });

      state.activeMediaMode = "video";
      return true;
    } catch (_) {
      video.classList.add("hidden");
      video.removeAttribute("src");
      video.load();
      return false;
    }
  }

  let ytApiReadyPromise = null;
  function ensureYouTubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve(true);
    if (!ytApiReadyPromise) {
      ytApiReadyPromise = new Promise((resolve) => {
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (typeof prev === "function") prev();
          resolve(true);
        };
        loadScriptOnce("https://www.youtube.com/iframe_api").catch(() => resolve(false));
        setTimeout(() => resolve(!!(window.YT && window.YT.Player)), 7000);
      });
    }
    return ytApiReadyPromise;
  }

  async function startYouTubePlayer(videoId, startSec, preloadMuted = false) {
    els.ytWrap.classList.remove("hidden");
    state.activeMediaMode = "youtube";

    const ok = await ensureYouTubeApi();
    if (!ok || !window.YT || !window.YT.Player) {
      els.ytWrap.classList.add("hidden");
      state.activeMediaMode = "fallback";
      els.fallbackCanvas.classList.remove("hidden");
      window.ViceFallbackCanvas.start(els.fallbackCanvas);
      return;
    }

    const playerVars = {
      autoplay: 1,
      mute: 1, // Start muted so browser ALWAYS permits instant autoplay behind the loading screen
      controls: 0,
      disablekb: 1,
      fs: 0,
      iv_load_policy: 3,
      modestbranding: 1,
      rel: 0,
      playsinline: 1,
      loop: 1,
      playlist: videoId,
      start: Math.floor(startSec),
    };
    if (/^https?:$/.test(window.location.protocol)) {
      playerVars.origin = window.location.origin;
    }

    state.ytPlayer = new window.YT.Player("youtube-player", {
      videoId,
      playerVars,
      events: {
        onReady: (ev) => {
          try {
            const iframe = ev.target.getIframe && ev.target.getIframe();
            if (iframe) {
              iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
              iframe.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
            }
            if (preloadMuted || AudioFX.isMuted()) {
              ev.target.mute();
            } else {
              ev.target.unMute();
              ev.target.setVolume(Math.round((CFG.video?.volume ?? 0.85) * 100));
            }
            ev.target.playVideo();
          } catch (_) {}
        },
        onStateChange: (ev) => {
          // Seamless loop fallback in case YouTube playlist loop stalls
          if (window.YT && ev.data === window.YT.PlayerState.ENDED) {
            try {
              ev.target.seekTo(Math.floor(startSec), true);
              ev.target.playVideo();
            } catch (_) {}
          }
        },
        onError: (ev) => {
          console.warn("YouTube embed playback error code:", ev?.data);
          // Graceful fallback so Mihnea never sees a YouTube error logo
          if (state.ytPlayer && state.ytPlayer.destroy) {
            try { state.ytPlayer.destroy(); } catch (_) {}
            state.ytPlayer = null;
            els.ytWrap.innerHTML = '<div id="youtube-player"></div>';
          }
          els.ytWrap.classList.add("hidden");
          state.activeMediaMode = "fallback";
          els.fallbackCanvas.classList.remove("hidden");
          window.ViceFallbackCanvas.start(els.fallbackCanvas);
        },
      },
    });
  }

  function ensureMediaAudioAndPlaying() {
    const vol = CFG.video?.volume ?? 0.85;
    if (state.activeMediaMode === "video") {
      els.video.muted = AudioFX.isMuted();
      els.video.volume = vol;
      if (els.video.paused && !state.paused) {
        els.video.play().catch(() => {});
      }
    } else if (state.activeMediaMode === "youtube" && state.ytPlayer) {
      try {
        if (AudioFX.isMuted()) {
          state.ytPlayer.mute();
        } else {
          state.ytPlayer.unMute();
          state.ytPlayer.setVolume(Math.round(vol * 100));
        }
        if (!state.paused) {
          state.ytPlayer.playVideo();
        }
      } catch (_) {}
    }
  }

  function setMediaPlaybackRate(rate) {
    if (state.activeMediaMode === "video") {
      try { els.video.playbackRate = rate; } catch (_) {}
    } else if (state.activeMediaMode === "youtube" && state.ytPlayer?.setPlaybackRate) {
      try { state.ytPlayer.setPlaybackRate(rate); } catch (_) {}
    } else if (state.activeMediaMode === "fallback") {
      window.ViceFallbackCanvas.setSpeed(rate);
    }
  }

  function setMediaPaused(shouldPause) {
    if (state.activeMediaMode === "video") {
      if (shouldPause) els.video.pause();
      else els.video.play().catch(() => {});
    } else if (state.activeMediaMode === "youtube" && state.ytPlayer) {
      try {
        if (shouldPause) state.ytPlayer.pauseVideo();
        else state.ytPlayer.playVideo();
      } catch (_) {}
    } else if (state.activeMediaMode === "fallback") {
      window.ViceFallbackCanvas.setSpeed(shouldPause ? 0 : 1);
    }
  }

  function stopActiveMedia() {
    if (state.hlsInstance) {
      state.hlsInstance.destroy();
      state.hlsInstance = null;
    }
    els.video.pause();
    els.video.classList.add("hidden");

    if (state.ytPlayer && state.ytPlayer.destroy) {
      try { state.ytPlayer.destroy(); } catch (_) {}
      state.ytPlayer = null;
      els.ytWrap.innerHTML = '<div id="youtube-player"></div>';
    }
    els.ytWrap.classList.add("hidden");

    window.ViceFallbackCanvas.stop();
    els.fallbackCanvas.classList.add("hidden");
    state.activeMediaMode = "none";
  }

  // =========================================================================
  // STAGE 2: CLASSIC GTA LOADING SEQUENCE
  // =========================================================================
  function startLoadingSequence() {
    AudioFX.ensureContext();
    AudioFX.playUiConfirm();

    // Request fullscreen politely (fails silently if blocked)
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }

    resetGameSessionState();
    switchScreen("loading");
    // Pre-warm the gameplay video muted behind the opaque loading screen so
    // YouTube finishes buffering & clears its title overlay before Mihnea sees it.
    screens.game.classList.add("is-preloading");
    initMediaPlayback(true);
    AudioFX.startLoadingMusic();

    const totalMs = Math.max(4000, (CFG.timing?.loadingDurationSec || 11.5) * 1000);
    const startTs = performance.now();
    let activeSlide = 0;

    els.loadingSlides.forEach((img, idx) => img.classList.toggle("is-visible", idx === 0));
    els.loadingTip.textContent = LOADING_TIPS[0];
    els.loadingPhase.textContent = "CONNECTING TO CLOUD NODE";
    els.loadingPercent.textContent = "0%";
    els.loadingBarFill.style.width = "0%";

    // Rotate painted GTA slides
    const slideTimer = setInterval(() => {
      activeSlide = (activeSlide + 1) % els.loadingSlides.length;
      els.loadingSlides.forEach((img, idx) => {
        img.classList.toggle("is-visible", idx === activeSlide);
      });
    }, Math.max(2600, Math.floor(totalMs / 3)));

    // Progress animation with comedic 99% pause on "Downloading extra RAM"
    const progressTimer = setInterval(() => {
      const elapsed = performance.now() - startTs;
      const ratio = Math.min(1, elapsed / totalMs);

      let pct;
      if (ratio < 0.84) {
        pct = Math.floor((ratio / 0.84) * 98);
      } else if (ratio < 0.96) {
        pct = 99;
      } else {
        pct = 100;
      }

      els.loadingPercent.textContent = `${pct}%`;
      els.loadingBarFill.style.width = `${pct}%`;
      els.loadingRamStat.textContent = `VRAM ${(pct * 0.472).toFixed(1)} / 48.0 GB`;

      const tipIdx = Math.min(LOADING_TIPS.length - 1, Math.floor(ratio * LOADING_TIPS.length));
      els.loadingTip.textContent = LOADING_TIPS[tipIdx];

      if (pct < 30) els.loadingPhase.textContent = "HANDSHAKING BUCHAREST NODE";
      else if (pct < 65) els.loadingPhase.textContent = "LOADING VICE BEACH ASSETS";
      else if (pct < 99) els.loadingPhase.textContent = "SYNCING LEONIDA AI";
      else if (pct === 99) els.loadingPhase.textContent = "DOWNLOADING EXTRA RAM";
      else els.loadingPhase.textContent = "STREAM READY · ENTERING SESSION";

      if (ratio >= 1) {
        clearLoadingTimers();
        enterLiveGame();
      }
    }, 120);

    state.loadingIntervals.push(slideTimer, progressTimer);
  }

  function clearLoadingTimers() {
    state.loadingIntervals.forEach((t) => clearInterval(t));
    state.loadingIntervals = [];
  }

  // =========================================================================
  // STAGE 3: LIVE FAKE-PLAYABLE STREAM
  // =========================================================================
  async function enterLiveGame() {
    AudioFX.stopLoadingMusic();
    screens.game.classList.remove("is-preloading");
    switchScreen("game");

    if (state.activeMediaMode === "none") {
      await initMediaPlayback(false);
    } else {
      ensureMediaAudioAndPlaying();
    }

    state.playing = true;
    state.playStartMs = performance.now();

    els.inputShield.focus();
    showToast("CLOUD SESSION LIVE", `Connected to ${CFG.cloud?.serverName || "Bucharest-EU-East"} · 11 ms. Click viewport to lock mouse.`, "normal");

    startGameLoop();
    startTelemetryLoop();
  }

  function resetGameSessionState() {
    state.playing = false;
    state.paused = false;
    state.revealed = false;
    state.prankFinished = false;
    state.weaponWheelOpen = false;
    state.radioWheelOpen = false;
    state.playElapsedSec = 0;
    state.keysPressedCount = 0;
    state.shotsFired = 0;
    state.wantedStars = 0;
    state.cash = 1420;
    state.stamina = 100;
    state.armor = 72;
    state.health = 100;
    state.weaponIdx = 0;
    state.ammoInClip = WEAPONS[0].clip;
    state.ammoReserve = WEAPONS[0].reserve;
    state.firedMilestones.clear();
    state.keysDown.clear();
    state.camX = 0;
    state.camY = 0;
    state.targetCamX = 0;
    state.targetCamY = 0;

    els.cameraRig.classList.remove("is-slowmo", "is-degraded", "is-busted");
    els.fxPolice.classList.remove("is-active");
    els.fxGlitch.classList.add("hidden");
    els.revealOverlay.classList.add("hidden");
    els.revealBustedBanner.classList.remove("hidden");
    els.revealSantaCard.classList.add("hidden");
    els.pauseMenu.classList.add("hidden");
    els.weaponWheel.classList.add("hidden");
    els.radioWheel.classList.add("hidden");
    els.gameHud.classList.remove("is-hidden");
    els.cleanWatchBar.classList.add("hidden");
    els.pointerPrompt.classList.remove("is-hidden");
    els.hudToasts.innerHTML = "";
    els.telTemp.classList.remove("is-hot");

    updateHudValues();
  }

  // =========================================================================
  // INTERACTIVE HUD, TOASTS, MINIMAP & WHEELS
  // =========================================================================
  function showToast(head, body, variant = "normal") {
    const el = document.createElement("div");
    el.className = `gta-toast${variant === "alert" ? " is-alert" : variant === "achievement" ? " is-achievement" : ""}`;
    el.innerHTML = `<span class="gta-toast-head">${escapeHtml(head)}</span>${escapeHtml(body)}`;
    els.hudToasts.appendChild(el);

    // Keep max 3 stacked toasts
    while (els.hudToasts.children.length > 3) {
      els.hudToasts.firstElementChild.remove();
    }

    setTimeout(() => {
      el.classList.add("is-leaving");
      setTimeout(() => el.remove(), 300);
    }, 4400);
  }

  function updateHudValues() {
    const w = WEAPONS[state.weaponIdx];
    els.hudWeaponName.textContent = w.name;
    els.hudAmmo.innerHTML = `${state.ammoInClip} <small>/ ${state.ammoReserve}</small>`;
    els.hudCash.textContent = `$${state.cash.toLocaleString("en-US")}`;
    els.barHealth.style.width = `${state.health}%`;
    els.barArmor.style.width = `${state.armor}%`;
    els.barStamina.style.width = `${state.stamina}%`;

    const starNodes = els.hudStars.querySelectorAll(".star");
    starNodes.forEach((node, idx) => {
      node.classList.toggle("is-lit", idx < state.wantedStars);
    });
    els.hudStars.classList.toggle("is-flashing", state.wantedStars > 0);
    els.fxPolice.classList.toggle("is-active", state.wantedStars >= 3);

    if (state.wantedStars >= 2 && state.playing && !state.paused && !state.revealed) {
      AudioFX.startSiren();
    } else {
      AudioFX.stopSiren();
    }
  }

  function buildWheelSlots() {
    els.weaponWheelSlots.innerHTML = "";
    WEAPONS.forEach((weapon, idx) => {
      const angle = (idx / WEAPONS.length) * Math.PI * 2 - Math.PI / 2;
      const radiusPct = 38;
      const x = 50 + Math.cos(angle) * radiusPct;
      const y = 50 + Math.sin(angle) * radiusPct;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wheel-slot" + (idx === state.weaponIdx ? " is-selected" : "");
      btn.style.left = `${x}%`;
      btn.style.top = `${y}%`;
      btn.innerHTML = `
        <span class="wheel-slot-key">[${idx + 1}]</span>
        <span class="wheel-slot-name">${escapeHtml(weapon.name)}</span>
        <span class="wheel-slot-tag">${escapeHtml(weapon.tag)}</span>
      `;
      btn.addEventListener("mouseenter", () => previewWeapon(idx));
      btn.addEventListener("click", () => selectWeapon(idx));
      els.weaponWheelSlots.appendChild(btn);
    });

    els.radioWheelSlots.innerHTML = "";
    RADIOS.forEach((station, idx) => {
      const angle = (idx / RADIOS.length) * Math.PI * 2 - Math.PI / 2;
      const radiusPct = 37;
      const x = 50 + Math.cos(angle) * radiusPct;
      const y = 50 + Math.sin(angle) * radiusPct;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wheel-slot" + (idx === state.radioIdx ? " is-selected" : "");
      btn.style.left = `${x}%`;
      btn.style.top = `${y}%`;
      btn.innerHTML = `
        <span class="wheel-slot-key">${escapeHtml(station.tag)}</span>
        <span class="wheel-slot-name">${escapeHtml(station.name)}</span>
      `;
      btn.addEventListener("mouseenter", () => {
        els.radioSelectedName.textContent = station.name;
        els.radioSelectedDesc.textContent = station.desc;
        AudioFX.playUiTick();
      });
      btn.addEventListener("click", () => selectRadio(idx));
      els.radioWheelSlots.appendChild(btn);
    });
  }

  function previewWeapon(idx) {
    const w = WEAPONS[idx];
    els.wheelSelectedName.textContent = w.name;
    els.wheelSelectedDesc.textContent = w.desc;
    AudioFX.playUiTick();
  }

  function selectWeapon(idx) {
    const w = WEAPONS[idx];
    if (w.locked && !state.prankFinished) {
      AudioFX.playUiTick();
      showToast("ITEM LOCKED", "Keep trying to drive the MP4 for a few more seconds to unlock.", "alert");
      return;
    }
    state.weaponIdx = idx;
    state.ammoInClip = w.clip;
    state.ammoReserve = w.reserve;
    updateHudValues();
    Array.from(els.weaponWheelSlots.children).forEach((el, i) => el.classList.toggle("is-selected", i === idx));
    toggleWeaponWheel(false);
    showToast("WEAPON EQUIPPED", `${w.name} — ${w.desc}`, "normal");
  }

  function selectRadio(idx) {
    const station = RADIOS[idx];
    state.radioIdx = idx;
    Array.from(els.radioWheelSlots.children).forEach((el, i) => el.classList.toggle("is-selected", i === idx));
    els.hudRadioName.textContent = station.name;
    els.hudRadioPill.classList.remove("hidden");
    AudioFX.playRadioSwitch(!!station.manele);
    toggleRadioWheel(false);
    showToast("RADIO TUNED", `${station.name} — ${station.desc}`, "achievement");
  }

  function toggleWeaponWheel(open) {
    if (!state.playing || state.paused || state.revealed) return;
    state.weaponWheelOpen = open;
    els.weaponWheel.classList.toggle("hidden", !open);
    els.cameraRig.classList.toggle("is-slowmo", open);
    setMediaPlaybackRate(open ? 0.25 : 1);
    if (open) {
      if (document.pointerLockElement) document.exitPointerLock();
      AudioFX.playWheelOpen();
      previewWeapon(state.weaponIdx);
    }
  }

  function toggleRadioWheel(open) {
    if (!state.playing || state.paused || state.revealed) return;
    state.radioWheelOpen = open;
    els.radioWheel.classList.toggle("hidden", !open);
    if (open) {
      if (document.pointerLockElement) document.exitPointerLock();
      AudioFX.playWheelOpen();
    }
  }

  function togglePauseMenu(open) {
    if (!state.playing || state.revealed) return;
    state.paused = open;
    els.pauseMenu.classList.toggle("hidden", !open);
    setMediaPaused(open);
    if (open) {
      if (document.pointerLockElement) document.exitPointerLock();
      AudioFX.stopSiren();
      AudioFX.playUiTick();
      const mins = String(Math.floor(state.playElapsedSec / 60)).padStart(2, "0");
      const secs = String(Math.floor(state.playElapsedSec % 60)).padStart(2, "0");
      els.pauseSessionTime.textContent = `${mins}:${secs}`;
      els.pauseStatKeys.textContent = String(state.keysPressedCount);
      els.pauseStatShots.textContent = String(state.shotsFired);
    } else {
      updateHudValues();
      els.inputShield.focus();
    }
  }

  // =========================================================================
  // FAKE INTERACTIVE ACTIONS (SHOOT, RELOAD, HONK, JUMP, STEAL CAR)
  // =========================================================================
  function triggerShoot() {
    if (!state.playing || state.paused || state.revealed || state.weaponWheelOpen || state.radioWheelOpen) return;
    const weapon = WEAPONS[state.weaponIdx];

    if (weapon.name.includes("SHAORMA")) {
      AudioFX.playGunshot(weapon.name);
      state.health = 100;
      state.armor = 100;
      showToast("DELICIOUS", "Ate Shaorma cu de toate (+100 HP, +100% Garlic Shield).", "achievement");
      updateHudValues();
      return;
    }

    if (weapon.name.includes("SECRET SANTA")) {
      AudioFX.playUiConfirm();
      state.cash += 10000;
      showToast("SECRET SANTA BONUS", "+$10,000 Vice Dollars (non-refundable, zero street value).", "achievement");
      updateHudValues();
      return;
    }

    if (state.ammoInClip <= 0) {
      triggerReload();
      return;
    }

    state.shotsFired++;
    state.ammoInClip--;
    state.recoilY = -14;
    state.targetCamY -= 5;

    AudioFX.playGunshot(weapon.name);
    els.fxMuzzle.classList.add("is-flash");
    els.hudCrosshair.classList.add("is-firing");
    setTimeout(() => {
      els.fxMuzzle.classList.remove("is-flash");
      els.hudCrosshair.classList.remove("is-firing");
    }, 90);

    if (state.shotsFired === 3 && state.wantedStars < 1) {
      state.wantedStars = 1;
      showToast("WANTED LEVEL INCREASED", "Vice Beach PD spotted you shooting at thin air.", "alert");
    } else if (state.shotsFired === 8 && state.wantedStars < 3) {
      state.wantedStars = 3;
      showToast("3 STARS · HELICOPTER INBOUND", "Bro you are shooting at an MP4 file, relax.", "alert");
    } else if (state.shotsFired === 15) {
      state.cash = Math.max(0, state.cash - 150);
      showToast("PROPERTY DAMAGE", "-$150 fined for emotional damage to your mouse.", "alert");
    }

    updateHudValues();
  }

  function triggerReload() {
    if (!state.playing || state.paused || state.revealed) return;
    const w = WEAPONS[state.weaponIdx];
    AudioFX.playReload();
    state.ammoInClip = w.clip;
    state.ammoReserve = Math.max(w.clip, state.ammoReserve - Math.min(w.clip, 12));
    updateHudValues();
  }

  function triggerHonk() {
    if (!state.playing || state.paused || state.revealed) return;
    AudioFX.playHorn();
    state.keysPressedCount++;
    showToast("HORN", "Honked aggressively like an E46 on Autostrada Soarelui.", "normal");
  }

  function triggerJump() {
    if (!state.playing || state.paused || state.revealed) return;
    AudioFX.playScreech();
    state.jumpOffset = -18;
    setTimeout(() => { state.jumpOffset = 0; }, 160);
  }

  // =========================================================================
  // GAME LOOP: MICRO-PARALLAX, MINIMAP RENDERER, GAMEPAD & ESCALATION TIMELINE
  // =========================================================================
  function startGameLoop() {
    cancelAnimationFrame(state.loopRaf);
    const mapCtx = els.minimapCanvas.getContext("2d");

    const tick = () => {
      if (!state.playing) return;

      if (!state.paused && !state.revealed) {
        state.playElapsedSec = (performance.now() - state.playStartMs) / 1000;

        // Keyboard steering influences minimap rotation + subtle camera parallax
        const left = state.keysDown.has("KeyA") || state.keysDown.has("ArrowLeft");
        const right = state.keysDown.has("KeyD") || state.keysDown.has("ArrowRight");
        const fwd = state.keysDown.has("KeyW") || state.keysDown.has("ArrowUp");
        const back = state.keysDown.has("KeyS") || state.keysDown.has("ArrowDown");
        const sprint = state.keysDown.has("ShiftLeft") || state.keysDown.has("ShiftRight");

        if (left) {
          state.headingRad -= 0.04;
          state.targetCamX = Math.min(18, state.targetCamX + 1.1);
        }
        if (right) {
          state.headingRad += 0.04;
          state.targetCamX = Math.max(-18, state.targetCamX - 1.1);
        }
        if (fwd) {
          state.targetCamY = Math.max(-12, state.targetCamY - 0.8);
          state.mapScrollY += sprint ? 1.8 : 1.0;
        } else if (back) {
          state.targetCamY = Math.min(12, state.targetCamY + 0.8);
          state.mapScrollY -= 0.6;
        } else {
          state.mapScrollY += 0.45;
        }

        // Sprint boosts playback speed subtly for tactile illusion!
        if (!state.weaponWheelOpen) {
          if (sprint && fwd && state.stamina > 5) {
            state.stamina = Math.max(0, state.stamina - 0.35);
            setMediaPlaybackRate(1.14);
          } else {
            state.stamina = Math.min(100, state.stamina + 0.18);
            setMediaPlaybackRate(1.0);
          }
          els.barStamina.style.width = `${state.stamina}%`;
        }

        // Poll connected PS5/Xbox controller via Web Gamepad API
        pollGamepad();

        // Smooth camera spring + decay back to center
        state.targetCamX *= 0.94;
        state.targetCamY *= 0.94;
        state.recoilY *= 0.78;
        state.camX += (state.targetCamX - state.camX) * 0.14;
        state.camY += (state.targetCamY - state.camY) * 0.14;

        els.cameraRig.style.transform = `translate3d(${state.camX.toFixed(1)}px, ${(state.camY + state.recoilY + state.jumpOffset).toFixed(1)}px, 0) scale(1.04)`;

        // Render live GTA Radar/Minimap
        drawMinimap(mapCtx, els.minimapCanvas.width, els.minimapCanvas.height);

        // Run comedic escalation milestones
        checkPrankEscalation();
      }

      state.loopRaf = requestAnimationFrame(tick);
    };

    state.loopRaf = requestAnimationFrame(tick);
  }

  let lastPadFire = false;
  function pollGamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && pads[0];
    if (!pad) return;

    const ax = pad.axes[0] || 0;
    const ay = pad.axes[1] || 0;
    if (Math.abs(ax) > 0.25) {
      state.headingRad += ax * 0.05;
      state.targetCamX = -ax * 16;
      state.keysPressedCount += 0.08;
    }
    if (Math.abs(ay) > 0.25) {
      state.targetCamY = -ay * 10;
    }
    const r2 = pad.buttons[7]?.pressed || pad.buttons[0]?.pressed;
    if (r2 && !lastPadFire) triggerShoot();
    lastPadFire = !!r2;
  }

  function drawMinimap(ctx, w, h) {
    ctx.fillStyle = "#171d26";
    ctx.fillRect(0, 0, w, h);

    // Coastal water strip on right edge of radar
    ctx.fillStyle = "#143844";
    ctx.fillRect(w * 0.74, 0, w * 0.26, h);

    // Scrolling street blocks
    const scroll = state.mapScrollY % 36;
    ctx.strokeStyle = "#2b3442";
    ctx.lineWidth = 6;
    for (let y = -36 + scroll; y < h + 36; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w * 0.76, y);
      ctx.stroke();
    }
    for (let x = 24; x < w * 0.76; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    // Golden GPS route line
    ctx.strokeStyle = "#f4a93b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.56);
    ctx.lineTo(w * 0.5, h * 0.26);
    ctx.lineTo(w * 0.24, h * 0.26);
    ctx.stroke();

    // Chasing police blips if wanted
    if (state.wantedStars > 0) {
      const t = performance.now() / 400;
      for (let i = 0; i < Math.min(4, state.wantedStars); i++) {
        const px = w * 0.5 + Math.cos(t + i * 1.7) * (34 + i * 10);
        const py = h * 0.55 + Math.sin(t * 0.9 + i * 1.4) * (24 + i * 7);
        ctx.fillStyle = Math.floor(t * 2 + i) % 2 === 0 ? "#2b7fff" : "#e5484d";
        ctx.beginPath();
        ctx.arc(px, py, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Player vision cone + arrow in center
    const cx = w * 0.5;
    const cy = h * 0.56;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(state.headingRad + Math.PI / 2);

    ctx.fillStyle = "rgba(245, 242, 235, 0.14)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 34, -Math.PI * 0.72, -Math.PI * 0.28);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#f5f2eb";
    ctx.strokeStyle = "#0b0c10";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(6, 6);
    ctx.lineTo(0, 3);
    ctx.lineTo(-6, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function startTelemetryLoop() {
    clearInterval(state.telemetryInterval);
    let streetIdx = 0;

    state.telemetryInterval = setInterval(() => {
      if (!state.playing || state.paused || state.revealed) return;
      const s = state.playElapsedSec;

      // Rotate street name occasionally
      if (Math.random() < 0.22) {
        streetIdx = (streetIdx + 1) % STREETS.length;
        els.hudStreet.textContent = STREETS[streetIdx];
      }

      if (s < 28 || state.prankFinished) {
        const fps = 116 + Math.floor(Math.random() * 6);
        const ping = (CFG.cloud?.basePingMs || 11) + Math.floor(Math.random() * 4);
        const temp = 60 + Math.floor(s * 0.6);
        els.telFps.textContent = `${fps} FPS`;
        els.telPing.textContent = `${ping} ms`;
        els.telRes.textContent = "4K HDR";
        els.telTemp.textContent = `${Math.min(79, temp)}°C`;
        els.telTemp.classList.remove("is-hot");
      } else if (s < 37) {
        els.telFps.textContent = `${42 + Math.floor(Math.random() * 18)} FPS`;
        els.telPing.textContent = `${180 + Math.floor(Math.random() * 240)} ms`;
        els.telRes.textContent = "720p";
        els.telTemp.textContent = `${96 + Math.floor(Math.random() * 14)}°C`;
        els.telTemp.classList.add("is-hot");
      } else {
        els.telFps.textContent = "11 FPS";
        els.telPing.textContent = "999 ms";
        els.telRes.textContent = "144p";
        els.telTemp.textContent = "114°C";
        els.telTemp.classList.add("is-hot");
      }
    }, 950);
  }

  function milestone(key, fn) {
    if (state.firedMilestones.has(key)) return;
    state.firedMilestones.add(key);
    fn();
  }

  function checkPrankEscalation() {
    if (state.prankFinished) return;

    const s = state.playElapsedSec;
    const revealTarget = CFG.timing?.revealAfterSec || 44;
    const earlyMin = CFG.timing?.minPlayBeforeInputRevealSec || 26;
    const mashLimit = CFG.timing?.mashThresholdForEarlyReveal || 95;

    if (s >= 7) {
      milestone("m7", () => {
        showToast("TIP", "Hold TAB to open the Weapon Wheel or press Q for Leonida Radio.", "normal");
      });
    }

    if (s >= 15) {
      milestone("m15", () => {
        showToast("INPUT SYNC WARNING", "Character has developed free will. Steering input politely ignored.", "alert");
      });
    }

    if (s >= 23 || state.keysPressedCount >= 35) {
      milestone("m23", () => {
        showToast(
          "ACHIEVEMENT UNLOCKED",
          `Backseat Gamer — ${recipient} pressed ${Math.max(12, Math.floor(state.keysPressedCount))} keys with 0% effect.`,
          "achievement"
        );
      });
    }

    if (s >= 30) {
      milestone("m30", () => {
        state.wantedStars = 5;
        updateHudValues();
        showToast("5 STARS · ROCKSTAR LEGAL TEAM", "Take-Two lawyers deployed to Bucharest. Cease & desist inbound.", "alert");
      });
    }

    if (s >= 36) {
      milestone("m36", () => {
        showToast("BLADE OVERHEATING · 114°C", "RTX 6090 Ti is currently frying mici. Stream integrity critical.", "alert");
        els.cameraRig.classList.add("is-degraded");
      });
    }

    const shouldReveal =
      s >= revealTarget ||
      (s >= earlyMin && state.keysPressedCount >= mashLimit);

    if (shouldReveal) {
      milestone("reveal", () => triggerMeltdownAndReveal());
    }
  }

  // =========================================================================
  // STAGE 4: STREAM MELTDOWN → "BUSTED" → SECRET SANTA REVEAL
  // =========================================================================
  function triggerMeltdownAndReveal(instant = false) {
    if (state.revealed) return;
    state.revealed = true;
    state.prankFinished = true;
    state.weaponWheelOpen = false;
    state.radioWheelOpen = false;
    state.paused = false;

    els.weaponWheel.classList.add("hidden");
    els.radioWheel.classList.add("hidden");
    els.pauseMenu.classList.add("hidden");
    if (document.pointerLockElement) document.exitPointerLock();

    const showBustedNow = () => {
      els.fxGlitch.classList.add("hidden");
      els.cameraRig.classList.remove("is-degraded");
      els.cameraRig.classList.add("is-busted");
      els.gameHud.classList.add("is-hidden");
      setMediaPlaybackRate(0.35);

      AudioFX.playBustedSting();

      // Populate live roast stats
      const totalKeys = Math.max(1, Math.round(state.keysPressedCount));
      const elapsedStr = `${state.playElapsedSec.toFixed(1)}s`;
      els.statKeys.textContent = String(totalKeys);
      els.statShots.textContent = String(state.shotsFired);
      els.statTime.textContent = elapsedStr;
      els.revealRoastLine.textContent =
        (CFG.reveal?.roastHeadline || `YOU JUST PLAYED AN MP4 FILE, ${recipient.toUpperCase()}`).replace("{seconds}", elapsedStr);

      els.revealOverlay.classList.remove("hidden");
      els.revealBustedBanner.classList.remove("hidden");
      els.revealSantaCard.classList.add("hidden");

      setTimeout(() => {
        els.revealBustedBanner.classList.add("hidden");
        els.revealSantaCard.classList.remove("hidden");
      }, 2600);
    };

    if (instant) {
      showBustedNow();
      return;
    }

    // Brief 2.2s fake GPU meltdown / buffering glitch right before BUSTED!
    els.fxGlitch.classList.remove("hidden");
    els.cameraRig.classList.add("is-degraded");
    AudioFX.playUiTick();
    setTimeout(showBustedNow, 2200);
  }

  // =========================================================================
  // EVENT LISTENERS (LAUNCHER, INPUTS, WHEELS, PAUSE, REVEAL)
  // =========================================================================
  els.btnLaunch.addEventListener("click", startLoadingSequence);

  els.btnMuteLauncher.addEventListener("click", () => {
    const isNowMuted = AudioFX.setMuted(!AudioFX.isMuted());
    els.btnMuteLauncher.classList.toggle("is-muted", isNowMuted);
  });

  // Settings Modal
  els.btnOpenSettings.addEventListener("click", () => {
    AudioFX.playUiTick();
    els.settingsModal.classList.remove("hidden");
  });
  els.btnCloseSettings.addEventListener("click", () => els.settingsModal.classList.add("hidden"));
  els.btnSaveSettings.addEventListener("click", () => {
    AudioFX.playUiConfirm();
    els.specProfile.textContent = `${els.setResolution.value} · ${els.setRaytracing.value.split(" ")[0].toUpperCase()}`;
    els.settingsFeedback.textContent = "Saved to Bucharest Cloud Profile.";
    els.settingsModal.classList.add("hidden");
  });

  // Hidden Host Setup Drawer (triple-click build version OR ?setup=1)
  els.buildTag.addEventListener("click", () => {
    state.buildClicks++;
    clearTimeout(state.buildClickTimer);
    state.buildClickTimer = setTimeout(() => { state.buildClicks = 0; }, 700);
    if (state.buildClicks >= 3) {
      state.buildClicks = 0;
      els.setupDrawer.classList.remove("hidden");
    }
  });
  els.btnCloseSetup.addEventListener("click", () => els.setupDrawer.classList.add("hidden"));

  els.setupFileInput.addEventListener("change", (ev) => {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    state.overrideSource = URL.createObjectURL(file);
    els.setupStatus.textContent = `Loaded local preview: ${file.name} (${(file.size / (1024 * 1024)).toFixed(1)} MB). Click Launch Cloud Session!`;
  });

  els.btnApplyUrl.addEventListener("click", () => {
    const val = els.setupUrlInput.value.trim();
    if (!val) return;
    state.overrideSource = val;
    els.setupStatus.textContent = `Applied source URL. Click Launch Cloud Session to test!`;
  });

  // Pointer Lock & Viewport Mouse Actions
  els.inputShield.addEventListener("click", () => {
    if (!state.playing || state.paused || state.revealed) return;
    AudioFX.ensureContext();
    ensureMediaAudioAndPlaying();
    const promptWasVisible = !els.pointerPrompt.classList.contains("is-hidden");
    els.pointerPrompt.classList.add("is-hidden");

    if (document.pointerLockElement !== els.inputShield && els.inputShield.requestPointerLock) {
      try {
        const res = els.inputShield.requestPointerLock();
        if (res && typeof res.catch === "function") res.catch(() => {});
      } catch (_) {}
      // If prompt was already hidden (e.g. pointer lock blocked by browser), still let clicks shoot
      if (!promptWasVisible) triggerShoot();
    } else if (!state.pointerLocked) {
      triggerShoot();
    }
  });

  els.inputShield.addEventListener("mousedown", (ev) => {
    if (!state.playing || state.paused || state.revealed) return;
    if (ev.button === 0 && document.pointerLockElement === els.inputShield) {
      triggerShoot();
    }
  });

  document.addEventListener("pointerlockchange", () => {
    state.pointerLocked = document.pointerLockElement === els.inputShield;
    els.pointerPrompt.classList.toggle("is-hidden", state.pointerLocked);
  });

  document.addEventListener("mousemove", (ev) => {
    if (!state.playing || state.paused || state.revealed || state.weaponWheelOpen || state.radioWheelOpen) return;
    if (state.pointerLocked) {
      state.targetCamX = Math.max(-22, Math.min(22, state.targetCamX - ev.movementX * 0.08));
      state.targetCamY = Math.max(-14, Math.min(14, state.targetCamY - ev.movementY * 0.06));
      state.headingRad += ev.movementX * 0.0045;
    } else {
      const nx = (ev.clientX / window.innerWidth - 0.5) * -14;
      const ny = (ev.clientY / window.innerHeight - 0.5) * -8;
      state.targetCamX = nx;
      state.targetCamY = ny;
    }
  });

  // Keyboard Controls
  document.addEventListener("keydown", (ev) => {
    if (!state.playing || state.revealed) return;

    if (ev.code === "Escape" || ev.code === "KeyP") {
      ev.preventDefault();
      if (state.weaponWheelOpen) toggleWeaponWheel(false);
      else if (state.radioWheelOpen) toggleRadioWheel(false);
      else togglePauseMenu(!state.paused);
      return;
    }

    if (state.paused) return;

    if (ev.code === "Tab") {
      ev.preventDefault();
      toggleWeaponWheel(!state.weaponWheelOpen);
      return;
    }

    if (ev.code === "KeyQ") {
      ev.preventDefault();
      toggleRadioWheel(!state.radioWheelOpen);
      return;
    }

    // Number keys 1-6 quick weapon select
    if (ev.code.startsWith("Digit")) {
      const idx = Number(ev.code.replace("Digit", "")) - 1;
      if (idx >= 0 && idx < WEAPONS.length) {
        selectWeapon(idx);
        return;
      }
    }

    if (!ev.repeat) {
      ensureMediaAudioAndPlaying();
      state.keysPressedCount++;
      state.keysDown.add(ev.code);

      if (ev.code === "KeyR") triggerReload();
      else if (ev.code === "KeyH") triggerHonk();
      else if (ev.code === "Space") {
        ev.preventDefault();
        triggerJump();
      } else if (ev.code === "KeyF" || ev.code === "KeyE") {
        AudioFX.playUiTick();
        showToast("VEHICLE ACTION", "Tried to steal car. Character refused (Skill Issue).", "normal");
      } else if (
        ["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(ev.code)
      ) {
        // After 14 seconds, occasionally drop cheeky gaslighting tips when he mashes WASD
        const now = performance.now();
        if (state.playElapsedSec >= 14 && now - state.lastKeyRoastMs > 5800) {
          state.lastKeyRoastMs = now;
          const msg = KEY_ROASTS[Math.floor(Math.random() * KEY_ROASTS.length)];
          showToast("CLOUD INPUT", msg, "normal");
        }
      }
    }
  });

  document.addEventListener("keyup", (ev) => {
    state.keysDown.delete(ev.code);
  });

  // HUD Quick Buttons
  els.hudBtnWeapons.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleWeaponWheel(!state.weaponWheelOpen);
  });
  els.hudBtnRadio.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleRadioWheel(!state.radioWheelOpen);
  });
  els.hudBtnPause.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePauseMenu(true);
  });

  // Touch Controls Binding
  els.touchControls.querySelectorAll(".touch-btn").forEach((btn) => {
    const key = btn.dataset.key;
    const action = btn.dataset.action;

    const onDown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      AudioFX.ensureContext();
      ensureMediaAudioAndPlaying();
      els.pointerPrompt.classList.add("is-hidden");
      if (key) {
        state.keysDown.add(key);
        state.keysPressedCount++;
      } else if (action === "shoot") triggerShoot();
      else if (action === "honk") triggerHonk();
      else if (action === "weapons") toggleWeaponWheel(!state.weaponWheelOpen);
      else if (action === "radio") toggleRadioWheel(!state.radioWheelOpen);
    };

    const onUp = () => {
      if (key) state.keysDown.delete(key);
    };

    btn.addEventListener("touchstart", onDown, { passive: false });
    btn.addEventListener("touchend", onUp);
    btn.addEventListener("mousedown", onDown);
    btn.addEventListener("mouseup", onUp);
  });

  // Pause Menu Actions
  els.btnResumeGame.addEventListener("click", () => togglePauseMenu(false));
  els.btnPauseMap.addEventListener("click", () => {
    AudioFX.playUiTick();
    els.pauseInfoTitle.textContent = "LEONIDA & BUCHAREST GPS";
    els.pauseInfoBody.textContent =
      "Current Route: Vice Beach -> Piața Unirii (ETA: 11 hours with current traffic, or instant if you realize this is a video).";
  });
  els.btnPauseSupport.addEventListener("click", () => {
    AudioFX.playUiTick();
    els.pauseInfoTitle.textContent = "ROCKSTAR SUPPORT TICKET #404";
    els.pauseInfoBody.textContent =
      "Support replied: 'Have you tried unplugging your keyboard and accepting that your Secret Santa trolled you?'";
  });
  els.btnPauseReveal.addEventListener("click", () => triggerMeltdownAndReveal(true));
  els.btnPauseQuit.addEventListener("click", () => {
    AudioFX.stopSiren();
    stopActiveMedia();
    clearInterval(state.telemetryInterval);
    cancelAnimationFrame(state.loopRaf);
    state.playing = false;
    switchScreen("launcher");
  });

  // Reveal Screen Actions
  els.btnKeepPretending.addEventListener("click", () => {
    AudioFX.playUiConfirm();
    state.revealed = false;
    els.revealOverlay.classList.add("hidden");
    els.cameraRig.classList.remove("is-busted", "is-degraded");
    els.gameHud.classList.remove("is-hidden");
    els.cleanWatchBar.classList.add("hidden");
    setMediaPlaybackRate(1.0);
    updateHudValues();
    showToast("UNLOCKED", "Secret Santa Weapon unlocked! Enjoy pretending to play.", "achievement");
  });

  els.btnWatchClean.addEventListener("click", () => {
    AudioFX.playUiTick();
    state.revealed = false;
    els.revealOverlay.classList.add("hidden");
    els.cameraRig.classList.remove("is-busted", "is-degraded");
    els.gameHud.classList.add("is-hidden");
    els.cleanWatchBar.classList.remove("hidden");
    setMediaPlaybackRate(1.0);
  });

  els.btnRestoreHud.addEventListener("click", () => {
    els.gameHud.classList.remove("is-hidden");
    els.cleanWatchBar.classList.add("hidden");
  });

  els.btnShowGiftAgain.addEventListener("click", () => {
    els.revealOverlay.classList.remove("hidden");
    els.revealBustedBanner.classList.add("hidden");
    els.revealSantaCard.classList.remove("hidden");
  });

  els.btnReplayPrank.addEventListener("click", () => {
    stopActiveMedia();
    clearInterval(state.telemetryInterval);
    cancelAnimationFrame(state.loopRaf);
    state.playing = false;
    switchScreen("launcher");
  });

  // Boot!
  hydrateFromConfig();
})();
