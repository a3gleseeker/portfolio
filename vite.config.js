import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.CF_PAGES ? '/' : '/portfolio/',
  plugins: [react()],
})
