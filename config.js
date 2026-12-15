/**
 * GTA VI Secret Santa Cloud Prank — Configuration
 * ------------------------------------------------
 * Edit this file to link your GTA 6 gameplay video and customize
 * Mihnea's Secret Santa reveal message.
 */
window.GTA_PRANK_CONFIG = {
  recipientName: "Mihnea",

  // Video source configuration:
  // Supports ANY of the following:
  //   1. Local compressed clip in this repo:  "media/gta6.mp4"
  //   2. Unlisted YouTube link (easiest for 60 GB video!):
  //      "https://www.youtube.com/watch?v=YOUR_VIDEO_ID" or "https://youtu.be/YOUR_VIDEO_ID"
  //   3. Direct MP4/WebM URL (Cloudflare R2, Backblaze B2, S3, etc.):
  //      "https://pub-xxxx.r2.dev/gta6.mp4"
  //   4. HLS stream URL (.m3u8):
  //      "https://pub-xxxx.r2.dev/gta6/master.m3u8"
  //
  // Leave as "media/gta6.mp4" if you run scripts/shrink-gta6.ps1 or .sh.
  // If the file doesn't exist yet, the site automatically plays a stylized
  // Vice City driving fallback so you can test the entire prank immediately.
  video: {
    source: "https://youtu.be/T1Xqdjv1NMk",
    startTime: 0, // Start offset in seconds (e.g., 15 to skip an intro)
    volume: 0.85,
  },

  // Fake cloud launcher & server flavor details
  cloud: {
    buildVersion: "v0.9.4-LEONIDA-RC2",
    inviteCode: "INVITE #0042-RO",
    accountHandle: "MIHNEA_VIP",
    serverName: "Bucharest-EU-East",
    ispHint: "DIGI 10Gbps Fiber",
    gpuName: "NVIDIA RTX 6090 Ti Cloud Blade (48 GB)",
    basePingMs: 11,
  },

  // Prank timing (in seconds)
  timing: {
    loadingDurationSec: 11.5, // Classic GTA loading screen duration
    revealAfterSec: 44,       // Triggers the "BUSTED" reveal after ~44s of fake playing
    minPlayBeforeInputRevealSec: 26, // Earliest reveal if he mashes 90+ keys frantically
    mashThresholdForEarlyReveal: 95,
  },

  // Secret Santa Reveal screen copy (edit this with your real gift!)
  reveal: {
    stampText: "BUSTED",
    roastHeadline: "YOU JUST PLAYED AN MP4 FILE, MIHNEA",
    christmasTitle: "MERRY CHRISTMAS, MIHNEA",
    message:
      "Rockstar still won't hand over the PC build (and my Secret Santa budget couldn't quite cover an RTX 6090 Ti), so this was the closest I could get to letting you play GTA VI early. Now go claim your real gift — you earned it after mashing WASD for nothing.",
    // Optional: set a real voucher/note/clue here, or leave "" to hide the box
    giftBoxLabel: "REAL SECRET SANTA GIFT",
    giftBoxValue: "Check with your Secret Santa to unlock your actual gift (no cloud subscription required).",
    fromSignature: "— Your Secret Santa",
  },
};
