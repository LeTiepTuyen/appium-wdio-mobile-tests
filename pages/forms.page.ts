import { BasePage } from '../core/pages/base.page.js';

export class FormsPage extends BasePage {
  protected readonly screen = '~Forms-screen';

  private readonly textInput = '~text-input';
  private readonly inputResult = '~input-text-result';
  private readonly toggle = '~switch';
  private readonly dropdown = '~Dropdown';
  private readonly dropdownValue = '//*[@content-desc="Dropdown"]//android.widget.EditText';
  private readonly activeButton = '~button-Active';

  async enterText(value: string): Promise<void> {
    await this.type(this.textInput, value);
    await this.hideKeyboard();
  }

  async enteredText(): Promise<string> {
    return this.textOf(this.inputResult);
  }

  async toggleSwitch(): Promise<void> {
    await this.tap(this.toggle);
  }

  async isSwitchOn(): Promise<boolean> {
    return (await this.element(this.toggle).getAttribute('checked')) === 'true';
  }

  async selectDropdownOption(option: string): Promise<void> {
    await this.tap(this.dropdown);
    await this.tap(`android=new UiSelector().className("android.widget.CheckedTextView").text("${option}")`);
  }

  async selectedDropdownOption(): Promise<string> {
    return this.textOf(this.dropdownValue);
  }

  async tapActiveButton(): Promise<void> {
    await this.scrollTo(this.activeButton);
    await this.tap(this.activeButton);
  }
}
