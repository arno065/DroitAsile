import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      injectRegister: false,
      includeManifestIcons: false,
      workbox: {
        clientsClaim: true,
        globPatterns: ['**/*.{html,js,css,png,ico}'],
        navigateFallback: 'index.html',
      },
      manifest: {
        id: './',
        name: 'DroitAsile',
        short_name: 'DroitAsile',
        description: 'Guide pratique & Mode Guichet — État civil et protection en France',
        lang: 'fr',
        start_url: './',
        scope: './',
        display: 'standalone',
        theme_color: '#19352e',
        background_color: '#f5f6ef',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
});
