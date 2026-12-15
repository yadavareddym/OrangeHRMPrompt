import { expect, Locator, Page } from '@playwright/test';

export class AdminTab {
    readonly page: Page;
    readonly heading: Locator;
    readonly resultsTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'System Users' });
        this.resultsTable = page.locator('#resultTable');
    }

    async open(baseUrl: string): Promise<void> {
        await this.page.goto(`${baseUrl}/symfony/web/index.php/admin/viewSystemUsers/reset/1`);
        await expect(this.heading).toBeVisible();
        await expect(this.resultsTable).toBeVisible();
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
