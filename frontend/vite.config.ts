import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          $govuk-header-background: #0b0c0c;
          $govuk-header-border-color: #1d70b8;
          $govuk-header-border-width: 10px;
        `
      }
    }
  }
})
