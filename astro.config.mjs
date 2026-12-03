// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://elbulbol.github.io',

  security: {
    /**
     * Content-Security-Policy, emitted by Astro as a <meta http-equiv> tag at
     * build time with a sha256 hash for every script and style it renders.
     * GitHub Pages cannot send custom headers, so header-only protections
     * (frame-ancestors, X-Frame-Options) are not available here.
     *
     * Keep it strict: no inline `style="…"` attributes, no `define:vars`
     * scripts, no third-party origins. Note: CSP is not applied in `astro dev`;
     * check with `npm run build && npm run preview`.
     */
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "media-src 'self'",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
        "upgrade-insecure-requests",
      ],
    },
  },

  vite: {
    build: {
      // Never inline fonts as data: URIs — they would be blocked by
      // `font-src 'self'` above (fontsource ships a 2 KB cyrillic-ext subset
      // that falls under Vite's default 4 KB inline limit).
      assetsInlineLimit: (filePath) => (/\.(woff2?|ttf|otf)$/i.test(filePath) ? false : undefined),
    },
  },
});
