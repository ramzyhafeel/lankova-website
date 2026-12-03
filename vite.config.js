import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  server: { port: 5174, strictPort: true },
  preview: { port: 5173, strictPort: true },
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const modulePath = id.replaceAll('\\', '/');
          if (modulePath.includes('/node_modules/react-dom/')) return 'react-dom';
          if (modulePath.includes('/node_modules/react/') || modulePath.includes('/node_modules/scheduler/')) return 'react-core';
          if (modulePath.includes('/node_modules/react-router/') || modulePath.includes('/node_modules/react-router-dom/')) return 'router';
        },
      },
    },
  },
})
