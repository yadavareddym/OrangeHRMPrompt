import { expect, Locator, Page } from '@playwright/test';

export class AdminLogoutPage {
    readonly page: Page;
    readonly welcomeLink: Locator;
    readonly logoutLink: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.welcomeLink = page.locator('#welcome');
        this.logoutLink = page.getByRole('link', { name: 'Logout', exact: true });
        this.loginButton = page.getByRole('button', { name: 'LOGIN' });
    }

    async logout(): Promise<void> {
        await this.welcomeLink.click();
        await this.logoutLink.click();
    }

    async expectLoggedOut(): Promise<void> {
        await expect(this.page).toHaveURL(/auth\/login/);
        await expect(this.loginButton).toBeVisible();
    }
}
