import { BasePage } from '../core/pages/base.page.js';

const pieces = ['l1', 'c1', 'r1', 'l2', 'c2', 'r2', 'l3', 'c3', 'r3'] as const;

export class DragPage extends BasePage {
  protected readonly screen = '~Drag-drop-screen';

  private readonly retryButton = '~button-Retry';
  private readonly renewButton = '~renew';

  async solvePuzzle(): Promise<void> {
    for (const piece of pieces) {
      await this.dragTo(`~drag-${piece}`, `~drop-${piece}`);
    }
  }

  async isPuzzleSolved(): Promise<boolean> {
    await this.element(this.retryButton).waitForDisplayed();
    return this.element(this.retryButton).isDisplayed();
  }

  async retry(): Promise<void> {
    await this.tap(this.retryButton);
    await this.element(this.renewButton).waitForDisplayed();
  }
}
