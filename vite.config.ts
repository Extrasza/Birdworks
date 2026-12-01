import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',
  plugins: [react()],
  // port forwarding do VS Code
  preview: { allowedHosts: ['.devtunnels.ms'] },
});
