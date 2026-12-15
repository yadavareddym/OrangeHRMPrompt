import { expect, Locator, Page } from '@playwright/test';

export class DashboardPage {
    readonly page: Page;
    readonly heading: Locator;
    readonly welcomeLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Dashboard' });
        this.welcomeLink = page.locator('#welcome');
    }

    async expectLoaded(): Promise<void> {
        await expect(this.page).toHaveURL(/dashboard/);
        await expect(this.heading).toBeVisible();
        await expect(this.welcomeLink).toBeVisible();
    }
}
