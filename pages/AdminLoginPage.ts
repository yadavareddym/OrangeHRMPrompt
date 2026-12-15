import { expect, Locator, Page } from '@playwright/test';

export class AdminLoginPage {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.locator('#txtUsername');
        this.password = page.locator('#txtPassword');
        this.loginButton = page.getByRole('button', { name: 'LOGIN' });
        this.errorMessage = page.locator('#spanMessage');
    }

    async open(baseUrl = 'http://orangehrm.qedgetech.com'): Promise<void> {
        await this.page.goto(`${baseUrl}/symfony/web/index.php/auth/login`);
    }

    async login(username: string, password: string): Promise<void> {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async expectLoginPage(): Promise<void> {
        await expect(this.page).toHaveURL(/auth\/login/);
        await expect(this.loginButton).toBeVisible();
    }

    async expectInvalidCredentials(): Promise<void> {
        await expect(this.errorMessage).toHaveText('Invalid credentials');
    }
}
