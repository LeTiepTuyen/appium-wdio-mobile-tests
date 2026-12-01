import { BasePage } from '../core/pages/base.page.js';
import type { Credentials } from '../data/login.data.js';

export class LoginPage extends BasePage {
  protected readonly screen = '~Login-screen';

  private readonly loginTab = '~button-login-container';
  private readonly signUpTab = '~button-sign-up-container';
  private readonly emailInput = '~input-email';
  private readonly passwordInput = '~input-password';
  private readonly repeatPasswordInput = '~input-repeat-password';
  private readonly loginButton = '~button-LOGIN';
  private readonly signUpButton = '~button-SIGN UP';

  async login({ email, password }: Credentials): Promise<void> {
    await this.tap(this.loginTab);
    await this.type(this.emailInput, email);
    await this.type(this.passwordInput, password);
    await this.hideKeyboard();
    await this.scrollTo(this.loginButton);
    await this.tap(this.loginButton);
  }

  async signUp({ email, password }: Credentials): Promise<void> {
    await this.tap(this.signUpTab);
    await this.type(this.emailInput, email);
    await this.type(this.passwordInput, password);
    await this.type(this.repeatPasswordInput, password);
    await this.hideKeyboard();
    await this.scrollTo(this.signUpButton);
    await this.tap(this.signUpButton);
  }

  async isErrorDisplayed(message: string): Promise<boolean> {
    const error = this.element(`android=new UiSelector().text("${message}")`);
    await error.waitForDisplayed();
    return error.isDisplayed();
  }
}
