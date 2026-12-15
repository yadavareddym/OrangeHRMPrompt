import { expect, Locator, Page } from '@playwright/test';

export class EmployeeListPage {
    readonly page: Page;
    readonly heading: Locator;
    readonly employeeId: Locator;
    readonly searchButton: Locator;
    readonly resultsTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Employee Information' });
        this.employeeId = page.locator('#empsearch_id');
        this.searchButton = page.locator('#searchBtn');
        this.resultsTable = page.locator('#resultTable');
    }

    async open(baseUrl: string): Promise<void> {
        await this.page.goto(`${baseUrl}/symfony/web/index.php/pim/viewEmployeeList/reset/1`);
        await expect(this.heading).toBeVisible();
    }

    async searchByEmployeeId(employeeId: string): Promise<void> {
        await this.employeeId.fill(employeeId);
        await this.searchButton.click();
    }

    async expectEmployeeFound(
        employeeId: string,
        firstAndMiddleName: string,
        lastName: string,
    ): Promise<void> {
        const row = this.resultsTable.getByRole('row').filter({ hasText: employeeId });
        await expect(row).toContainText(firstAndMiddleName);
        await expect(row).toContainText(lastName);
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
