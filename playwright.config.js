// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { workers } from 'node:cluster';
/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  timeout : 40*1000,
  expect:{
  timeout : 5000,
  },
  reporter : 'html',
  workers : 3,
  use :
  {
   browserName: 'chromium',
   headless : false

  },
  
  });

module.exports = config