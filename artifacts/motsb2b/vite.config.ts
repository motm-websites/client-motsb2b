import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

import runtimeErrorOverlay from '@replit/vite-plugin-runtime-error-modal';
import { buildPseoSitemapFiles } from './scripts/pseo-sitemap.mjs';

const rawPort = process.env.PORT;

if (!rawPort) {
  throw new Error(
    'PORT environment variable is required but was not provided.',
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH;

if (!basePath) {
  throw new Error(
    'BASE_PATH environment variable is required but was not provided.',
  );
}

// Serves /pseo-sitemap.xml live under `vite dev` and `vite preview`, built
// on each request from src/data/pseo-pages.json via scripts/pseo-sitemap.mjs
// — the same module scripts/generate-pseo-sitemap.mjs uses to write the
// static file for the production build (a plain static host, with no
// server to run this middleware in production). This is what makes the
// route actually respond locally instead of 404ing: `vite dev` never
// touches dist/, so the build-time file alone isn't reachable there.
function pseoSitemapDevPlugin(): Plugin {
  const rootDir = path.resolve(import.meta.dirname);
  const urlPath = `${basePath!.endsWith('/') ? basePath : `${basePath}/`}pseo-sitemap.xml`;

  const serve = async (
    req: { url?: string },
    res: { setHeader: (name: string, value: string) => void; end: (body: string) => void },
    next: (err?: unknown) => void,
  ) => {
    if (!req.url || req.url.split('?')[0] !== urlPath) {
      next();
      return;
    }
    try {
      const { files } = await buildPseoSitemapFiles(rootDir);
      const entry = files.find((f) => f.name === 'pseo-sitemap.xml');
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.end(entry!.content);
    } catch (err) {
      next(err);
    }
  };

  return {
    name: 'pseo-sitemap-dev-middleware',
    configureServer(server) {
      server.middlewares.use(serve);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serve);
    },
  };
}

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    pseoSitemapDevPlugin(),
    ...(process.env.NODE_ENV !== 'production' &&
    process.env.REPL_ID !== undefined
      ? [
          await import('@replit/vite-plugin-cartographer').then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, '..'),
            }),
          ),
          await import('@replit/vite-plugin-dev-banner').then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(
        import.meta.dirname,
        '..',
        '..',
        'attached_assets',
      ),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: {
      strict: true,
    },
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
