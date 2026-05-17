import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
/* index.css */



// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  server:{port:5173}
})
