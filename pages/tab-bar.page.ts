import { BasePage } from '../core/pages/base.page.js';

const tabs = {
  home: '~Home',
  webView: '~Webview',
  login: '~Login',
  forms: '~Forms',
  swipe: '~Swipe',
  drag: '~Drag'
} as const;

export type Tab = keyof typeof tabs;

export class TabBar extends BasePage {
  protected readonly screen = tabs.home;

  async open(tab: Tab): Promise<void> {
    await this.waitForScreen();
    await this.tap(tabs[tab]);
  }
}
