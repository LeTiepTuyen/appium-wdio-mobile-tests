import { BasePage } from '../core/pages/base.page.js';

export class SwipePage extends BasePage {
  protected readonly screen = '~Swipe-screen';

  private readonly carousel = 'android=new UiSelector().resourceId("Carousel")';
  private readonly hiddenLogo = '~WebdriverIO logo';

  private card(index: number): string {
    return `android=new UiSelector().resourceId("__CAROUSEL_ITEM_${index}__")`;
  }

  async swipeCarousel(direction: 'left' | 'right'): Promise<void> {
    await this.swipeOn(this.carousel, direction);
  }

  async isCardActive(index: number): Promise<boolean> {
    const card = this.element(this.card(index));
    if (!(await card.isExisting())) {
      return false;
    }
    const { x } = await driver.getElementRect(await card.elementId);
    return x === 0;
  }

  async scrollToHiddenLogo(): Promise<void> {
    await this.scrollTo(this.hiddenLogo, 0.99);
  }

  async isHiddenLogoDisplayed(): Promise<boolean> {
    return this.element(this.hiddenLogo).isDisplayed();
  }
}
