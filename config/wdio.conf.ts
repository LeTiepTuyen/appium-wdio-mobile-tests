import 'dotenv/config';

import { demoApp } from './app.js';
import {
  appResetCapabilities,
  deviceSelectionCapabilities,
  getDeviceProfile
} from '../core/config/device-profile.js';
import { appiumConnection, buildServices, configureLocalAndroidSdk } from '../core/config/services.js';

configureLocalAndroidSdk();

const deviceProfile = getDeviceProfile();

export const config: WebdriverIO.Config = {
  runner: 'local',
  ...appiumConnection(),
  specs: ['../tests/**/*.test.ts'],
  maxInstances: 1,
  logLevel: 'warn',
  waitforTimeout: 15_000,
  connectionRetryTimeout: 180_000,
  connectionRetryCount: 1,
  framework: 'mocha',
  reporters: [
    'spec',
    ['allure', { outputDir: './allure-results', disableWebdriverStepsReporting: true }]
  ],
  services: buildServices(),
  capabilities: [
    {
      ...deviceProfile.capabilities,
      'appium:app': demoApp.path,
      ...deviceSelectionCapabilities(),
      ...appResetCapabilities()
    }
  ],
  mochaOpts: {
    ui: 'bdd',
    timeout: 120_000,
    grep: process.env.TAG || undefined
  },
  afterTest: async (_test, _context, { passed }) => {
    if (!passed) {
      await browser.takeScreenshot();
    }
  }
};
