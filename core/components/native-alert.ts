const selectors = {
  title: 'android=new UiSelector().resourceIdMatches(".*:id/(alert_title|alertTitle)")',
  message: 'android=new UiSelector().resourceId("android:id/message")',
  button: (label: string) =>
    `android=new UiSelector().resourceIdMatches("android:id/button[1-3]").textMatches("(?i)${label}")`
} as const;

export class NativeAlert {
  async waitForShown(): Promise<void> {
    await $(selectors.title).waitForDisplayed();
  }

  async waitForHidden(): Promise<void> {
    await $(selectors.title).waitForDisplayed({ reverse: true });
  }

  async text(): Promise<string> {
    await this.waitForShown();
    return `${await $(selectors.title).getText()}\n${await $(selectors.message).getText()}`;
  }

  async tapButton(label: string): Promise<void> {
    await $(selectors.button(label)).click();
    await this.waitForHidden();
  }
}
