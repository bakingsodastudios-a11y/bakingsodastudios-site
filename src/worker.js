import { APPS, findAppBySlug } from "./apps.js";
import { renderAuthCallbackPage } from "./auth_callback.js";
import { SITE_ORIGIN } from "./layout.js";
import {
  renderAppPage,
  renderDeleteAccountPage,
  renderHomePage,
  renderNotFoundPage,
  renderPrivacyPage,
  renderTermsPage,
} from "./pages.js";
import { STYLES_CSS } from "./styles_bundle.js";

const ASSETS_BASE =
  "https://raw.githubusercontent.com/bakingsodastudios-a11y/bakingsodastudios-site/main/assets";

const PUBLIC_ASSETS = {
  "/assets/logo.png": {
    url: `${ASSETS_BASE}/logo.png`,
    contentType: "image/png",
  },
  "/assets/gamehub/01_dashboard.webp": {
    url: `${ASSETS_BASE}/gamehub/01_dashboard.webp`,
    contentType: "image/webp",
  },
  "/assets/gamehub/02_games_grid.webp": {
    url: `${ASSETS_BASE}/gamehub/02_games_grid.webp`,
    contentType: "image/webp",
  },
  "/assets/gamehub/03_skyward.webp": {
    url: `${ASSETS_BASE}/gamehub/03_skyward.webp`,
    contentType: "image/webp",
  },
  "/assets/gamehub/04_gummy_pack.webp": {
    url: `${ASSETS_BASE}/gamehub/04_gummy_pack.webp`,
    contentType: "image/webp",
  },
};

const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000",
  // Inline <script> (home filter) and inline style attributes are used by
  // pages.js, so 'unsafe-inline' is required until those are extracted.
  // Everything else is locked to this origin.
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "form-action 'self'",
  ].join("; "),
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

function htmlResponse(html, status = 200, method = "GET") {
  return new Response(method === "HEAD" ? null : html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      ...SECURITY_HEADERS,
    },
  });
}

// Auth callbacks carry one-time codes / session tokens in the URL, so this
// response must never be cached, indexed, or leak the URL via Referer.
// The page itself is self-contained (no external assets) and does all
// parameter handling client-side; the Worker never reads the query string.
function authCallbackResponse(method = "GET") {
  return new Response(method === "HEAD" ? null : renderAuthCallbackPage(), {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Security-Policy":
        "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

function textResponse(body, contentType, cacheControl = "public, max-age=3600", method = "GET") {
  return new Response(method === "HEAD" ? null : body, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": cacheControl,
      ...SECURITY_HEADERS,
    },
  });
}

function renderSitemap() {
  const urls = [
    "/",
    "/privacy",
    "/terms",
    "/delete-account",
    ...APPS.map((app) => `/apps/${app.slug}`),
  ];
  const items = urls
    .map((path) => `  <url><loc>${SITE_ORIGIN}${path}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;
}

export default {
  async fetch(request) {
    const method = request.method.toUpperCase();
    if (method !== "GET" && method !== "HEAD") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: { Allow: "GET, HEAD", ...SECURITY_HEADERS },
      });
    }

    const url = new URL(request.url);
    const rawPath = url.pathname;
    const path = rawPath.length > 1 && rawPath.endsWith("/") ? rawPath.slice(0, -1) : rawPath;

    if (path === "/google96872395b030d8e0.html") {
      return textResponse(
        "google-site-verification: google96872395b030d8e0.html\n",
        "text/html; charset=utf-8",
        "public, max-age=3600",
        method,
      );
    }

    if (path === "/styles.css") {
      return textResponse(STYLES_CSS, "text/css; charset=utf-8", "public, max-age=3600", method);
    }

    if (path === "/robots.txt") {
      return textResponse(
        `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`,
        "text/plain; charset=utf-8",
        "public, max-age=3600",
        method,
      );
    }

    if (path === "/sitemap.xml") {
      return textResponse(renderSitemap(), "application/xml; charset=utf-8", "public, max-age=3600", method);
    }

    const assetPath = path === "/favicon.png" ? "/assets/logo.png" : path;
    const assetEntry = Object.prototype.hasOwnProperty.call(PUBLIC_ASSETS, assetPath)
      ? PUBLIC_ASSETS[assetPath]
      : null;
    if (assetEntry) {
      const upstream = await fetch(assetEntry.url, {
        cf: { cacheEverything: true, cacheTtl: 86400 },
      });
      if (!upstream.ok) {
        return new Response("Asset unavailable", { status: 502, headers: SECURITY_HEADERS });
      }
      if (method === "HEAD") {
        await upstream.body?.cancel();
      }
      return new Response(method === "HEAD" ? null : upstream.body, {
        status: 200,
        headers: {
          "Content-Type": assetEntry.contentType,
          "Cache-Control": "public, max-age=86400",
          ...SECURITY_HEADERS,
        },
      });
    }

    if (path === "/") {
      return htmlResponse(renderHomePage(APPS), 200, method);
    }

    if (path === "/delete-account") {
      return htmlResponse(renderDeleteAccountPage(), 200, method);
    }

    if (path === "/auth/callback") {
      return authCallbackResponse(method);
    }

    if (path === "/privacy") {
      return htmlResponse(renderPrivacyPage(), 200, method);
    }

    if (path === "/terms") {
      return htmlResponse(renderTermsPage(), 200, method);
    }

    if (path === "/apps/neon-kitsune") {
      return new Response(null, {
        status: 301,
        headers: { Location: "/apps/casino-mates", ...SECURITY_HEADERS },
      });
    }

    if (path.startsWith("/apps/")) {
      const slug = path.slice("/apps/".length);
      const app = findAppBySlug(slug);
      if (app) {
        return htmlResponse(renderAppPage(app, APPS), 200, method);
      }
    }

    return htmlResponse(renderNotFoundPage(APPS), 404, method);
  },
};
