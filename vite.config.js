import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  server: {
    // the backend's cors only lets in localhost:5173. without strictPort vite quietly
    // hops to 5174 when 5173 is busy and every api call dies with a network error
    port: 5173,
    strictPort: true,
  },
})
