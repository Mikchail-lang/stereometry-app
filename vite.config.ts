import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa' // <-- Импортируем плагин

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'Стереометрия ЕГЭ',
        short_name: 'Стереометрия',
        description: 'Интерактивный тренажер для подготовки к заданию №3 базового ЕГЭ',
        theme_color: '#4f46e5', // Фиолетовый цвет (как у кнопки Экзамена)
        background_color: '#f3f4f6',
        display: 'standalone', // Открывать на весь экран без адресной строки
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  base: '/stereometry-app/', // Не забудьте, это должно остаться здесь!
})