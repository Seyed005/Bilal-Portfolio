import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { certificatesPlugin } from './vite.certificates.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), certificatesPlugin()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'three-engine', test: /node_modules[\\/]three[\\/]/ },
            { name: 'r3f-runtime', test: /node_modules[\\/]@react-three[\\/](fiber|drei)[\\/]/ },
          ],
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
})
