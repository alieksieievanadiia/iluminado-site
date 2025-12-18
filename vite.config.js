import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/iluminado-site/', // <--- ВАЖНО: Добавь это (слеши с двух сторон обязательны)
})