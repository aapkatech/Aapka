import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const envPort = Number(process.env.PORT)
const hasValidPort = Number.isFinite(envPort) && envPort > 0

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: '0.0.0.0',
    ...(hasValidPort ? { port: envPort } : {}),
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    ...(hasValidPort ? { port: envPort } : {}),
    allowedHosts: true,
  },
})
