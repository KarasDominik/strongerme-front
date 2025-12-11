import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
    server: {
      proxy: {
          '/api/v1/users': {
              target: 'http://localhost:8081',
              changeOrigin: true,
          },
          '/api/v1/member/useraccount': {
              target: 'http://localhost:8081',
              changeOrigin: true,
          },
          '/api/v1/member/measurements': {
              target: 'http://localhost:8083',
              changeOrigin: true,
          }
      }
    }
})
