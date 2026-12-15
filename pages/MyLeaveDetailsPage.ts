import { expect, Locator, Page } from '@playwright/test';

export class MyLeaveDetailsPage {
    readonly page: Page;
    readonly heading: Locator;
    readonly resultsTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'My Leave Details' });
        this.resultsTable = page.locator('#resultTable');
    }

    async open(baseUrl: string, requestId: string): Promise<void> {
        await this.page.goto(
            `${baseUrl}/symfony/web/index.php/leave/viewLeaveRequest/id/${requestId}`,
        );
        await expect(this.heading).toBeVisible();
    }

    async getVisibleTableData(): Promise<{ headers: string[]; rows: string[][] }> {
        const headers = await this.resultsTable.locator('thead th').allInnerTexts();
        const rows = await this.resultsTable.locator('tbody tr').evaluateAll((tableRows) =>
            tableRows.map((row) =>
                Array.from(row.querySelectorAll('td')).map((cell) => cell.innerText.trim()),
            ),
        );

        return {
            headers: headers.map((header) => header.trim()),
            rows,
        };
    }
}
