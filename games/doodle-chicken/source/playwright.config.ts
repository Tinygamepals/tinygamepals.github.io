import {defineConfig} from '@playwright/test'
export default defineConfig({
  testDir:'tests',testMatch:'*.browser.ts',timeout:90_000,workers:2,
  use:{baseURL:'http://localhost:4173'},
  projects:[{name:'chromium',use:{browserName:'chromium'}},{name:'webkit',use:{browserName:'webkit'}}],
  webServer:{command:'npm run preview -- --host localhost --port 4173 --strictPort',url:'http://localhost:4173',reuseExistingServer:false},
})
