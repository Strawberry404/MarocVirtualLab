import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('pedagogicalCoach')) return 'data-coach';
          if (
            id.includes('Pedagogy') ||
            id.includes('courseSheetsData') ||
            id.includes('realWorldData') ||
            id.includes('pedagogyData')
          ) {
            return 'data-pedagogy';
          }
          if (id.includes('Labs.ts')) return 'data-labs';
          if (!id.includes('node_modules')) return;
          if (id.includes('/three/') || id.includes('\\three\\')) return 'vendor-three';
          if (id.includes('/katex/') || id.includes('\\katex\\')) return 'vendor-katex';
          if (id.includes('/lucide-react/') || id.includes('\\lucide-react\\')) return 'vendor-icons';
          if (
            id.includes('/react/') ||
            id.includes('\\react\\') ||
            id.includes('/react-dom/') ||
            id.includes('\\react-dom\\') ||
            id.includes('/scheduler/') ||
            id.includes('\\scheduler\\')
          ) {
            return 'vendor-react';
          }
        },
      },
    },
  },
});
