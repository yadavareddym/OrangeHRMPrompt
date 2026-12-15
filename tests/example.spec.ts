import { test } from '@playwright/test';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test('admin can log in and reach the dashboard', async ({ page }) => {
    const loginPage = new AdminLoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.open();
    await loginPage.login('Admin', 'Qedge123!@#');
    await dashboardPage.expectLoaded();
});
