import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El cliente consume exclusivamente el BFF en http://localhost:3000.
// No se configura proxy: el BFF habilita CORS con app.enableCors().
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 4173,
  },
});
