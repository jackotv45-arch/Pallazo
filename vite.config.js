import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const routes = JSON.parse(readFileSync(new URL('./src/routes.json', import.meta.url), 'utf8'));

function installRoutes(server) {
  server.middlewares.use((request, _response, next) => {
    const url = new URL(request.url || '/', 'http://localhost');
    const route = url.pathname.replace(/\/$/, '') || '/';
    if (route !== '/' && Object.hasOwn(routes, route)) request.url = `/${routes[route]}${url.search}`;
    next();
  });
}

export default defineConfig({
  plugins: [{ name: 'palazzo-routes', configureServer: installRoutes, configurePreviewServer: installRoutes }],
  build: { rollupOptions: { input: Object.fromEntries(Object.values(routes).map((page, i) => [`page${i}`, resolve(page)])) } },
});
