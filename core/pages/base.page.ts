export type SwipeDirection = "up" | "down" | "left" | "right";

export abstract class BasePage {
  protected abstract readonly screen: string;

  async waitForScreen(): Promise<void> {
    await this.element(this.screen).waitForDisplayed();
  }

  protected element(selector: string): ChainablePromiseElement {
    return $(selector);
  }

  protected async tap(selector: string): Promise<void> {
    await this.element(selector).click();
  }

  protected async type(selector: string, value: string): Promise<void> {
    await this.element(selector).setValue(value);
  }

  protected async textOf(selector: string): Promise<string> {
    return this.element(selector).getText();
  }

  protected async hideKeyboard(): Promise<void> {
    if (await driver.isKeyboardShown()) {
      await driver.hideKeyboard();
    }
  }

  protected async scrollTo(selector: string, percent = 0.8): Promise<void> {
    await this.element(selector).scrollIntoView({
      scrollableElement: this.element(this.screen),
      direction: "up",
      maxScrolls: 5,
      percent,
    });
  }

  protected async swipeOn(selector: string, direction: SwipeDirection, percent = 0.8): Promise<void> {
    await driver.swipe({ direction, scrollableElement: this.element(selector), percent });
  }

  protected async dragTo(sourceSelector: string, targetSelector: string): Promise<void> {
    await this.element(sourceSelector).dragAndDrop(this.element(targetSelector));
  }
}
