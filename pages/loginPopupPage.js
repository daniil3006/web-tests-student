import { BasePage } from './basePage.js';

export class LoginPopupPage extends BasePage {
    constructor(page) {
        super(page);

        this.emailInput = page.locator('[data-marker="login-form-email"]');
        this.passwordInput = page.locator('[data-marker="login-form-password"]');
        this.submitButton = page.locator('[data-marker="login-submit-button"]');
        this.emailError = page.locator('[data-marker="email-error"]');
        this.passwordError = page.locator('[data-marker="password-error"]');
        this.registrationLink = page.getByText('Зарегистрироваться', {
            exact: true,
        });

        this.heading = page.getByRole('heading', {
            name: 'Вход в аккаунт',
            exact: true,
        });
    }

    async submit() {
        await this.submitButton.click();
    }
}