
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/myreactproject-galaxyhub/',
  plugins: [react()],
  devtools: {
    embeddedVisibility: 'hidden'
  }
});
