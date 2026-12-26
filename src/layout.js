export const SITE_ORIGIN = "https://bakingsodastudios.bakingsodastudios.workers.dev";
export const STUDIO_NAME = "Baking Soda Studios";
export const CONTACT_EMAIL = "bakingsodastudios@gmail.com";

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderLayout({
  title,
  description,
  canonicalPath = "/",
  activeNav = "",
  bodyHtml = "",
  extraScript = "",
}) {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;
  const ogImage = `${SITE_ORIGIN}/assets/logo.png`;

  const navItem = (href, label, key) => {
    const cls = activeNav === key ? ' class="active"' : "";
    return `<a href="${href}"${cls}>${escapeHtml(label)}</a>`;
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDesc}">
  <meta name="theme-color" content="#071120">
  <meta name="google-site-verification" content="6WbtIyEydCVF0tItdMzHeYxeo_fsgdPD6qUazEGsRnM">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${STUDIO_NAME}">
  <meta property="og:title" content="${safeTitle}">
  <meta property="og:description" content="${safeDesc}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${safeTitle}">
  <meta name="twitter:description" content="${safeDesc}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <link rel="icon" type="image/png" href="/assets/logo.png">
  <link rel="apple-touch-icon" href="/assets/logo.png">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <header class="site-header">
    <div class="container nav-row">
      <a class="brand" href="/">
        <img src="/assets/logo.png" alt="${STUDIO_NAME} logo" width="40" height="40">
        <span>${STUDIO_NAME}</span>
      </a>
      <nav class="nav-links" aria-label="Primary navigation">
        ${navItem("/#apps", "Apps", "apps")}
        ${navItem("/apps/gamehub", "GameHub", "gamehub")}
        ${navItem("/#roadmap", "Progress", "roadmap")}
        ${navItem("/privacy", "Privacy", "privacy")}
        ${navItem("/terms", "Terms", "terms")}
        ${navItem("/delete-account", "Delete Account", "delete")}
      </nav>
    </div>
  </header>

  <main>${bodyHtml}</main>

  <footer class="site-footer">
    <div class="container footer-row">
      <div>&copy; ${new Date().getUTCFullYear()} ${STUDIO_NAME}. Independent Android &amp; iOS software.</div>
      <div class="footer-links">
        <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
        <a href="https://github.com/bakingsodastudios-a11y" target="_blank" rel="noopener">GitHub</a>
        <a href="https://ko-fi.com/bakingsodastudios" target="_blank" rel="noopener">Ko-fi</a>
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
        <a href="/delete-account">Account Deletion</a>
      </div>
    </div>
  </footer>
  ${extraScript}
</body>
</html>`;
}
