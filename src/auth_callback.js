// /auth/callback — landing page for Supabase Auth redirects that reach the
// website instead of the app (e.g. the Supabase Site URL fallback when an
// app's custom-scheme redirect is not allowlisted, or an email-confirmation
// link opened on a device without the app).
//
// Security properties, deliberately:
// - Everything happens client-side. The Worker never reads, logs or stores
//   the query string or fragment (fragments never reach the server anyway).
// - No analytics, no external assets, no storage, no console logging of
//   codes/tokens. The response is served no-store + no-referrer (worker.js).
// - Only an allowlist of Supabase parameters is forwarded, only to an
//   allowlist of this studio's own app schemes. `next` / `redirect_to` /
//   arbitrary URLs are ignored, so this page cannot be used as an open
//   redirect.
// - The address bar is scrubbed with history.replaceState as soon as the
//   parameters are captured, so codes/tokens do not sit in browser history.
// - Error text from the URL is never reflected into the page; a generic
//   message is shown instead (the app receives the original error params
//   and can explain them itself).
//
// App selection: `?app=hatchy|carflip|managemyproperty` (also `mmp`) picks
// the app and forwards immediately. Supabase preserves extra query params
// on the redirect, so adding `&app=...` to a redirect URL is safe. Without
// it, the user taps which app they were signing in to — the page cannot
// know, because all three apps share one Supabase project.

const APP_SCHEMES = {
  hatchy: "com.bakingsodastudios.hatchy",
  carflip: "com.bakingsodastudios.carflip",
  managemyproperty: "com.bakingsodastudios.managemyproperty",
  mmp: "com.bakingsodastudios.managemyproperty",
};

// Parameters Supabase Auth puts on a callback. `code` (PKCE) and
// `token_hash`/`type` (email links) travel in the query; implicit-flow
// session tokens travel in the fragment. Provider tokens are intentionally
// NOT forwarded — the apps do not use them.
const QUERY_KEYS = ["code", "token_hash", "type", "error", "error_code", "error_description"];
const HASH_KEYS = [
  "access_token",
  "refresh_token",
  "expires_in",
  "expires_at",
  "token_type",
  "type",
  "error",
  "error_code",
  "error_description",
];

export function renderAuthCallbackPage() {
  // The allowlists are embedded as JSON so the client script and this
  // module can never drift apart. They contain no user input.
  const config = JSON.stringify({
    schemes: APP_SCHEMES,
    queryKeys: QUERY_KEYS,
    hashKeys: HASH_KEYS,
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <meta name="referrer" content="no-referrer">
  <title>Finishing sign-in — Baking Soda Studios</title>
  <style>
    body { font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
      background: #071120; color: #eef4fb; margin: 0; padding: 24px;
      display: flex; min-height: 100vh; align-items: center; justify-content: center;
      box-sizing: border-box; }
    main { max-width: 420px; width: 100%; text-align: center; }
    h1 { font-size: 1.4rem; margin: 0 0 12px; }
    p { color: #b9c9dc; line-height: 1.5; }
    .apps { display: grid; gap: 12px; margin-top: 24px; }
    button { font: inherit; font-weight: 600; padding: 14px 18px; border: 0;
      border-radius: 12px; background: #1d6fd1; color: #fff; cursor: pointer; }
    button:active { background: #185aa9; }
    a { color: #7db8f0; }
    [hidden] { display: none !important; }
  </style>
</head>
<body>
  <main>
    <h1 id="heading">Finishing sign-in…</h1>
    <p id="message">One moment while we hand you back to the app.</p>
    <div class="apps" id="apps" hidden>
      <button type="button" data-app="hatchy">Continue in Hatchy</button>
      <button type="button" data-app="carflip">Continue in CarFlip</button>
      <button type="button" data-app="managemyproperty">Continue in ManageMyProperty</button>
    </div>
    <p id="fallback" hidden>
      If nothing happens, make sure the app is installed on this device, then
      open it and try signing in again. Still stuck?
      <a href="mailto:bakingsodastudios@gmail.com">bakingsodastudios@gmail.com</a>
    </p>
  </main>
  <script>
    (function () {
      "use strict";
      var CONFIG = ${config};

      function pick(params, keys) {
        var out = new URLSearchParams();
        keys.forEach(function (key) {
          var value = params.get(key);
          if (value) out.set(key, value);
        });
        return out;
      }

      var query = new URLSearchParams(window.location.search);
      var hash = new URLSearchParams(
        window.location.hash.replace(/^#/, "")
      );
      var appParam = (query.get("app") || "").toLowerCase();
      var forwardQuery = pick(query, CONFIG.queryKeys);
      var forwardHash = pick(hash, CONFIG.hashKeys);
      var hasPayload =
        forwardQuery.has("code") ||
        forwardQuery.has("token_hash") ||
        forwardQuery.has("error") ||
        forwardHash.has("access_token") ||
        forwardHash.has("error");

      // Scrub codes/tokens out of the address bar and history now that
      // they are captured in memory. Nothing is stored anywhere else.
      try {
        window.history.replaceState(null, "", window.location.pathname);
      } catch (e) { /* non-fatal */ }

      var heading = document.getElementById("heading");
      var message = document.getElementById("message");
      var apps = document.getElementById("apps");
      var fallback = document.getElementById("fallback");

      function go(app) {
        var scheme = CONFIG.schemes[app];
        if (!scheme) return;
        var target = scheme + "://auth-callback";
        var q = forwardQuery.toString();
        var h = forwardHash.toString();
        if (q) target += "?" + q;
        if (h) target += "#" + h;
        window.location.replace(target);
        // If the app is not installed the browser stays here; show help.
        window.setTimeout(function () { fallback.hidden = false; }, 1500);
      }

      if (!hasPayload) {
        heading.textContent = "This sign-in link has expired";
        message.textContent =
          "Open Hatchy, CarFlip or ManageMyProperty and try signing in " +
          "again — a fresh link will be sent if you need one.";
        fallback.hidden = false;
        return;
      }

      if (forwardQuery.has("error") || forwardHash.has("error")) {
        heading.textContent = "Sign-in didn't finish";
        message.textContent =
          "The sign-in was cancelled or the link expired. Returning to " +
          "the app so you can try again.";
      }

      if (Object.prototype.hasOwnProperty.call(CONFIG.schemes, appParam)) {
        go(appParam);
        return;
      }

      heading.textContent = "Almost there";
      message.textContent = "Which app were you signing in to?";
      apps.hidden = false;
      apps.addEventListener("click", function (event) {
        var app = event.target.getAttribute("data-app");
        if (app) go(app);
      });
    })();
  </script>
</body>
</html>`;
}
