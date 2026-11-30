import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@mui')) return 'mui'
            if (id.includes('firebase')) return 'firebase'
            if (id.includes('@tanstack')) return 'query'
            if (id.includes('i18next')) return 'i18n'
            if (
              id.includes('/react/') ||
              id.includes('react-dom') ||
              id.includes('react-router') ||
              id.includes('scheduler')
            ) {
              return 'react'
            }
            return 'vendor'
          }
        },
      },
    },
  },
})
