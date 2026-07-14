import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// vite config for the blog project
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
})
