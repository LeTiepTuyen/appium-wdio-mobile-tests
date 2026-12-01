import { resolve } from 'node:path';

const version = '2.2.0';
const fileName = `android.wdio.native.app.v${version}.apk`;

export const demoApp = {
  version,
  packageName: 'com.wdiodemoapp',
  url: `https://github.com/webdriverio/native-demo-app/releases/download/v${version}/${fileName}`,
  path: resolve(process.cwd(), 'apps', 'android', fileName)
} as const;
