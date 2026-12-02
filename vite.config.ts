import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createApp } from './server/index.js';

function coachBotApiPlugin() {
  const apiApp = createApp();
  const handleApi = (req, res, next) => {
    if (req.url && req.url.startsWith('/api/')) {
      return apiApp(req, res, next);
    }
    return next();
  };

  return {
    name: 'coach-bot-api',
    configureServer(server) {
      server.middlewares.use(handleApi);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleApi);
    },
  };
}

export default defineConfig({
  plugins: [react(), coachBotApiPlugin()],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  preview: { host: '0.0.0.0', port: 3000 },
});
