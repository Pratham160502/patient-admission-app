import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'      // keep your existing line as is
import tailwindcss from '@tailwindcss/vite'   // ADD this

export default defineConfig({
  plugins: [react(), tailwindcss()],          // add tailwindcss() here
})
