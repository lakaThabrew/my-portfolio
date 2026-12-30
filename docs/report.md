# Security Remediation Report – My Portfolio Website

**Website:** https://lakathabrew.github.io/my-portfolio/  
**Project:** `my-portfolio`  
**Hosting:** GitHub Pages (`/my-portfolio/` base path)  
**Environment:** Static website  
**Stack Detected:** Create React App (`react-scripts@5.0.1`), React `19.1.1`, TypeScript `4.9.5`, Tailwind CSS `3.4.17`, Framer Motion `12.34.0`, Three.js / React Three Fiber  
**Scope:** Local source code, dependency lockfile, and production build only. No commits, pushes, deployments, or GitHub setting changes were made.

---

## 1. Vulnerabilities Identified

| # | Issue / Finding | Affected File(s) | Technical Explanation | Risk Level | Status |
|---|-----------------|------------------|-----------------------|------------|--------|
| 1 | **Local production build emitted source maps** | `package.json`, `build/static/**/*.map` | `GENERATE_SOURCEMAP=false` was only set in `.github/workflows/deploy.yml`, not in `npm run build`. Running `npm run build` or `npm run deploy` locally generated **13 `.map` files** exposing original source code. | **Medium** | Confirmed |
| 2 | **Missing `Content-Security-Policy` and `referrer` meta policies** | `public/index.html` | No CSP or referrer policy was defined in the HTML document, leaving the app without browser-enforced origin restrictions for scripts, images, fonts, connections, or form targets. | **Medium** | Confirmed |
| 3 | **Vulnerable direct and transitive npm dependencies** | `package-lock.json` | Initial `npm audit` reported **76 vulnerabilities** (5 critical, 41 high, 20 moderate, 10 low), including `react-router-dom` (direct) and build/dev dependencies (`cross-spawn`, `proxy-addr`, `shell-quote`, `tar`, `websocket-driver`, etc.). | **High** (Build-time / dev-server) / **Medium** (Runtime) | Confirmed |
| 4 | **Unvalidated external URLs from RSS blog data** | `src/components/BlogPage.jsx`, `scripts/fetch-blogs.js` | Blog card links (`post.link`), thumbnails (`post.thumbnail`), and `extractImage()` (via `DOMParser`) were rendered without verifying that URLs use `http:`/`https:` schemes (defense-in-depth against compromised/malformed RSS feed entries). `getExcerpt()` only reads `textContent`, so it is safe from HTML injection. | **Low** | Potential (Defense-in-depth) |
| 5 | **Missing `noopener,noreferrer` on `window.open()` and inconsistent `rel` attributes** | `src/App.js`, `src/components/ContactPage.jsx`, `src/components/ExperiencePage.jsx`, `src/components/Footer.jsx`, `src/components/HomePage.jsx` | `handleViewCV()` called `window.open(..., "_blank")` without `"noopener,noreferrer"`, and several external links used `rel="noreferrer"` instead of explicit `rel="noopener noreferrer"`. | **Low** | Confirmed |
| 6 | **Missing input length limits & production error logging on contact form** | `src/App.js`, `src/components/ContactPage.jsx` | Contact form fields lacked `maxLength` attributes and `autocomplete` hints; `console.error` logged Formspree error details unconditionally in production builds. | **Low** | Confirmed |
| 7 | **DIRB paths & HTTP 503 findings** | `public/assets/`, `build/` | Legitimate static paths (`assets/`, `assets/projects/`, `favicon.ico`, `index.html`, `robots.txt`, `static/css/`, `static/js/`). No PHP files, PHPMailer, `ko_KR`, `AdminTools`, or `movies` directories exist anywhere in `src/`, `public/`, or `build/` (the word "movies" only appeared in a Medium blog post title in `src/data/blogs.json`). No backup/temp/config files exist in `public/assets/`. | **Informational** | Verified (False positives / Legitimate assets) |
| 8 | **Secrets & sensitive information exposure** | Entire repo & `build/` | No API keys, tokens, private keys, database connection strings, `.env` files, or credentials were found in source code or production bundles. A regex match in `main.*.js` for `BEGIN .*PRIVATE KEY` was a false positive from prose inside a Medium cryptography blog post (*"you begin to see..."* / *"Alice Chooses a Private Key"*). Note: `Lakmana_Thabrew_CV_Updated.tex` is tracked in git root but is **not** in `public/` or `build/` and is not served by GitHub Pages. | **Informational** | Verified (Clean) |

---

## 2. Fixes Implemented

- **`package.json`**
  - **Changed:** Updated `"build"` to:
    ```json
    "build": "node -e \"process.env.GENERATE_SOURCEMAP='false'; require('react-scripts/scripts/build');\""
    ```
  - **Why / Security Benefit:** Ensures local `npm run build` and `npm run deploy` never generate `.map` files on Windows, macOS, or Linux, with zero added dependencies.
- **`public/index.html`**
  - **Changed:** Added `<meta name="referrer" content="strict-origin-when-cross-origin" />` and a `<meta http-equiv="Content-Security-Policy" ...>` tailored to the exact origins used by the app:
    - `default-src 'self'`
    - `script-src 'self'`
    - `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com` (needed for React/Framer Motion inline styles and Google Fonts CSS)
    - `font-src 'self' https://fonts.gstatic.com data:`
    - `img-src 'self' data: blob: https://cdn-images-1.medium.com https://medium.com https://images.unsplash.com https://grainy-gradients.vercel.app`
    - `media-src 'self'`
    - `connect-src 'self' https://formspree.io`
    - `object-src 'none'; base-uri 'self'; form-action 'self' https://formspree.io; upgrade-insecure-requests`
  - **Why / Security Benefit:** Mitigates XSS/data-exfiltration vectors and restricts outbound connections/forms to explicitly required origins while preserving animations, fonts, media, and Formspree submission.
- **`src/App.js`**
  - **Changed:** Added `"noopener,noreferrer"` to `window.open()` in `handleViewCV`, added `link.rel = "noopener noreferrer"` in `handleDownloadCV`, and gated `console.error` calls in `handleContactSubmit` behind `process.env.NODE_ENV !== 'production'`.
  - **Why / Security Benefit:** Prevents reverse-tabnabbing on programmatic tab opening and stops internal error details from leaking to the production browser console.
- **`src/components/BlogPage.jsx`**
  - **Changed:** Added `sanitizeHttpUrl()` (allows only `http:` and `https:` via `new URL()`) and applied it to `post.link`, `post.thumbnail`, and `extractImage()` output (reading `getAttribute("src")`).
  - **Why / Security Benefit:** Prevents `javascript:` or unexpected URI scheme injection from malformed/compromised RSS feed entries.
- **`scripts/fetch-blogs.js`**
  - **Changed:** Added `sanitizeUrl()` and applied it to RSS `link`, fallback `guid`, and extracted `thumbnail` before writing `src/data/blogs.json`.
  - **Why / Security Benefit:** Defense-in-depth at ingestion time so unsafe URI schemes are never committed to `src/data/blogs.json`.
- **`src/components/ContactPage.jsx`**
  - **Changed:** Updated `rel="noreferrer"` to `rel="noopener noreferrer"` and added `maxLength` (`100`/`100`/`254`/`200`/`5000`) and `autoComplete` attributes on contact form inputs.
  - **Why / Security Benefit:** Hardens external links and constrains client-side form input sizes without changing the UI.
- **`src/components/ExperiencePage.jsx`, `src/components/Footer.jsx`, `src/components/HomePage.jsx`**
  - **Changed:** Standardized all `target="_blank"` links from `rel="noreferrer"` to `rel="noopener noreferrer"`.
  - **Why / Security Benefit:** Explicit reverse-tabnabbing and referrer protection across all external links.
- **`package-lock.json`**
  - **Changed:** Ran `npm audit fix` (strictly **without** `--force`). Removed 57 packages, changed 98, added 5.
  - **Why / Security Benefit:** Reduced total vulnerabilities from **76 → 41** (fixed **35 vulnerabilities**, including 4 of 5 critical issues and the direct `react-router-dom` vulnerability).

---

## 3. Findings Not Fixed (Hosting & Framework Limitations)

1. **GitHub Pages HTTP Security Headers & TLS:**
   - GitHub Pages does **not** support custom HTTP response headers via repository files (e.g., `_headers` or `.htaccess`).
   - Consequently, the following cannot be enforced by frontend code alone and were **not** faked via HTML meta tags:
     - `frame-ancestors` (not supported in `<meta>` CSP) / `X-Frame-Options`
     - `Strict-Transport-Security` (HSTS)
     - `X-Content-Type-Options: nosniff`
     - `Permissions-Policy`
   - Server-side TLS details (CBC cipher suite availability, OCSP stapling) are managed solely by GitHub Pages.
   - **Recommended Remediation:** Place the custom domain behind a reverse proxy/CDN such as Cloudflare (with HSTS, response header transform rules, and modern TLS 1.2/1.3 cipher suites), or migrate hosting to Cloudflare Pages / Vercel / Netlify where custom headers are natively configurable.
2. **Remaining 41 transitive vulnerabilities under `react-scripts@5.0.1`:**
   - **Count after `npm audit fix`:** 41 (9 low, 9 moderate, 22 high, 1 critical — `websocket-driver` in `sockjs`/`webpack-dev-server`).
   - All remaining advisories are in unmaintained Create React App build-time, dev-server, or Jest dependencies (not executed in the deployed static site). Fixing them automatically requires `npm audit fix --force`, which proposes a breaking downgrade to `react-scripts@0.0.0`.
   - **Recommended Remediation:** Plan a future migration from Create React App (`react-scripts`) to **Vite** (and optionally Vitest) to eliminate these legacy build-time advisories.
3. **Public Git Repository Note:**
   - `Lakmana_Thabrew_CV_Updated.tex` is tracked at the repository root (not served on the website, but readable in the public git repo). Review whether you want it kept public.
   - `src/App.js` posts contact form submissions directly to Formspree (`https://formspree.io/f/xvzogzyd`), which is a public form endpoint (not a private secret).

---

## 4. Verification Results

- **Dependency Audit (`npm audit`):**
  - Before: `76` vulnerabilities (`10 low, 20 moderate, 41 high, 5 critical`)
  - After `npm audit fix`: `41` vulnerabilities (`9 low, 9 moderate, 22 high, 1 critical`) — **35 resolved safely**
- **Unit Tests (`npm test -- --watchAll=false`):**
  - **Passed:** `3 passed, 3 total` suites, `18 passed, 18 total` tests (`62.186 s`)
  - Note: Existing React `act(...)` warnings appeared on suspended resource tests (pre-existing test noise, all tests pass).
- **Production Build (`npm run build`):**
  - **Result:** `Compiled successfully.` (`main.3e08849b.js`: `461.64 kB` gzipped, `main.31ef3a9a.css`: `11.27 kB` gzipped)
  - **Base path:** Confirmed `/my-portfolio/` in `build/index.html`
- **Source Map Inspection:**
  - **Count in `build/`:** `0` `.map` files (down from `13`)
- **Secret Exposure Inspection:**
  - Verified no real credentials, API keys, tokens, or private keys in source code or production bundles.
- **Asset Integrity:**
  - `build/assets/Designs`: 53 files
  - `build/assets/Gallery`: 83 files
  - `build/assets/Logoes`: 51 files
  - `build/assets/projects`: 29 files
- **External Link Check:**
  - `0` remaining `rel="noreferrer"` without `noopener` across `src/`.

---

## 5. Modified Files

- `package.json` — Disabled production source maps cross-platform in `build` script.
- `package-lock.json` — Applied safe semver-compatible `npm audit fix` updates.
- `public/index.html` — Added `referrer` and `Content-Security-Policy` meta tags.
- `scripts/fetch-blogs.js` — Added URL scheme sanitization for RSS feed ingestion.
- `src/App.js` — Added `noopener,noreferrer` to `window.open` / download link and gated production `console.error`.
- `src/components/BlogPage.jsx` — Added `sanitizeHttpUrl()` validation for blog links and thumbnails.
- `src/components/ContactPage.jsx` — Updated `rel="noopener noreferrer"`, added `maxLength` and `autoComplete`.
- `src/components/ExperiencePage.jsx` — Updated `rel="noopener noreferrer"`.
- `src/components/Footer.jsx` — Updated `rel="noopener noreferrer"`.
- `src/components/HomePage.jsx` — Updated `rel="noopener noreferrer"`.

---

## 6. Final Status

- **Production build succeeds:** Yes (`Compiled successfully.`).
- **Existing functionality preserved:** Yes (all 18 tests pass, all assets and `/my-portfolio/` base path intact).
- **Remaining issues:** 41 transitive build-time/dev-server vulnerabilities pinned under `react-scripts@5.0.1` (requiring future migration to Vite).
- **Hosting-level changes recommended:** Yes, if you want HTTP-header-level protections (`HSTS`, `X-Content-Type-Options`, `frame-ancestors`/`X-Frame-Options`, `Permissions-Policy`) or tighter TLS cipher/OCSP configuration beyond GitHub Pages defaults.
- **Git status:** Clean local modifications only — **nothing was committed, pushed, or deployed.**
