import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');

    const apiUrl = env.VITE_API_URL || 'http://127.0.0.1:5020';
    const port = Number(env.VITE_FRONTEND_PORT || 5173);

    const proxy = {
        '/api': {
            target: apiUrl,
            changeOrigin: true,
            ws: true
        }
    };

    return {
        plugins: [react()],

        server: {
            host: '0.0.0.0',
            port,
            strictPort: true,
            proxy
        },

        preview: {
            host: '0.0.0.0',
            port,
            strictPort: true,
            proxy
        }
    };
});