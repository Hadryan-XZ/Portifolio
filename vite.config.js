import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração do Vite: só precisa ligar o plugin do React.
export default defineConfig({
  plugins: [react()],
});
