import { test } from '@playwright/test';
import ExcelJS from 'exceljs';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import { DashboardPage } from '../pages/DashboardPage';

interface LoginCredentials {
    scenario: string;
    username: string;
    password: string;
    expectedResult: 'success' | 'invalid';
}

test('admin login credentials from Excel', async ({ page }) => {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile('test-data/admin-login.xlsx');
    const worksheet = workbook.getWorksheet('LoginCredentials');

    if (!worksheet) {
        throw new Error('Worksheet "LoginCredentials" was not found');
    }

    const credentials: LoginCredentials[] = [];

    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
        if (rowNumber === 1) return;
        credentials.push({
            scenario: String(row.getCell(1).value),
            username: String(row.getCell(2).value),
            password: String(row.getCell(3).value),
            expectedResult: String(row.getCell(4).value) as 'success' | 'invalid',
        });
    });

    for (const credential of credentials) {
        const loginPage = new AdminLoginPage(page);
        const dashboardPage = new DashboardPage(page);

        await loginPage.open();
        await loginPage.login(credential.username, credential.password);

        if (credential.expectedResult === 'success') {
            await dashboardPage.expectLoaded();
        } else {
            await loginPage.expectInvalidCredentials();
        }
    }
});
