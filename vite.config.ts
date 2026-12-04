import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' so the site works under https://<user>.github.io/qua-tang/
export default defineConfig({
  base: './',
  plugins: [react()],
})
