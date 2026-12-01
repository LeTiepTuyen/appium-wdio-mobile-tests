import { existsSync } from 'node:fs';

import type { Services } from '@wdio/types';

export function configureLocalAndroidSdk(): void {
  const sdkPath = process.env.ANDROID_HOME ?? process.env.ANDROID_SDK_ROOT;

  if (!sdkPath || !existsSync(sdkPath)) {
    throw new Error('ANDROID_HOME must point to an installed Android SDK. See README, section "Prerequisites".');
  }

  process.env.ANDROID_HOME ??= sdkPath;
  process.env.ANDROID_SDK_ROOT ??= sdkPath;
}

export function buildServices(): Services.ServiceEntry[] {
  const { address, port } = appiumOptions();

  return [
    [
      'appium',
      {
        args: {
          address,
          port,
          allowInsecure: 'uiautomator2:chromedriver_autodownload'
        },
        logPath: './logs'
      }
    ]
  ];
}

export function appiumConnection(): Partial<WebdriverIO.Config> {
  const { address, port } = appiumOptions();
  return { hostname: address, port, path: '/' };
}

function appiumOptions(): { address: string; port: number } {
  const port = Number(process.env.APPIUM_PORT || 4723);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error('APPIUM_PORT must be an integer between 1 and 65535.');
  }

  return {
    address: process.env.APPIUM_HOST || '127.0.0.1',
    port
  };
}
