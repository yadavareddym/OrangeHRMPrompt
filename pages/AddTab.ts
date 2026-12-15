import { expect, Locator, Page } from '@playwright/test';

export interface SystemUserData {
    username: string;
    employeeName: string;
    role: 'Admin' | 'ESS';
    status: 'Enabled' | 'Disabled';
    password: string;
}

export class AddTab {
    readonly page: Page;
    readonly addButton: Locator;
    readonly systemUsersHeading: Locator;
    readonly addUserHeading: Locator;
    readonly userRole: Locator;
    readonly employeeName: Locator;
    readonly username: Locator;
    readonly status: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly saveButton: Locator;
    readonly resultsTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addButton = page.locator('#btnAdd');
        this.systemUsersHeading = page.getByRole('heading', { name: 'System Users' });
        this.addUserHeading = page.getByRole('heading', { name: 'Add User' });
        this.userRole = page.locator('#systemUser_userType');
        this.employeeName = page.locator('#systemUser_employeeName_empName');
        this.username = page.locator('#systemUser_userName');
        this.status = page.locator('#systemUser_status');
        this.password = page.locator('#systemUser_password');
        this.confirmPassword = page.locator('#systemUser_confirmPassword');
        this.saveButton = page.locator('#btnSave');
        this.resultsTable = page.locator('#resultTable');
    }

    async open(baseUrl: string): Promise<void> {
        await this.page.goto(`${baseUrl}/symfony/web/index.php/admin/viewSystemUsers/reset/1`);
        await expect(this.systemUsersHeading).toBeVisible();
        await this.addButton.click();
        await expect(this.addUserHeading).toBeVisible();
    }

    async addUser(user: SystemUserData): Promise<void> {
        await this.userRole.selectOption({ label: user.role });
        await this.employeeName.fill(user.employeeName.slice(0, 1));
        await this.employeeName.pressSequentially(user.employeeName.slice(1));

        const employeeSuggestion = this.page
            .locator('.ac_results li')
            .filter({ hasText: user.employeeName })
            .first();
        await expect(employeeSuggestion).toBeVisible();
        await employeeSuggestion.click();

        await this.username.fill(user.username);
        await this.status.selectOption({ label: user.status });
        await this.password.fill(user.password);
        await this.confirmPassword.fill(user.password);
        await this.saveButton.click();
        await expect(this.systemUsersHeading).toBeVisible();
    }

    async expectUserAdded(user: SystemUserData): Promise<void> {
        const usernameSearch = this.page.locator('#searchSystemUser_userName');
        await usernameSearch.fill(user.username);
        await this.page.locator('#searchBtn').click();

        const row = this.resultsTable.getByRole('row').filter({ hasText: user.username });
        await expect(row).toHaveCount(1);
        await expect(row).toContainText(user.role);
        await expect(row).toContainText(user.employeeName);
        await expect(row).toContainText(user.status);
    }

    async getVisibleTableData(): Promise<{ headers: string[]; rows: string[][] }> {
        const headers = await this.resultsTable.locator('thead th').allInnerTexts();
        const rows = await this.resultsTable.locator('tbody tr').evaluateAll((tableRows) =>
            tableRows.map((row) =>
                Array.from(row.querySelectorAll('td'))
                    .slice(1)
                    .map((cell) => cell.innerText.trim()),
            ),
        );

        return {
            headers: headers.slice(1).map((header) => header.trim()),
            rows,
        };
    }
}
