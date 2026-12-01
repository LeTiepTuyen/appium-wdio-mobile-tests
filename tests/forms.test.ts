import { NativeAlert } from '../core/components/native-alert.js';
import { formsData } from '../data/forms.data.js';
import { FormsPage } from '../pages/forms.page.js';
import { TabBar } from '../pages/tab-bar.page.js';

describe('Form elements', () => {
  const tabBar = new TabBar();
  const formsPage = new FormsPage();
  const alert = new NativeAlert();

  beforeEach(async () => {
    await tabBar.open('forms');
    await formsPage.waitForScreen();
  });

  it('shows the typed text in the result field', async () => {
    await formsPage.enterText(formsData.inputText);

    await expect(await formsPage.enteredText()).toContain(formsData.inputText);
  });

  it('turns the switch on and off', async () => {
    await expect(await formsPage.isSwitchOn()).toBe(false);

    await formsPage.toggleSwitch();
    await expect(await formsPage.isSwitchOn()).toBe(true);

    await formsPage.toggleSwitch();
    await expect(await formsPage.isSwitchOn()).toBe(false);
  });

  it('selects each option of the dropdown', async () => {
    for (const option of formsData.dropdownOptions) {
      await formsPage.selectDropdownOption(option);

      await expect(await formsPage.selectedDropdownOption()).toBe(option);
    }
  });

  it('opens a native alert from the active button and closes it @smoke', async () => {
    await formsPage.tapActiveButton();

    await expect(await alert.text()).toContain(formsData.activeButtonAlertMessage);
    await alert.tapButton('OK');
  });
});
