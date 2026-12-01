import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serve o site em https://<user>.github.io/Birdworks/
// Se um dia usar domínio próprio ou repo <user>.github.io, troque para '/'.
export default defineConfig({
  base: '/Birdworks/',
  plugins: [react()],
});
