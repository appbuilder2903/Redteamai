// ═══════════════════════════════════════════════════════════
// REDTEAM AI — ENVIRONMENT CONFIGURATION
// Edit this file before deploying to Cloudflare Pages.
// ═══════════════════════════════════════════════════════════

window.__ENV = {

  // ── Google Apps Script (User Database) ────────────────
  // Deploy your Code.gs as a Web App and paste the URL here
  GAS_URL: "https://script.google.com/macros/s/YOUR_GAS_SCRIPT_ID/exec",

  // ── Shodan API (Port / IP lookups) ────────────────────
  // Get free key at https://account.shodan.io
  SHODAN_KEY: "YOUR_SHODAN_API_KEY",

  // ── IPInfo (IP Geolocation) ───────────────────────────
  // Free tier at https://ipinfo.io/signup
  IPINFO_TOKEN: "YOUR_IPINFO_TOKEN",

  // ── HaveIBeenPwned API ────────────────────────────────
  // Purchase key at https://haveibeenpwned.com/API/Key
  HIBP_KEY: "YOUR_HIBP_API_KEY",

  // ── OpenWeather (optional for dashboard) ─────────────
  OPENWEATHER_KEY: "YOUR_OPENWEATHER_KEY",

  // ── App Settings ──────────────────────────────────────
  APP_VERSION:      "3.0.0",
  FREE_TRIAL_DAYS:  30,
  MAX_CHAT_THREADS: 20,
  APP_NAME:         "REDTEAM AI",

};
