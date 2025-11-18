import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: '127.0.0.1', // Explicitly set to localhost
    strictPort: true,  // Don't try other ports if 5173 is busy
    open: true         // Auto-open browser
  }
})