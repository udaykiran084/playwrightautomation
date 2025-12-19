// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',
  timeout: 50_0000,
  expect:{
    timeout:50_000,
    
  },
  reporter: 'html',
  use: {
    
   browserName:'chromium',
    actionTimeout: 50_000,        // wait longer for click/fill actions
    navigationTimeout: 50_000, 


     launchOptions: {
      slowMo: 1500,                // removes flakiness (debug-friendly)
    
  },
  


}});

