import { TabBar } from '../pages/tab-bar.page.js';
import { WebViewPage } from '../pages/webview.page.js';

describe('WebView', () => {
  const tabBar = new TabBar();
  const webViewPage = new WebViewPage();

  beforeEach(async () => {
    await tabBar.open('webView');
    await webViewPage.waitForWebsite();
  });

  afterEach(async () => {
    await webViewPage.switchToNativeApp();
  });

  it('switches into the WebView, reads the page and switches back to native', async () => {
    await webViewPage.switchToWebsite();

    await expect(await webViewPage.currentContext()).toContain('WEBVIEW');
    await expect(await webViewPage.websiteTitle()).toContain('WebdriverIO');
    await expect(await webViewPage.websiteHeading()).not.toBe('');

    await webViewPage.switchToNativeApp();
    await expect(await webViewPage.currentContext()).toBe('NATIVE_APP');
    await tabBar.open('home');
  });
});
