import { CONTACT_EMAIL, STUDIO_NAME, escapeHtml, renderLayout } from "./layout.js";

function renderBadges(app) {
  const platforms = (app.platforms || [])
    .map((p) => `<span class="badge">${escapeHtml(p)}</span>`)
    .join("");
  return `
    <div class="badge-row">
      <span class="badge badge-accent">${escapeHtml(app.status)}</span>
      ${app.version ? `<span class="badge badge-version">v${escapeHtml(app.version)}</span>` : ""}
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
              <span><strong>21</strong> Games in GameHub</span>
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
            <p class="section-sub">Each app has its own dedicated page tracking features, platforms, and release status.</p>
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
            Every app page above tracks release status and milestones as projects move from development and testing into public Google Play and Apple App Store launches.
          </p>
          <ul class="milestone-list">
            <li><span class="milestone-dot done"></span><span><strong>GameHub (live on iOS):</strong> 21 games, Skyward daily challenge, real players on the leaderboard</span></li>
            <li><span class="milestone-dot done"></span><span><strong>Hatchy, CarFlip &amp; ManageMyProperty:</strong> Launching on the App Store &amp; Google Play — offline-first, optional cloud sync subscription</span></li>
<li><span class="milestone-dot"></span><span><strong>Magical Water Sort:</strong> Android beta testing — testers wanted</span></li>
            <li><span class="milestone-dot"></span><span><strong>Toolbox, ChargeSpec, Casino Mates, Snake, Cortex Circuit &amp; PocketForge:</strong> In development</span></li>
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
            <a class="btn btn-secondary" href="/terms">Terms of Service</a>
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
      "Independent studio creating GameHub, Hatchy, CarFlip, ManageMyProperty, Magical Water Sort, Toolbox, ChargeSpec, Casino Mates, Snake, Cortex Circuit and PocketForge.",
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
            <h2 class="section-title">Included Games (21 Titles)</h2>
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
        `<a class="chip" href="/apps/${escapeHtml(item.slug)}">${escapeHtml(item.name)} &middot; ${escapeHtml(item.status)}</a>`,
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
          <div class="hero-actions">
            ${links.appStore ? `<a class="btn btn-primary" href="${escapeHtml(links.appStore)}" target="_blank" rel="noopener">Download on the App Store</a>` : ""}
            ${links.googlePlay ? `<a class="btn btn-secondary" href="${escapeHtml(links.googlePlay)}" target="_blank" rel="noopener">${escapeHtml(links.googlePlayLabel || "Get it on Google Play")}</a>` : ""}
            ${links.googlePlayComingSoon ? `<span class="btn btn-secondary" aria-disabled="true">Google Play coming soon</span>` : ""}
            ${links.support ? `<a class="btn ${links.appStore || links.googlePlay ? "btn-secondary" : "btn-primary"}" href="${escapeHtml(links.support)}">Contact Developer</a>` : ""}
            ${links.privacy ? `<a class="btn btn-secondary" href="${escapeHtml(links.privacy)}">Privacy Policy</a>` : ""}
            ${links.terms ? `<a class="btn btn-secondary" href="${escapeHtml(links.terms)}">Terms of Service</a>` : ""}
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
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Delete My Account")}` +
    `&body=${encodeURIComponent(
      "Hello Baking Soda Studios,\n\nPlease permanently delete my account and associated personal data.\n\nApp (GameHub / Hatchy / CarFlip / ManageMyProperty / Casino Mates): \nRegistered Email Address: \nSign-In Method (Google / Apple / Email): \n",
    )}`;

  const bodyHtml = `
    <div class="doc-page">
      <div class="container">
        <a class="breadcrumb" href="/">&larr; Back to ${STUDIO_NAME}</a>
        <div class="doc-header">
          <span class="eyebrow">${STUDIO_NAME}</span>
          <h1>Account &amp; Data Deletion</h1>
          <p class="section-sub">
            Request permanent deletion of your <strong>GameHub</strong>, <strong>Hatchy</strong>,
            <strong>CarFlip</strong>, <strong>ManageMyProperty</strong> or <strong>Casino Mates</strong> account and personal data managed by
            <strong>${STUDIO_NAME}</strong>.
          </p>
        </div>

        <div class="doc-stack">
          <div class="two-col">
            <section class="info-card">
              <h2>Option 1: Delete Inside the App</h2>
              <p>If the app is installed on your device, you can permanently delete your account yourself at any time:</p>
              <ol class="step-list">
                <li>Open the app and sign in.</li>
                <li>Open <strong>Settings</strong> (gear icon), then <strong>Account</strong>.</li>
                <li>Tap <strong>Delete Account</strong> and confirm (you may be asked to type DELETE and, if you use two-factor authentication, enter a code).</li>
              </ol>
              <p style="margin-bottom:0;margin-top:12px;font-size:0.9rem;color:var(--ink-muted)">
                In-app deletion runs on our backend and signs out your session. Records stored only on your
                device stay on your device until you delete them in the app or uninstall it.
              </p>
            </section>

            <section class="info-card">
              <h2>Option 2: Request Deletion Online (No App Required)</h2>
              <p>
                If you uninstalled the app or cannot access your device, email our support address:
              </p>
              <ol class="step-list">
                <li>Use the button below to email <strong>${CONTACT_EMAIL}</strong> from your registered email address (or state your Google / Apple sign-in email).</li>
                <li>Name the app and include the subject line <strong>Delete My Account</strong>.</li>
                <li>We verify ownership and complete permanent deletion within <strong>7 days</strong>, sending email confirmation once finished.</li>
              </ol>
              <div class="hero-actions" style="margin-top:18px">
                <a class="btn btn-primary" href="${escapeHtml(mailHref)}">Request Account Deletion</a>
                <a class="btn btn-secondary" href="/privacy">Privacy Policy</a>
              </div>
            </section>
          </div>

          <section class="info-card">
            <h2>Subscriptions Are Not Cancelled by Deleting Your Account</h2>
            <p style="margin-bottom:0">
              Deleting your account does <strong>not</strong> cancel an Apple App Store or Google Play
              subscription. Cancel in your App Store or Google Play subscription settings to stop future
              billing. Deleting your account also does not refund the current subscription period.
            </p>
          </section>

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
                  <td>Synced cloud records, photos, documents &amp; media (Hatchy / CarFlip / ManageMyProperty); cloud game saves, streaks, achievements, wallet coins &amp; inventory (GameHub); gameplay, play-credit ledger and chat records (Casino Mates, subject to responsible-play and moderation retention in the Privacy Policy)</td>
                  <td>Permanently deleted from our cloud backend</td>
                  <td>Immediate (in-app) or within 7 days</td>
                </tr>
                <tr>
                  <td>Leaderboard scores &amp; referral codes (GameHub)</td>
                  <td>Removed or unlinked from your identity</td>
                  <td>Immediate (in-app) or within 7 days</td>
                </tr>
                <tr>
                  <td>Records stored only on your device</td>
                  <td>Not deleted by us — they remain under your control on your device</td>
                  <td>Delete in-app or uninstall the app</td>
                </tr>
                <tr>
                  <td>Purchase receipts &amp; anti-fraud verification logs</td>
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
    title: `Account Deletion — ${STUDIO_NAME}`,
    description:
      "Instructions to permanently delete your GameHub, Hatchy, CarFlip, ManageMyProperty or Casino Mates account and associated user data from Baking Soda Studios.",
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
          <h1>${STUDIO_NAME} Privacy Policy</h1>
          <p class="section-sub">Last updated: 19 December 2026 &middot; Contact: ${CONTACT_EMAIL}</p>
          <p class="section-sub">
            This policy covers <strong>GameHub</strong>, <strong>Hatchy</strong>, <strong>CarFlip</strong>,
            <strong>ManageMyProperty</strong> and <strong>Casino Mates</strong>. Baking Soda Studios is an Australian sole-trader business.
            We handle personal information in line with the <em>Privacy Act 1988</em> (Cth) and the
            Australian Privacy Principles.
          </p>
        </div>

        <div class="doc-stack">
          <section class="info-card">
            <h2>1. Offline-First: Your Records Stay on Your Device</h2>
            <p>
              Hatchy, CarFlip and ManageMyProperty are built offline-first. The full core app works on your
              device with no account and no payment, and your records (flocks and incubations, vehicles and
              costs, properties and tenancies, and the photos and documents you attach) are stored locally on
              your device. We cannot see local-only records. Nothing is uploaded unless you create an
              account, subscribe, and enable cloud sync.
            </p>
            <p style="margin-bottom:0">
              If you never create an account, the only information that leaves your device is the advertising
              and diagnostics data described in sections 6 and 7 (Hatchy, CarFlip and ManageMyProperty free tier; GameHub), plus
              anything you choose to send us, such as a support email.
            </p>
          </section>

          <section class="info-card">
            <h2>2. Accounts and Cloud Sync (Optional, Subscription)</h2>
            <p>
              An optional account plus an active subscription adds cloud sync and backup across your devices
              (and removes advertising in Hatchy, CarFlip and ManageMyProperty). Each app has its own separate account and
              data separation: an account in one app does not give access to your data in another.
            </p>
            <ul class="step-list">
              <li><strong>Account details:</strong> email address, display name (if provided by you or your sign-in provider), and an authentication user ID, when you sign up with email/password or sign in with Google or Apple. Passwords are hashed by our authentication provider; we never see or store your plain-text password.</li>
              <li><strong>Synced records and media:</strong> the app records, photos and documents you choose to sync, stored with our cloud provider Supabase (Australian region) so they can sync between your devices. Access is restricted so each account can only read and write its own data.</li>
              <li><strong>Security records:</strong> sign-in/session records, trusted-device records, and two-factor authentication (TOTP) enrolment if you enable it. Bot-protection checks (such as Cloudflare Turnstile) may process device and browser signals at sign-in where enabled.</li>
              <li><strong>Announcements:</strong> the apps may fetch service announcements (for example maintenance notices) from our backend. Fetching announcements does not send us your records.</li>
              <li><strong>ManageMyProperty collaborators:</strong> if you invite a collaborator to a property, we process the email address you enter to send the invitation, and the collaborator can access only the property data you share with them, at the role you set.</li>
              <li><strong>Information about other people:</strong> records you enter may include details about other people (for example tenant names and contact details in ManageMyProperty, or buyer details in CarFlip). You are responsible for having a lawful basis to record and sync that information.</li>
            </ul>
          </section>

          <section class="info-card">
            <h2>3. Subscriptions and Purchases</h2>
            <p style="margin-bottom:0">
              Subscriptions and in-app purchases are sold and billed by Apple (App Store) or Google
              (Google Play). We do not receive or store your card or payment details. We receive purchase
              receipts and subscription status from the store so we can verify your entitlement, prevent fraud,
              and restore purchases. Current subscription prices are shown in each app before purchase
              (in Australia, Standard A$3.99/month or A$29.99/year and Supporter A$5.99/month or
              A$49.99/year for Hatchy, CarFlip and ManageMyProperty; prices may vary by region and over time).
            </p>
          </section>

          <section class="info-card">
            <h2>4. GameHub</h2>
            <p style="margin-bottom:0">
              GameHub optionally uses cloud services for online features: account details (name, email,
              authentication ID) if you sign in with Google, Apple or email; cloud game saves, daily streaks,
              leaderboard scores, virtual coin balances and achievements; and verified Google Play / Apple
              purchase history. You can also play as a guest without an account.
            </p>
          </section>

          <section class="info-card">
            <h2>5. Casino Mates (Strictly 18+)</h2>
            <p>
              Casino Mates is an adults-only social casino with simulated gambling (slot machines, poker,
              bingo and scratchies) using <strong>non-redeemable play credits only</strong>. Credits have no
              cash value, cannot be bought with winnings, transferred or cashed out, and winning does not
              win real money or prizes. Casino Mates is strictly for users aged 18 and over, and we may
              use age-assurance checks to verify that before play.
            </p>
            <ul class="step-list">
              <li><strong>Account details:</strong> email address, username, authentication user ID and age-assurance status, when you sign up with email/password or sign in with Google or Apple. Guest play may use a temporary guest identifier.</li>
              <li><strong>Gameplay records:</strong> play-credit balances and ledger, spins and game results, levels and unlocks, daily bonuses, friends and invites, and notifications, stored with our cloud provider Supabase so games can be settled server-side and progress kept across sessions.</li>
              <li><strong>Chat and user content:</strong> room chat messages and reports you submit, processed to run moderated rooms, investigate abuse and enforce our rules. Do not share personal details in chat.</li>
              <li><strong>Voice and video (optional):</strong> poker rooms offer opt-in voice/video. Camera and microphone are used only after you opt in; media streams peer-to-peer between players and is not recorded or stored by us.</li>
              <li><strong>Responsible-play records:</strong> pre-commitment limits, reality-check and self-exclusion or play-break settings, kept so those protections can be enforced, including after account changes as far as practicable.</li>
              <li><strong>Advertising and diagnostics:</strong> Casino Mates shows advertising (see section 6) and collects crash, performance and product-interaction diagnostics to keep the service stable and fair. We do not collect precise location, contacts, health or financial information, and we do not sell personal information.</li>
              <li><strong>Purchases:</strong> if in-app purchases are offered, they are billed by Apple or Google; we receive receipts and purchase status only, never card details (see section 3).</li>
            </ul>
            <p style="margin-bottom:0">
              If gambling stops being fun, help is available in Australia from Gambling Help Online on
              1800 858 858. You can delete your Casino Mates account and associated data in-app or by
              contacting us (see section 11).
            </p>
          </section>

          <section class="info-card">
            <h2>6. Advertising</h2>
            <p>
              The free tier of Hatchy, CarFlip and ManageMyProperty, GameHub and Casino Mates show advertising provided by Google AdMob
              (GameHub may also use Unity Ads). Ad providers may
              collect device advertising identifiers, IP address (used for approximate region), and ad
              interaction data to serve, cap and measure ads, under their own privacy policies.
            </p>
            <p style="margin-bottom:0">
              Where required, we ask for consent first: Google's User Messaging Platform (UMP) consent in
              regions that require it, and Apple's App Tracking Transparency prompt on iOS before any
              tracking for personalised ads. Subscribers to Hatchy, CarFlip or ManageMyProperty see no ads. Casino Mates advertising is directed at adults only, and we do not knowingly serve gambling advertising inside Casino Mates. You can change ad
              consent in the app's settings and in your device settings.
            </p>
          </section>

          <section class="info-card">
            <h2>7. Analytics and Diagnostics</h2>
            <p style="margin-bottom:0">
              Hatchy and GameHub use Firebase Analytics, Crashlytics and Performance to understand feature
              use, fix crashes and monitor stability (app opens, screen views, crash logs, device model and
              OS version, and a Firebase installation ID). CarFlip and ManageMyProperty do not include
              analytics or crash-reporting SDKs. We do not sell personal information, and we do not use your
              synced records for advertising.
            </p>
          </section>

          <section class="info-card">
            <h2>8. Device Permissions and On-Device Processing</h2>
            <ul class="step-list">
              <li><strong>Camera and photos:</strong> only when you choose to take or attach a photo or document. Attachments stay on your device unless you sync them.</li>
              <li><strong>Receipt/document scanning (CarFlip, ManageMyProperty):</strong> text recognition (OCR) runs on your device; scanned images are not sent to us unless you sync the record they belong to.</li>
              <li><strong>Notifications:</strong> reminders you set (for example incubation or rent reminders) are scheduled on your device.</li>
              <li><strong>Microphone/speech (Hatchy, if used):</strong> only while you use voice input; speech may be processed by your device's speech-recognition service.</li>
              <li>We do not collect precise location, contacts, health data or browsing history.</li>
            </ul>
          </section>

          <section class="info-card">
            <h2>9. How We Protect Your Information</h2>
            <p style="margin-bottom:0">
              All network traffic between the apps and our backend is encrypted in transit (HTTPS/TLS).
              Cloud data is protected by per-account access controls (row-level security) so an account can
              only access its own records, private file storage, hashed passwords, optional two-factor
              authentication, and server-side subscription verification. No system is perfectly secure; keep
              your device locked, use a strong unique password, and enable two-factor authentication where
              offered. If we become aware of a data breach likely to cause serious harm, we will notify
              affected users and the Office of the Australian Information Commissioner as required by law.
            </p>
          </section>

          <section class="info-card">
            <h2>10. Sharing and Service Providers</h2>
            <p>
              We share personal information only with the providers needed to run the apps, and only for
              that purpose: Supabase (accounts, database and file storage for cloud sync), Apple and Google
              (sign-in, subscriptions and purchase verification), Google AdMob and Unity (advertising, where
              shown), Firebase/Google (analytics and diagnostics in Hatchy and GameHub), and Cloudflare
              (website hosting and bot protection). Some providers may process data outside Australia under
              their own privacy policies and safeguards. We may also disclose information if required by law.
              We do not sell personal information.
            </p>
          </section>

          <section class="info-card">
            <h2>11. Retention, Access, Correction and Deletion</h2>
            <p>
              Local records remain on your device until you delete them or uninstall the app. Cloud records
              are kept while your account exists. You can permanently delete your account and synced cloud
              data in the app (Settings &rarr; Account &rarr; Delete Account) or by emailing us — see our
              <a href="/delete-account" style="color:#7dd3fc;text-decoration:underline">Account Deletion page</a>.
              Deleting your account does not cancel an App Store or Google Play subscription; cancel in your
              store subscription settings. Minimal purchase/fraud records may be retained where required for
              legal, tax and store compliance.
            </p>
            <p style="margin-bottom:0">
              You may request access to, or correction of, personal information we hold about you by emailing
              <strong>${CONTACT_EMAIL}</strong>. We will respond within a reasonable time, generally within
              30 days. If you are not satisfied with our response, you may complain to the Office of the
              Australian Information Commissioner (oaic.gov.au).
            </p>
          </section>

          <section class="info-card">
            <h2>12. Children</h2>
            <p style="margin-bottom:0">
              Our apps' account, subscription and advertising features are intended for users aged 13 and
              older, Hatchy, CarFlip and ManageMyProperty accounts are intended for adults managing
              their own animals, vehicles or properties, and <strong>Casino Mates is strictly 18+</strong>
              with simulated gambling. We do not knowingly collect personal information
              from children under 13, or from anyone under 18 in Casino Mates. If you believe a child has provided us personal information, contact
              us and we will delete it.
            </p>
          </section>

          <section class="info-card">
            <h2>13. Changes and Contact</h2>
            <p style="margin-bottom:0">
              We may update this policy as the apps change; the current version will always be at this page
              with its updated date. Material changes will be notified in-app or by email where practical.
              Questions: <strong>${CONTACT_EMAIL}</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>`;

  return renderLayout({
    title: `Privacy Policy — ${STUDIO_NAME}`,
    description:
      "Privacy Policy for Baking Soda Studios apps GameHub, Hatchy, CarFlip, ManageMyProperty and Casino Mates: offline-first records, optional accounts and cloud sync, subscriptions, advertising, analytics, security and account deletion.",
    canonicalPath: "/privacy",
    activeNav: "privacy",
    bodyHtml,
  });
}

export function renderTermsPage() {
  const bodyHtml = `
    <div class="doc-page">
      <div class="container">
        <a class="breadcrumb" href="/">&larr; Back to ${STUDIO_NAME}</a>
        <div class="doc-header">
          <span class="eyebrow">Terms of Service</span>
          <h1>${STUDIO_NAME} Terms of Service</h1>
          <p class="section-sub">Last updated: 19 December 2026 &middot; Contact: ${CONTACT_EMAIL}</p>
          <p class="section-sub">
            These terms cover <strong>GameHub</strong>, <strong>Hatchy</strong>, <strong>CarFlip</strong>,
            <strong>ManageMyProperty</strong> and <strong>Casino Mates</strong> (the "apps"), provided by Baking Soda Studios, an Australian
            sole-trader business. By downloading or using an app you agree to these terms. If you do not
            agree, do not use the apps.
          </p>
        </div>

        <div class="doc-stack">
          <section class="info-card">
            <h2>1. The Apps and Your Licence</h2>
            <p style="margin-bottom:0">
              We grant you a personal, non-exclusive, non-transferable, revocable licence to use the apps on
              devices you own or control, for your own personal or internal business purposes, subject to
              these terms and the rules of the store you downloaded from (Apple App Store or Google Play).
              You must not copy, resell, reverse-engineer (except where the law allows), or use the apps to
              break the law or infringe anyone's rights. All intellectual property in the apps remains ours
              or our licensors'.
            </p>
          </section>

          <section class="info-card">
            <h2>2. Offline-First and Your Data</h2>
            <p>
              Hatchy, CarFlip and ManageMyProperty work offline: the full core app is free on your device
              with no account. Records you create are yours. You are responsible for the accuracy of what
              you enter, for keeping your own backups (export/backup features are provided in-app), and for
              having a lawful basis to record information about other people (for example tenants or buyers).
            </p>
            <p style="margin-bottom:0">
              If you enable cloud sync, you grant us the limited right to store, copy and transmit your
              synced records and media solely to provide sync, backup and related features to you. We do not
              claim ownership of your records and do not use them for advertising.
            </p>
          </section>

          <section class="info-card">
            <h2>3. Accounts</h2>
            <p style="margin-bottom:0">
              Accounts are optional and per-app. Keep your sign-in details secure, use a strong unique
              password, and enable two-factor authentication where offered. You are responsible for activity
              under your account. Tell us promptly at ${CONTACT_EMAIL} if you suspect unauthorised access.
              You must be at least 13 to create an account, an adult to hold a Hatchy, CarFlip or
              ManageMyProperty subscription account, and at least 18 to use Casino Mates at all (section 5). We may suspend or close accounts used for fraud, abuse,
              or attacks on the service.
            </p>
          </section>

          <section class="info-card">
            <h2>4. Subscriptions and Purchases</h2>
            <ul class="step-list">
              <li><strong>What subscriptions add:</strong> for Hatchy, CarFlip and ManageMyProperty, an account with cloud sync/backup across devices and, in Hatchy and CarFlip, removal of advertising. The offline core remains free without a subscription. Supporter tiers add cosmetic/supporter features as described in-app.</li>
              <li><strong>Prices:</strong> shown in the app before purchase, in your store currency. In Australia, Standard is A$3.99/month or A$29.99/year and Supporter is A$5.99/month or A$49.99/year. Prices may change; changes apply from the next renewal after notice through the store.</li>
              <li><strong>Billing and auto-renewal:</strong> subscriptions are billed by Apple or Google to your store account and renew automatically unless cancelled at least 24 hours before the end of the current period. Manage or cancel in your App Store or Google Play subscription settings. Deleting your app account does not cancel a store subscription.</li>
              <li><strong>Trials and offers:</strong> if a free trial or promotional offer is shown, its terms are stated before purchase; unless cancelled, it converts to a paid subscription at the stated price. Promotional codes are single-use, non-transferable, and may be withdrawn if abused.</li>
              <li><strong>Refunds:</strong> purchases are handled by Apple or Google under their refund policies. Nothing in these terms limits your rights under the Australian Consumer Law or other applicable consumer law, including rights to a remedy for a major failure.</li>
              <li><strong>GameHub virtual items:</strong> coins and other virtual items have no cash value, cannot be redeemed or transferred outside the game, and may be adjusted to fix errors or abuse.</li>
              <li><strong>Lapsed subscriptions:</strong> if a subscription ends, cloud sync stops and advertising may return in Hatchy/CarFlip, but your local records remain on your device and the offline core keeps working.</li>
            </ul>
          </section>


          <section class="info-card">
            <h2>5. Casino Mates — Simulated Gambling, Strictly 18+</h2>
            <p>
              <strong>Casino Mates is an adults-only social casino for entertainment only. It is simulated
              gambling: it does not offer real-money gambling, betting or wagering of any kind.</strong>
              Casino Mates is not a casino, bookmaker, wagering service or lottery, is not licensed as one,
              and must not be used as one. Nothing in Casino Mates is a deposit, withdrawal, bet, stake,
              payout, prize or financial product.
            </p>
            <ul class="step-list">
              <li><strong>Strictly 18+:</strong> you must be at least 18 years old — and at least the legal gambling age where you live, if that is higher — to download, access or use Casino Mates. Casino Mates is rated R 18+ in Australia and 18+ in the app stores because it contains frequent simulated gambling. Do not use Casino Mates if you are under 18, if simulated gambling is unlawful where you are, or if you are self-excluded from gambling or casino-style games. We may use age-assurance checks and may suspend or permanently close an account we reasonably believe belongs to a person under 18 or is being used to evade an age or exclusion control. Parents and guardians should use device and store parental controls to prevent access by minors.</li>
              <li><strong>Play credits have no value:</strong> coins, credits, chips, points, levels, items and every other virtual item in Casino Mates ("play credits") are fictional game units only. Play credits have <strong>no cash or monetary value</strong>, are not money, currency, cryptocurrency, stored value, a bank balance or property, and cannot be redeemed, cashed out, withdrawn, sold, traded, transferred, gifted, exchanged or converted into money, goods, services, prizes, gift cards or anything else of real-world value — by us or by anyone else. Winning play credits wins nothing of real-world value. There are no cash prizes. Any attempt to buy, sell, broker or cash out play credits or accounts outside the app is prohibited and may result in permanent closure of the account.</li>
              <li><strong>No real-money outcome:</strong> success, balances, jackpots, streaks or results in Casino Mates do not indicate, predict or improve your chances in real-money gambling, and Casino Mates is not practice, training or a strategy for real-money gambling. Game outcomes are simulated, may use random-number generation and server-settled results, and past results do not guarantee or predict future results. Displayed return-to-player, odds or paytable information, if shown, describes the simulation only.</li>
              <li><strong>Purchases buy entertainment only:</strong> if in-app purchases are offered in Casino Mates, they buy only a limited, revocable licence to use play credits or cosmetic/entertainment features inside the app. A purchase is not a deposit, stake or investment and can never produce a cash return. Play credits may expire, be capped, be adjusted to correct errors or abuse, or be removed when an account is closed, self-excluded, deleted or the service changes or ends, subject to your rights under the Australian Consumer Law. Purchases are billed and refunded by Apple or Google under their policies; deleting your account or self-excluding does not automatically refund a purchase or cancel a store subscription.</li>
              <li><strong>Responsible play tools:</strong> Casino Mates is designed with responsible-play controls, which may include bet and win caps, spin-speed limits, no autoplay, pre-commitment loss, wager, purchase and time limits, reality checks, play breaks, and self-exclusion. Limits you set to protect yourself may take effect immediately when tightened and may be delayed (for example by 7 days) when loosened or removed, so they cannot be undone on impulse. Do not try to circumvent these controls, create another account to evade them, or play while a break or exclusion is in force.</li>
              <li><strong>Self-exclusion and permanent ban:</strong> you may ask us at any time — in-app where the feature is available, or by emailing ${CONTACT_EMAIL} — to take a break, self-exclude for a period you choose, or <strong>permanently ban yourself from Casino Mates for life</strong>. A permanent ban is intended to be permanent: once applied, we will close or block the account, block re-registration using the identifiers and signals reasonably available to us, stop Casino Mates marketing to you, and we will not reverse the ban because you later ask us to, change your mind, or offer to pay. Self-exclusion and permanent bans apply to Casino Mates only; they do not exclude you from any other service. Account deletion is not a way around a ban: we may retain the minimum identifiers and records needed to enforce a ban, prevent evasion, meet legal obligations and resolve disputes, as explained in our Privacy Policy. If you believe a ban was applied to you in error or by someone else, contact us and we will review the evidence, but a ban you requested for your own protection will not be lifted on request.</li>
              <li><strong>Get help — Australia:</strong> if gambling or casino-style play stops being fun, causes distress, or you feel an urge to gamble, stop playing and seek support. <strong>Gambling Help Online</strong> and the <strong>National Gambling Helpline — 1800 858 858</strong> — provide free, confidential support 24 hours a day, 7 days a week in Australia: <a href="https://www.gamblinghelponline.org.au" style="color:#7dd3fc;text-decoration:underline">gamblinghelponline.org.au</a>. <strong>BetStop</strong>, the National Self-Exclusion Register (<a href="https://www.betstop.gov.au" style="color:#7dd3fc;text-decoration:underline">betstop.gov.au</a>), lets you exclude yourself from all Australian licensed online and phone wagering services for 3 months up to a lifetime; BetStop covers licensed wagering services and does not itself block Casino Mates, which is why we offer our own self-exclusion and permanent ban above. If you are outside Australia, contact your local gambling support service. If you are in crisis or may harm yourself, call emergency services (000 in Australia) or Lifeline on 13 11 14.</li>
              <li><strong>Advertising:</strong> Casino Mates may show advertising directed at adults. We do not knowingly show real-money gambling advertising inside Casino Mates or direct you to real-money casinos, bookmakers or wagering services, and Casino Mates must not be promoted as a way to win money or prizes. Rewarded advertising, if offered, grants play credits only, remains subject to responsible-play limits, and will not be offered to bypass a break, limit or self-exclusion. Report an advertisement that appears to promote real-money gambling to ${CONTACT_EMAIL}.</li>
              <li><strong>Fair play and social features:</strong> chat, friends, poker rooms and any voice/video features are for adult social play. Do not harass, threaten, groom, impersonate, defraud or solicit other players; do not arrange real-money side bets, loans, credit sales or off-app gambling through Casino Mates; and do not cheat, use bots or automation, exploit bugs, collude to manipulate outcomes, or interfere with servers, ledgers or other players. We may moderate content, void simulated results affected by error, cheating or abuse, adjust play-credit balances, and suspend or permanently ban accounts for breaches. Simulated results affected by a technical error are not a promise of any real-world payment.</li>
              <li><strong>Availability and jurisdiction:</strong> Casino Mates may not be available in every country or region, and features, games, limits and offers may vary or be withdrawn to comply with law, classification, store policy or responsible-play requirements. You are responsible for ensuring your use is lawful where you are. Nothing in this section limits your rights under the Australian Consumer Law or other law that cannot lawfully be excluded, and nothing in these terms makes Casino Mates a licensed gambling service or creates any entitlement to money or prizes.</li>
            </ul>
          </section>

          <section class="info-card">
            <h2>6. Acceptable Use</h2>
            <p style="margin-bottom:0">
              Do not misuse the apps or our backend: no attempting to access other users' data, probing or
              overloading the service, circumventing subscription or security controls, uploading unlawful
              content, or using the apps to harass others or break the law. ManageMyProperty collaborators
              may only access property data shared with them. We may limit, suspend or terminate access for
              misuse, and cooperate with law enforcement where required.
            </p>
          </section>

          <section class="info-card">
            <h2>7. Information in the Apps Is Not Professional Advice</h2>
            <p style="margin-bottom:0">
              The apps are record-keeping and tracking tools. Hatchy incubation schedules, CarFlip profit
              figures, ManageMyProperty rent, loan and tax summaries, and similar calculations or reminders
              are general information based on what you enter — not veterinary, financial, tax, legal or
              property-management advice. Check figures and obligations yourself or with a qualified
              professional. You remain responsible for animal welfare, vehicle transactions, tenancy and tax
              compliance, and any decisions you make using the apps.
            </p>
          </section>

          <section class="info-card">
            <h2>8. Availability, Changes and Backups</h2>
            <p style="margin-bottom:0">
              We work to keep the apps and cloud sync reliable, but we do not guarantee uninterrupted or
              error-free service. Features may change, and cloud services may be unavailable for maintenance
              or reasons outside our control; the offline core is designed to keep working without our
              servers. Keep your own backups of important records using in-app export/backup. Service
              announcements may be shown in-app.
            </p>
          </section>

          <section class="info-card">
            <h2>9. Consumer Guarantees and Liability</h2>
            <p>
              Nothing in these terms excludes, restricts or modifies any consumer guarantee, right or remedy
              under the Australian Consumer Law or other applicable law that cannot lawfully be excluded.
              Where the law allows us to limit our liability, our liability for a failure is limited, at our
              option, to re-supplying the service or paying the cost of re-supply.
            </p>
            <p style="margin-bottom:0">
              Subject to the paragraph above, the apps are provided "as is" and we are not liable for
              indirect or consequential loss, loss of profits, or loss of data where you could reasonably
              have kept a backup. Our total liability arising from the apps is limited to the amount you paid
              us (through the stores) in the 12 months before the claim, except where the law does not allow
              that limit.
            </p>
          </section>

          <section class="info-card">
            <h2>10. Account Deletion and Termination</h2>
            <p style="margin-bottom:0">
              You can delete your account at any time in-app or by email — see our
              <a href="/delete-account" style="color:#7dd3fc;text-decoration:underline">Account Deletion page</a>.
              Deletion removes your cloud account and synced data; local records stay on your device, and
              store subscriptions must be cancelled separately. We may terminate access for serious or
              repeated breaches of these terms.
            </p>
          </section>

          <section class="info-card">
            <h2>11. Privacy</h2>
            <p style="margin-bottom:0">
              Our <a href="/privacy" style="color:#7dd3fc;text-decoration:underline">Privacy Policy</a>
              explains what information the apps collect and how it is handled. It forms part of these terms.
            </p>
          </section>

          <section class="info-card">
            <h2>12. Apple and Google Store Terms</h2>
            <p style="margin-bottom:0">
              If you downloaded an app from the Apple App Store, Apple's standard Licensed Application End
              User Licence Agreement also applies, Apple is not responsible for the apps or support, and Apple
              is a third-party beneficiary of these terms for enforcement purposes. Google Play downloads are
              also subject to Google Play's terms. In case of conflict, store terms govern store billing and
              refunds.
            </p>
          </section>

          <section class="info-card">
            <h2>13. Governing Law and Changes</h2>
            <p style="margin-bottom:0">
              These terms are governed by the laws of South Australia and the Commonwealth of Australia, and
              you submit to the non-exclusive jurisdiction of its courts, without limiting consumer rights
              where you live. We may update these terms as the apps change; the current version will be at
              this page with its updated date, and material changes will be notified in-app or by email where
              practical. Continuing to use the apps after a change means you accept the updated terms.
              Questions: <strong>${CONTACT_EMAIL}</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>`;

  return renderLayout({
    title: `Terms of Service — ${STUDIO_NAME}`,
    description:
      "Terms of Service for Baking Soda Studios apps GameHub, Hatchy, CarFlip, ManageMyProperty and Casino Mates: licence, offline-first data, accounts, subscriptions, simulated gambling strictly 18+, self-exclusion and permanent ban, acceptable use, liability and Australian consumer law.",
    canonicalPath: "/terms",
    activeNav: "terms",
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
