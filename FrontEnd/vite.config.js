import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        // Keep the browser-facing host so Spring sees proxied requests as same-origin.
        changeOrigin: false,
      },
    },
  },
})
