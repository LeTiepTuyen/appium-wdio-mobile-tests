import { SwipePage } from '../pages/swipe.page.js';
import { TabBar } from '../pages/tab-bar.page.js';

describe('Swipe gestures', () => {
  const tabBar = new TabBar();
  const swipePage = new SwipePage();

  beforeEach(async () => {
    await tabBar.open('swipe');
    await swipePage.waitForScreen();
  });

  it('moves through the carousel with horizontal swipes', async () => {
    await expect(await swipePage.isCardActive(0)).toBe(true);

    await swipePage.swipeCarousel('left');
    await expect(await swipePage.isCardActive(1)).toBe(true);

    await swipePage.swipeCarousel('left');
    await expect(await swipePage.isCardActive(2)).toBe(true);

    await swipePage.swipeCarousel('right');
    await expect(await swipePage.isCardActive(1)).toBe(true);
  });

  it('finds the hidden logo with vertical swipes', async () => {
    await swipePage.scrollToHiddenLogo();

    await expect(await swipePage.isHiddenLogoDisplayed()).toBe(true);
  });
});
