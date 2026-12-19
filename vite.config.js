import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev-only config. The preview proxy reaches the dev server through a rotating
// sandbox hostname, so host checking is relaxed for the development server only.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
  },
})
