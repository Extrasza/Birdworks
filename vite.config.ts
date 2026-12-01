import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Com domínio próprio o site fica na raiz do domínio, então a base é '/'.
// (Sem domínio, no endereço https://<user>.github.io/Birdworks/, seria '/Birdworks/'.)
export default defineConfig({
  base: '/',
  plugins: [react()],
  // Libera o link de "Port Forwarding" do VS Code (dev tunnels) pra mostrar o site a alguém.
  preview: { allowedHosts: ['.devtunnels.ms'] },
});
