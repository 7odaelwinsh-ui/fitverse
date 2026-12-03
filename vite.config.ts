import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function coachBotApiPlugin() {
  let apiAppPromise = null;
  const getApiApp = () => {
    if (!apiAppPromise) {
      apiAppPromise = import('./server/index.js').then(({ createApp }) => createApp());
    }
    return apiAppPromise;
  };

  const handleApi = async (req, res, next) => {
    if (req.url && req.url.startsWith('/api/')) {
      try {
        const apiApp = await getApiApp();
        return apiApp(req, res, next);
      } catch (error) {
        return next(error);
      }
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

const port = Number(process.env.PORT) || 3000;

export default defineConfig({
  plugins: [react(), coachBotApiPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    host: '0.0.0.0',
    port,
  },
  preview: {
    host: '0.0.0.0',
    port,
    allowedHosts: true,
  },
});
