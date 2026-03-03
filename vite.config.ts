import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
     VitePWA({
    registerType: "autoUpdate",
    manifest: {
      name: "Snake Pro",
      short_name: "Snake",
      theme_color: "#000000",
      icons: [
        {
          src: "/icon-192.png",
          sizes: "192x192",
          type: "image/png"
        }
      ]
    }
  })
  ],
})
