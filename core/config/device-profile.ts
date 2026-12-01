import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import type { Capabilities } from '@wdio/types';

export type DeviceCapabilities = Capabilities.RequestedStandaloneCapabilities;

export type DeviceProfile = {
  capabilities: DeviceCapabilities;
};

const defaultProfileName = 'android-emulator';

export function getDeviceProfile(profileName = process.env.DEVICE_PROFILE || defaultProfileName): DeviceProfile {
  const profiles = JSON.parse(
    readFileSync(resolve(process.cwd(), 'config', 'device-profiles.json'), 'utf8')
  ) as Record<string, DeviceProfile>;
  const profile = profiles[profileName];

  if (!profile) {
    throw new Error(`Device profile "${profileName}" was not found in config/device-profiles.json.`);
  }

  return profile;
}

export function deviceSelectionCapabilities(): DeviceCapabilities {
  const avd = process.env.ANDROID_AVD;
  const udid = process.env.ANDROID_UDID;

  return {
    ...(avd ? { 'appium:avd': avd } : {}),
    ...(udid ? { 'appium:udid': udid } : {})
  };
}

export function appResetCapabilities(): DeviceCapabilities {
  const reinstallApp = parseBooleanEnvironmentVariable('REINSTALL_APP', false);
  return { 'appium:fullReset': reinstallApp, 'appium:noReset': false };
}

function parseBooleanEnvironmentVariable(name: string, defaultValue: boolean): boolean {
  const value = process.env[name];
  if (value === undefined || value === '') {
    return defaultValue;
  }

  if (value === 'true') {
    return true;
  }

  if (value === 'false') {
    return false;
  }

  throw new Error(`${name} must be true or false.`);
}
