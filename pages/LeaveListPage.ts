import { expect, Locator, Page } from '@playwright/test';

export class LeaveListPage {
    readonly page: Page;
    readonly heading: Locator;
    readonly allStatuses: Locator;
    readonly searchButton: Locator;
    readonly resultsTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Leave List' });
        this.allStatuses = page.locator('#leaveList_chkSearchFilter_checkboxgroup_allcheck');
        this.searchButton = page.locator('#btnSearch');
        this.resultsTable = page.locator('#resultTable');
    }

    async open(baseUrl: string): Promise<void> {
        await this.page.goto(`${baseUrl}/symfony/web/index.php/leave/viewLeaveList/reset/1`);
        await expect(this.heading).toBeVisible();
    }

    async searchAllStatuses(): Promise<void> {
        await this.allStatuses.setChecked(true);
        await this.searchButton.click();
    }

    async expectEmployeeRequest(name: string, status: string): Promise<void> {
        const row = this.resultsTable.getByRole('row').filter({ hasText: name });
        await expect(row).toHaveCount(1);
        await expect(row).toContainText(status);
    }

    async getFirstRequestId(): Promise<string> {
        const requestLink = this.resultsTable.locator(
            'tbody tr a[href*="/leave/viewLeaveRequest/id/"]',
        ).first();
        const href = await requestLink.getAttribute('href');
        const requestId = href?.match(/\/leave\/viewLeaveRequest\/id\/([^/?]+)/)?.[1];
        if (!requestId) {
            throw new Error('Could not find a leave request link in the Leave List results');
        }

        return requestId;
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
