import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // The mobile workspace uses React 19 and npm hoists it to the repo root; make every
    // package in this app resolve the web app's own React 18.
    dedupe: ["react", "react-dom"],
    alias: {
      "@": path.resolve(__dirname, "./"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@lib": path.resolve(__dirname, "./src/lib"),
      "@features": path.resolve(__dirname, "./src/features"),
      "@app": path.resolve(__dirname, "./src/app"),
    },
  },
  // Serve on the same host as VITE_API_BASE_URL (127.0.0.1) so the session
  // cookie isn't dropped as cross-site. Fixed port because CORS only allows 5173.
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
  },
})
