import { test as base, Page } from '@playwright/test';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import { DashboardPage } from '../pages/DashboardPage';

type OrangeHRMFixtures = {
    orangehrmPage: Page;
};

export const test = base.extend<OrangeHRMFixtures>({
    orangehrmPage: async ({ page }, use) => {
        const baseUrl = process.env.BASE_URL;
        const username = process.env.BASE_USER;
        const password = process.env.BASE_PASS;

        if (!baseUrl || !username || !password) {
            throw new Error('BASE_URL, BASE_USER, and BASE_PASS must be set in .env');
        }

        const loginPage = new AdminLoginPage(page);
        const dashboardPage = new DashboardPage(page);

        await loginPage.open(baseUrl);
        await loginPage.login(username, password);
        await dashboardPage.expectLoaded();
        await use(page);
    },
});

export { expect } from '@playwright/test';
