import { NativeAlert } from '../core/components/native-alert.js';
import { invalidLoginCases, validUser } from '../data/login.data.js';
import { LoginPage } from '../pages/login.page.js';
import { TabBar } from '../pages/tab-bar.page.js';

describe('Login and sign up', () => {
  const tabBar = new TabBar();
  const loginPage = new LoginPage();
  const alert = new NativeAlert();

  beforeEach(async () => {
    await tabBar.open('login');
    await loginPage.waitForScreen();
  });

  it('logs in with valid credentials @smoke', async () => {
    await loginPage.login(validUser);

    await expect(await alert.text()).toContain('You are logged in!');
    await alert.tapButton('OK');
  });

  for (const { title, credentials, expectedError } of invalidLoginCases) {
    it(`shows a validation error for ${title}`, async () => {
      await loginPage.login(credentials);

      await expect(await loginPage.isErrorDisplayed(expectedError)).toBe(true);
    });
  }

  it('signs up a new user @smoke', async () => {
    await loginPage.signUp(validUser);

    await expect(await alert.text()).toContain('Signed Up!');
    await alert.tapButton('OK');
  });
});
