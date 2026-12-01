import { DragPage } from '../pages/drag.page.js';
import { TabBar } from '../pages/tab-bar.page.js';

describe('Drag and drop', () => {
  const tabBar = new TabBar();
  const dragPage = new DragPage();

  beforeEach(async () => {
    await tabBar.open('drag');
    await dragPage.waitForScreen();
  });

  it('solves the puzzle by dragging every piece into place', async () => {
    await dragPage.solvePuzzle();

    await expect(await dragPage.isPuzzleSolved()).toBe(true);
    await dragPage.retry();
  });
});
