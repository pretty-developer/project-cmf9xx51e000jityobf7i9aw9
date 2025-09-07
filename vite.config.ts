import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const publicHost = env.VITE_PUBLIC_HOST; // optional, e.g. project-xxxx.prettyai.dev

  return {
    plugins: [react()],
    resolve: {
      alias: { '@': '/src' },
    },
    server: {
      host: true,            // listen on 0.0.0.0
      port: 3000,            // matches container/Nginx preview proxy
      strictPort: true,
      open: false,
      allowedHosts: ['.prettyai.dev', 'localhost', '127.0.0.1'],
      // Optional HMR over HTTPS behind proxy; set VITE_PUBLIC_HOST when needed
      hmr: publicHost
        ? { host: publicHost, protocol: 'wss', clientPort: 443 }
        : undefined,
    },
  };
});
