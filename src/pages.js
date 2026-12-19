import { CONTACT_EMAIL, STUDIO_NAME, escapeHtml, renderLayout } from "./layout.js";

function renderBadges(app) {
  const platforms = (app.platforms || [])
    .map((p) => `<span class="badge">${escapeHtml(p)}</span>`)
    .join("");
  return `
    <div class="badge-row">
      <span class="badge badge-accent">${escapeHtml(app.status)}</span>
      <span class="badge badge-version">v${escapeHtml(app.version)}</span>
      ${platforms}
    </div>`;
}

function renderAppCard(app) {
  const filterTags = [
    "all",
    app.category.toLowerCase(),
    (app.platforms || []).includes("iOS") ? "cross-platform" : "android-only",
  ].join(",");

  return `
    <article class="app-card" data-tags="${escapeHtml(filterTags)}" style="--accent:${escapeHtml(app.accent)};--accent-2:${escapeHtml(app.accent2)}">
      <div>
        <div class="app-card-top">
          <div>
            <h3 class="app-name">${escapeHtml(app.name)}</h3>
          </div>
          <span class="badge">${escapeHtml(app.category)}</span>
        </div>
        <p class="app-summary">${escapeHtml(app.summary)}</p>
      </div>
      <div class="progress-wrap">
        ${renderBadges(app)}
        <div class="progress-meta">
          <span>Release readiness</span>
          <strong>${Number(app.progress) || 0}%</strong>
        </div>
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" style="width:${Math.max(0, Math.min(100, Number(app.progress) || 0))}%"></div>
        </div>
        <a class="card-link-row" href="/apps/${escapeHtml(app.slug)}">
          <span>View app details &amp; milestones</span>
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </article>`;
}

export function renderHomePage(apps) {
  const featured = apps.find((a) => a.featured) || apps[0];
  const crossPlatformCount = apps.filter((a) => (a.platforms || []).includes("iOS")).length;
  const featuredShots = (featured?.screenshots || [])
    .slice(0, 4)
    .map(
      (shot) => `
      <div class="shot-frame">
        <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt)}" loading="lazy">
      </div>`,
    )
    .join("");

  const bodyHtml = `
    <section class="hero">
      <div class="container">
        <div class="hero-card">
          <div>
            <span class="eyebrow">Independent Mobile Studio</span>
            <h1>Focused mobile games and practical apps for Android &amp; iOS.</h1>
            <p class="lead">
              Baking Soda Studios builds clean, reliable software across games, electrical trade compliance,
              vehicle flip tracking, charging telemetry, and incubation management.
            </p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="/apps/${escapeHtml(featured.slug)}">Explore ${escapeHtml(featured.name)}</a>
              <a class="btn btn-secondary" href="#apps">Browse All ${apps.length} Apps</a>
            </div>
          </div>
          <div class="hero-logo-box">
            <img src="/assets/logo.png" alt="${STUDIO_NAME} official emblem" width="180" height="180">
            <div class="hero-stats">
              <span><strong>${apps.length}</strong> Active Apps</span>
              <span><strong>${crossPlatformCount}</strong> Android + iOS</span>
              <span><strong>33</strong> Games in GameHub</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="spotlight" style="--accent:${escapeHtml(featured.accent)};--accent-2:${escapeHtml(featured.accent2)}">
          <div>
            <span class="eyebrow">Featured Release &middot; ${escapeHtml(featured.status)}</span>
            <h2 style="margin:12px 0 8px;font-size:clamp(1.6rem,2.8vw,2.2rem)">${escapeHtml(featured.name)} v${escapeHtml(featured.version)}</h2>
            <p style="color:var(--ink-soft);margin:0 0 18px">${escapeHtml(featured.overview)}</p>
            <div class="progress-wrap" style="margin-bottom:20px">
              ${renderBadges(featured)}
              <div class="progress-meta">
                <span>Launch readiness</span>
                <strong>${Number(featured.progress)}%</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${Number(featured.progress)}%"></div>
              </div>
            </div>
            <div class="hero-actions">
              <a class="btn btn-primary" href="/apps/${escapeHtml(featured.slug)}">Open GameHub Page</a>
              <a class="btn btn-secondary" href="/delete-account">Account Deletion Info</a>
            </div>
          </div>
          <div class="shot-strip">${featuredShots}</div>
        </div>
      </div>
    </section>

    <section class="section" id="apps">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Studio Portfolio</h2>
            <p class="section-sub">Each app has its own dedicated page tracking features, versions, and launch progress.</p>
          </div>
          <div class="filter-bar" role="tablist" aria-label="Filter apps">
            <button class="filter-btn active" type="button" data-filter="all">All (${apps.length})</button>
            <button class="filter-btn" type="button" data-filter="games">Games</button>
            <button class="filter-btn" type="button" data-filter="utilities">Utilities</button>
            <button class="filter-btn" type="button" data-filter="cross-platform">Android &amp; iOS</button>
          </div>
        </div>
        <div class="apps-grid">
          ${apps.map(renderAppCard).join("")}
        </div>
      </div>
    </section>

    <section class="section" id="roadmap">
      <div class="container two-col">
        <div class="info-card">
          <h2>Build &amp; Release Progress</h2>
          <p>
            Every app page above tracks live release versions and milestones as projects move from closed
            testing into public Google Play and Apple App Store launches.
          </p>
          <ul class="milestone-list">
            <li><span class="milestone-dot done"></span><span><strong>GameHub (live):</strong> 33 games, Skyward daily challenge, real players on the leaderboard</span></li>
            <li><span class="milestone-dot done"></span><span><strong>Hatchy (85%):</strong> Cloud sync built; device testing and store setup remaining</span></li>
            <li><span class="milestone-dot done"></span><span><strong>CarFlip (85%):</strong> Cloud sync built; device testing and store setup remaining</span></li>
            <li><span class="milestone-dot"></span><span><strong>Toolbox (85%), ManageMyProperty (80%), ChargeSpec (70%) &amp; Magical Water Sort:</strong> Ongoing testing &amp; polish</span></li>
          </ul>
        </div>
        <div class="info-card">
          <h2>Support &amp; Trust Center</h2>
          <p>
            Need help with an app, tester access, privacy questions, or account removal? Direct support is
            handled by the studio developer.
          </p>
          <div class="hero-actions" style="margin-top:16px">
            <a class="btn btn-primary" href="mailto:${CONTACT_EMAIL}">Email Support</a>
            <a class="btn btn-secondary" href="/privacy">Privacy Policy</a>
            <a class="btn btn-secondary" href="/delete-account">Delete Account</a>
            <a class="btn btn-secondary" href="https://ko-fi.com/bakingsodastudios" target="_blank" rel="noopener">Support on Ko-fi</a>
          </div>
        </div>
      </div>
    </section>`;

  const extraScript = `
  <script>
    (function () {
      var buttons = document.querySelectorAll('.filter-btn');
      var cards = document.querySelectorAll('.app-card');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var filter = btn.getAttribute('data-filter');
          buttons.forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          cards.forEach(function (card) {
            var tags = (card.getAttribute('data-tags') || '').split(',');
            card.hidden = filter !== 'all' && tags.indexOf(filter) === -1;
          });
        });
      });
    })();
  </script>`;

  return renderLayout({
    title: "Baking Soda Studios — Mobile Games & Practical Apps",
    description:
      "Independent mobile studio creating GameHub, Hatchy, CarFlip, ChargeSpec, Toolbox, Magical Water Sort, and ManageMyProperty for Android and iOS.",
    canonicalPath: "/",
    activeNav: "apps",
    bodyHtml,
    extraScript,
  });
}

export function renderAppPage(app, allApps) {
  const screenshotsHtml = (app.screenshots || []).length
    ? `
      <section class="section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Screenshots</h2>
            <p class="section-sub">Captured from the latest Android release build.</p>
          </div>
        </div>
        <div class="shots-gallery">
          ${app.screenshots
            .map(
              (shot) => `
            <figure class="gallery-item" style="margin:0">
              <div class="shot-frame">
                <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt)}">
              </div>
              <figcaption>${escapeHtml(shot.caption)}</figcaption>
            </figure>`,
            )
            .join("")}
        </div>
      </section>`
    : "";

  const gameGroupsHtml = (app.gameGroups || []).length
    ? `
      <section class="section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Included Games (33 Titles)</h2>
            <p class="section-sub">All playable right out of the box inside ${escapeHtml(app.name)}.</p>
          </div>
        </div>
        <div class="game-groups">
          ${app.gameGroups
            .map(
              (grp) => `
            <div class="info-card">
              <h3 style="margin-bottom:6px">${escapeHtml(grp.title)}</h3>
              <div class="chip-list">
                ${grp.items.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
              </div>
            </div>`,
            )
            .join("")}
        </div>
      </section>`
    : "";

  const otherAppsHtml = allApps
    .filter((item) => item.slug !== app.slug)
    .map(
      (item) =>
        `<a class="chip" href="/apps/${escapeHtml(item.slug)}">${escapeHtml(item.name)} &middot; ${Number(item.progress)}%</a>`,
    )
    .join("");

  const links = app.links || {};
  const bodyHtml = `
    <div class="app-theme" style="--accent:${escapeHtml(app.accent)};--accent-2:${escapeHtml(app.accent2)}">
      <div class="container">
        <a class="breadcrumb" href="/">&larr; Back to all ${STUDIO_NAME} apps</a>

        <section class="detail-hero">
          ${renderBadges(app)}
          <h1>${escapeHtml(app.name)}</h1>
          <p style="font-size:1.08rem;color:var(--ink-soft);max-width:65ch;margin:0 0 20px">${escapeHtml(app.tagline)}</p>
          <div class="progress-wrap" style="max-width:480px;margin-bottom:22px">
            <div class="progress-meta">
              <span>Current release readiness</span>
              <strong>${Number(app.progress)}% (${escapeHtml(app.status)})</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${Number(app.progress)}%"></div>
            </div>
          </div>
          <div class="hero-actions">
            ${links.support ? `<a class="btn btn-primary" href="${escapeHtml(links.support)}">Contact Developer</a>` : ""}
            ${links.privacy ? `<a class="btn btn-secondary" href="${escapeHtml(links.privacy)}">Privacy Policy</a>` : ""}
            ${links.deleteAccount ? `<a class="btn btn-secondary" href="${escapeHtml(links.deleteAccount)}">Delete Account Info</a>` : ""}
          </div>
        </section>

        <div class="detail-grid">
          <div class="info-card">
            <h2>Overview</h2>
            <p>${escapeHtml(app.overview)}</p>
            <div class="two-col" style="margin-top:18px">
              ${(app.features || [])
                .map(
                  (feat) => `
                <div style="padding:14px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid var(--border)">
                  <h3 style="font-size:1rem;margin-bottom:6px">${escapeHtml(feat.title)}</h3>
                  <p style="margin:0;font-size:0.9rem;color:var(--ink-muted)">${escapeHtml(feat.description)}</p>
                </div>`,
                )
                .join("")}
            </div>
          </div>

          <div class="info-card">
            <h2>Release Milestones</h2>
            <ul class="milestone-list">
              ${(app.milestones || [])
                .map(
                  (m) => `
                <li>
                  <span class="milestone-dot${m.done ? " done" : ""}"></span>
                  <span>${escapeHtml(m.label)}</span>
                </li>`,
                )
                .join("")}
            </ul>
          </div>
        </div>

        ${screenshotsHtml}
        ${gameGroupsHtml}

        <section class="section">
          <div class="info-card">
            <h2 style="font-size:1.15rem">More from ${STUDIO_NAME}</h2>
            <div class="chip-list">${otherAppsHtml}</div>
          </div>
        </section>
      </div>
    </div>`;

  return renderLayout({
    title: `${app.name} — ${STUDIO_NAME}`,
    description: `${app.name}: ${app.tagline}`,
    canonicalPath: `/apps/${app.slug}`,
    activeNav: app.slug === "gamehub" ? "gamehub" : "apps",
    bodyHtml,
  });
}

export function renderDeleteAccountPage() {
  const mailHref =
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Delete My GameHub Account")}` +
    `&body=${encodeURIComponent(
      "Hello Baking Soda Studios,\n\nPlease permanently delete my GameHub account and associated personal data.\n\nRegistered Email Address: \nSign-In Method (Google / Apple / Email): \n",
    )}`;

  const bodyHtml = `
    <div class="doc-page">
      <div class="container">
        <a class="breadcrumb" href="/">&larr; Back to ${STUDIO_NAME}</a>
        <div class="doc-header">
          <span class="eyebrow">GameHub &amp; Baking Soda Studios</span>
          <h1>Account &amp; Data Deletion</h1>
          <p class="section-sub">
            Request permanent deletion of your <strong>GameHub</strong> account and personal data managed by
            <strong>${STUDIO_NAME}</strong>.
          </p>
        </div>

        <div class="doc-stack">
          <div class="two-col">
            <section class="info-card">
              <h2>Option 1: Delete Immediately Inside GameHub</h2>
              <p>If GameHub is installed on your device, you can permanently delete your account yourself at any time:</p>
              <ol class="step-list">
                <li>Open <strong>GameHub</strong> on your Android or iOS device.</li>
                <li>Tap <strong>Settings</strong> (gear icon) in the top header.</li>
                <li>Open <strong>Account</strong> and tap <strong>Delete Account</strong>.</li>
                <li>Confirm the permanent deletion prompt.</li>
              </ol>
              <p style="margin-bottom:0;margin-top:12px;font-size:0.9rem;color:var(--ink-muted)">
                In-app deletion runs immediately on our backend servers and signs out your session.
              </p>
            </section>

            <section class="info-card">
              <h2>Option 2: Request Deletion Online (No App Required)</h2>
              <p>
                If you uninstalled GameHub or cannot access your device, submit an account deletion request to
                our studio support address:
              </p>
              <ol class="step-list">
                <li>Use the button below to email <strong>${CONTACT_EMAIL}</strong> from your registered email address (or state your Google / Apple sign-in email).</li>
                <li>Include the subject line <strong>Delete My GameHub Account</strong>.</li>
                <li>We verify ownership and complete permanent deletion within <strong>7 days</strong>, sending email confirmation once finished.</li>
              </ol>
              <div class="hero-actions" style="margin-top:18px">
                <a class="btn btn-primary" href="${escapeHtml(mailHref)}">Request Account Deletion</a>
                <a class="btn btn-secondary" href="/apps/gamehub">GameHub Overview</a>
              </div>
            </section>
          </div>

          <section class="info-card">
            <h2>Data Deleted vs. Data Retained</h2>
            <table class="data-table">
              <thead>
                <tr>
                  <th>Data Category</th>
                  <th>Action Taken</th>
                  <th>Timing &amp; Retention</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Account credentials, email, display name &amp; user IDs</td>
                  <td>Permanently deleted (including OAuth token revocation where applicable)</td>
                  <td>Immediate (in-app) or within 7 days (email request)</td>
                </tr>
                <tr>
                  <td>Cloud game saves, daily streaks, achievements, wallet coins &amp; inventory</td>
                  <td>Permanently deleted across player tables</td>
                  <td>Immediate (in-app) or within 7 days</td>
                </tr>
                <tr>
                  <td>Leaderboard scores &amp; referral codes</td>
                  <td>Removed or unlinked from your identity</td>
                  <td>Immediate (in-app) or within 7 days</td>
                </tr>
                <tr>
                  <td>In-app purchase receipts &amp; anti-fraud verification logs</td>
                  <td>Personal user identifiers removed; minimal store transaction references retained where required for billing audit and fraud prevention</td>
                  <td>Retained only as long as required for legal, tax, and store compliance</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </div>
    </div>`;

  return renderLayout({
    title: `Account Deletion — GameHub & ${STUDIO_NAME}`,
    description:
      "Instructions to permanently delete your GameHub account and associated user data from Baking Soda Studios.",
    canonicalPath: "/delete-account",
    activeNav: "delete",
    bodyHtml,
  });
}

export function renderPrivacyPage() {
  const bodyHtml = `
    <div class="doc-page">
      <div class="container">
        <a class="breadcrumb" href="/">&larr; Back to ${STUDIO_NAME}</a>
        <div class="doc-header">
          <span class="eyebrow">Privacy Policy</span>
          <h1>${STUDIO_NAME} &amp; GameHub Privacy Policy</h1>
          <p class="section-sub">Last updated: December 17, 2026 &middot; Contact: ${CONTACT_EMAIL}</p>
        </div>

        <div class="doc-stack">
          <section class="info-card">
            <h2>1. Information We Collect</h2>
            <p>
              Baking Soda Studios builds apps designed to respect player privacy. Our utility apps
              (<strong>Hatchy</strong>, <strong>CarFlip</strong> and <strong>ManageMyProperty</strong>) work
              local-first: your records stay on your device unless you create an account and enable optional
              cloud sync (a subscription feature), in which case the records and media you sync are stored
              with our cloud provider, Supabase, so they can sync across your devices. Each app has its own
              account and data separation. <strong>GameHub</strong> optionally uses cloud services for online
              features:
            </p>
            <ul class="step-list">
              <li><strong>Account details (optional):</strong> Name, email address, and authentication user ID when you create an account or sign in via Google, Apple, or email.</li>
              <li><strong>Gameplay &amp; purchases:</strong> Cloud game saves, leaderboard scores, virtual coin balances, and verified Google Play / Apple StoreKit purchase history.</li>
              <li><strong>Diagnostics &amp; analytics:</strong> Crash logs and app performance diagnostics (Firebase Crashlytics / Analytics) used solely to fix bugs and improve stability.</li>
              <li><strong>Utility app accounts &amp; sync (optional):</strong> Email address, authentication user ID,
              subscription/entitlement status verified with Apple/Google, and the app records and media you choose
              to sync. Sign-in security may use Cloudflare Turnstile bot checks and optional two-factor
              authentication. Cloud sync requires an active subscription; local records remain on your device
              if you do not subscribe.</li>
              <li><strong>Advertising identifiers:</strong> Device advertising IDs and approximate IP-based region used by Google AdMob and Unity Ads to serve and measure ads.</li>
            </ul>
          </section>

          <section class="info-card">
            <h2>2. Encryption, Storage &amp; Consent</h2>
            <p>
              All network communication between our apps and backend services (Supabase, Firebase, Google AdMob,
              Google Play Billing, and Apple StoreKit) is encrypted in transit over HTTPS/TLS.
            </p>
            <p style="margin-bottom:0">
              GameHub uses Google's User Messaging Platform (UMP) and Apple's App Tracking Transparency (ATT) prompt
              where required so you can manage personalized ad consent preferences at any time inside <strong>Settings</strong>.
            </p>
          </section>

          <section class="info-card">
            <h2>3. Children &amp; Account Deletion</h2>
            <p>
              GameHub's online account and advertising features are intended for users aged 13 and older.
              Hatchy, CarFlip and ManageMyProperty accounts are intended for adults managing their own
              animals, vehicles or properties. We do not
              knowingly collect personal information from children under 13.
            </p>
            <p style="margin-bottom:0">
              You may permanently delete your GameHub account and associated cloud data at any time inside the app,
              and may request deletion of a Hatchy, CarFlip or ManageMyProperty account and its synced cloud data
              by emailing us, or via our
              <a href="/delete-account" style="color:#7dd3fc;text-decoration:underline">Account Deletion page</a>.
            </p>
          </section>
        </div>
      </div>
    </div>`;

  return renderLayout({
    title: `Privacy Policy — ${STUDIO_NAME}`,
    description:
      "Privacy Policy for Baking Soda Studios mobile applications including GameHub, covering data collection, encryption in transit, advertising consent, and account deletion.",
    canonicalPath: "/privacy",
    activeNav: "privacy",
    bodyHtml,
  });
}

export function renderNotFoundPage(apps) {
  const bodyHtml = `
    <div class="doc-page">
      <div class="container">
        <div class="info-card" style="text-align:center;padding:42px 24px">
          <h1>Page Not Found</h1>
          <p style="max-width:48ch;margin:0 auto 20px">
            That page doesn't exist. Choose an app below or head back to the Baking Soda Studios home page.
          </p>
          <div class="hero-actions" style="justify-content:center">
            <a class="btn btn-primary" href="/">Studio Home</a>
            <a class="btn btn-secondary" href="/apps/${escapeHtml(apps[0]?.slug || "gamehub")}">GameHub</a>
            <a class="btn btn-secondary" href="/delete-account">Delete Account</a>
          </div>
        </div>
      </div>
    </div>`;

  return renderLayout({
    title: `Page Not Found — ${STUDIO_NAME}`,
    description: "Requested page was not found on Baking Soda Studios.",
    canonicalPath: "/",
    bodyHtml,
  });
}
