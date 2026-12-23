import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const envPort = Number(process.env.PORT)
const hasValidPort = Number.isFinite(envPort) && envPort > 0
const devHost = process.env.HOST || (hasValidPort ? '0.0.0.0' : '127.0.0.1')
const allowedDevHosts = ['localhost', '127.0.0.1', '.aapka.co.in', '.airoapp.ai']

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: devHost,
    ...(hasValidPort ? { port: envPort } : {}),
    allowedHosts: allowedDevHosts,
  },
  preview: {
    host: devHost,
    ...(hasValidPort ? { port: envPort } : {}),
    allowedHosts: allowedDevHosts,
  },
})
