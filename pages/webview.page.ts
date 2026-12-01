import { BasePage } from '../core/pages/base.page.js';

const nativeContext = 'NATIVE_APP';
const websiteTitle = /WebdriverIO/;

export class WebViewPage extends BasePage {
  protected readonly screen = '//android.webkit.WebView';

  async waitForWebsite(): Promise<void> {
    await this.element(this.screen).waitForDisplayed({ timeout: 45_000 });
    await driver.waitUntil(async () => this.isWebsiteLoaded(), {
      timeout: 45_000,
      timeoutMsg: 'The WebView did not load the WebdriverIO website'
    });
  }

  private async isWebsiteLoaded(): Promise<boolean> {
    try {
      const contexts = await driver.getContexts({ returnDetailedContexts: true });
      return contexts.some((context) => typeof context !== 'string' && websiteTitle.test(context.title ?? ''));
    } catch {
      return false;
    }
  }

  async switchToWebsite(): Promise<void> {
    await driver.switchContext({ title: websiteTitle });
    await driver.waitUntil(
      async () => (await driver.execute(() => document.readyState)) === 'complete',
      { timeout: 30_000, timeoutMsg: 'The website did not finish loading' }
    );
  }

  async websiteTitle(): Promise<string> {
    return driver.getTitle();
  }

  async websiteHeading(): Promise<string> {
    return this.textOf('h1');
  }

  async switchToNativeApp(): Promise<void> {
    await driver.switchContext(nativeContext);
  }

  async currentContext(): Promise<string> {
    const context = await driver.getContext();
    return typeof context === 'string' ? context : context.id;
  }
}
