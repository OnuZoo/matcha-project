import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Port dikunci supaya sama di dua laptop dan cocok dengan
  // CORS_ALLOWED_ORIGINS=http://localhost:5173 di backend/.env
  server: { port: 5173, strictPort: true },
})
