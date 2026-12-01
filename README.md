# Appium + WebdriverIO mobile tests

UI test automation for a native Android app, written in TypeScript with [WebdriverIO](https://webdriver.io/) and [Appium](https://appium.io/), running on a local Android emulator.

**App under test:** the free, open-source [WebdriverIO native demo app](https://github.com/webdriverio/native-demo-app) v2.2.0 (`com.wdiodemoapp`),
built by the WebdriverIO team for practising mobile automation. The APK (about 120 MB) is not committed; `npm run app:download` fetches it from the official GitHub release.

![VS Code and the Android emulator during a test run](docs/images/desktop.jpg)

## Screenshots

Captured from a real run on an Android 17 emulator.

| Login | Forms | Drag and drop | WebView |
| --- | --- | --- | --- |
| <img src="docs/images/login-success.png" alt="Login success alert" width="200"> | <img src="docs/images/forms.png" alt="Forms screen" width="200"> | <img src="docs/images/drag-solved.png" alt="Solved puzzle" width="200"> | <img src="docs/images/webview.png" alt="WebView" width="200"> |

![Allure report overview: 12 of 12 tests passed](docs/images/allure-overview.png)

## Tech stack

| Tool | Version | Role |
| --- | --- | --- |
| Node.js | 24 LTS (>= 24.22.1), 22 (>= 22.23.4) or 26 (>= 26.12.1) | Runtime |
| WebdriverIO | 10.2 | Test runner with Mocha, element and gesture API |
| Appium + UiAutomator2 driver | 4.0 + 10.4 | Drives the Android device over the WebDriver protocol |
| Allure Report | 3.x | HTML test report |
| TypeScript, ESLint | 6.0, 10.x | Type checking and linting |

Appium and the UiAutomator2 driver are project dependencies; nothing is installed globally.

## Prerequisites

- Node.js 24 LTS (22 and 26 also work) and Git
- JDK 17 or newer (for example [Temurin 21](https://adoptium.net/)), with `JAVA_HOME` set
- Android SDK with platform-tools, build-tools and the emulator, from [Android Studio](https://developer.android.com/studio)
  (Standard setup) or the command-line tools: `sdkmanager "platform-tools" "build-tools;37.0.0" "emulator"`
- An Android Virtual Device with a recent **Google APIs** image (`arm64-v8a` on Apple Silicon, `x86_64` on Intel/AMD);
  on Windows, enable **Windows Hypervisor Platform** first
- `ANDROID_HOME` pointing to the SDK, with `platform-tools` and `emulator` on `PATH`

macOS (`~/.zprofile` or `~/.zshrc`):

```bash
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator"
export JAVA_HOME="$(/usr/libexec/java_home)"
```

Windows (PowerShell, then open a new terminal):

```powershell
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "$env:LOCALAPPDATA\Android\Sdk", "User")
[Environment]::SetEnvironmentVariable("Path", [Environment]::GetEnvironmentVariable("Path", "User") + ";$env:LOCALAPPDATA\Android\Sdk\platform-tools;$env:LOCALAPPDATA\Android\Sdk\emulator", "User")
```

## Setup

```bash
git clone https://github.com/LeTiepTuyen/appium-wdio-mobile-tests.git
cd appium-wdio-mobile-tests
npm install
npm run app:download
npx appium driver doctor uiautomator2
```

The doctor must report 0 required fixes; its optional warnings (bundletool, ffmpeg, GStreamer) are not needed for these tests.

## Run the tests

Start the emulator (`emulator -avd <name>`, names from `emulator -list-avds`) and wait until `adb devices` lists it as `device`.
WebdriverIO starts and stops the Appium server itself.

| Command | What it does |
| --- | --- |
| `npm test` | Runs all specs (about 2 minutes) |
| `npm run test:smoke` | Runs only tests tagged `@smoke`; spec files without one are reported as skipped |
| `npm test -- --spec ./tests/login.test.ts` | Runs one spec file |
| `npm run typecheck` | TypeScript type check |
| `npm run lint` | ESLint |

## Reports

- Console: the `spec` reporter prints every result.
- Allure: results go to `allure-results/`; build and open the HTML report with `npm run report:generate` and `npm run report:open`.
  Results add up across runs, so delete `allure-results/` first to report on a single run.
- Failed tests get a screenshot attached in Allure; Appium server logs are written to `logs/`.

## Test cases

| Spec | Test case | Shows |
| --- | --- | --- |
| `login.test.ts` | Logs in with valid credentials `@smoke` | Text input, keyboard, scrolling, native alert |
| `login.test.ts` | Shows a validation error for an email without a domain | Data-driven negative test |
| `login.test.ts` | Shows a validation error for a password shorter than 8 characters | Data-driven negative test |
| `login.test.ts` | Signs up a new user `@smoke` | Tab switching, native alert |
| `forms.test.ts` | Shows the typed text in the result field | Input and text assertion |
| `forms.test.ts` | Turns the switch on and off | Element attributes (`checked`) |
| `forms.test.ts` | Selects each option of the dropdown | Native picker, UiAutomator selectors |
| `forms.test.ts` | Opens a native alert from the active button and closes it `@smoke` | Scroll into view, alert buttons |
| `swipe.test.ts` | Moves through the carousel with horizontal swipes | Horizontal swipe, element position |
| `swipe.test.ts` | Finds the hidden logo with vertical swipes | Scrolling until an element appears |
| `drag.test.ts` | Solves the puzzle by dragging every piece into place | Drag and drop |
| `webview.test.ts` | Switches into the WebView, reads the page and switches back to native | Hybrid context switching |

## Project structure

```text
config/        WebdriverIO config, device profiles, app version and download URL
core/          Base page with gesture helpers, native alert component, profile and Appium service setup
pages/         Page objects, one per screen, plus the tab bar
data/          Test data
tests/         Mocha specs (*.test.ts)
scripts/       APK download script
docs/images/   README screenshots
apps/android/  Downloaded APK (git-ignored)
```

The tests follow the Page Object Model: specs describe behaviour, page objects hold locators and screen actions,
and `BasePage` holds the mobile actions every page shares.

## Configuration

Optional environment variables, or a `.env` file copied from `.env.example`:

| Variable | Default | Purpose |
| --- | --- | --- |
| `DEVICE_PROFILE` | `android-emulator` | Profile in `config/device-profiles.json` |
| `APPIUM_HOST` / `APPIUM_PORT` | `127.0.0.1` / `4723` | Appium server address |
| `ANDROID_AVD` | empty | AVD name; when set, Appium boots that emulator |
| `ANDROID_UDID` | empty | Device id from `adb devices` when several are connected |
| `REINSTALL_APP` | `false` | `true` reinstalls the app for every session |
| `TAG` | empty | Runs only tests whose title contains this text, for example `@smoke` |

Each spec file gets a new Appium session with cleared app data, so specs do not depend on each other.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `ANDROID_HOME must point to an installed Android SDK` | Set `ANDROID_HOME` and open a new terminal |
| `Could not find a connected Android device` | Start the emulator and check `adb devices`, or set `ANDROID_AVD` |
| `Could not find 'aapt2'` | Install Android SDK Build-Tools (SDK Manager, or `sdkmanager "build-tools;37.0.0"`) |
| WebView test cannot find a Chromedriver | Appium downloads a matching Chromedriver; check internet access |
| Port 4723 already in use | Stop the other Appium server or set `APPIUM_PORT` |

## Author

Le Tiep Tuyen ([@LeTiepTuyen](https://github.com/LeTiepTuyen))
