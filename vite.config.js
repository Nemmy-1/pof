import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // bind to all addresses so network IP is shown and the site is reachable from other devices
    host: true
    // alternatively use host: '0.0.0.0' to explicitly bind to all interfaces
  },
})
