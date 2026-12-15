import { expect, Locator, Page } from '@playwright/test';

export interface EmployeeData {
    firstName: string;
    middleName: string;
    lastName: string;
    employeeId: string;
    username: string;
    password: string;
}

export class PIMPage {
    readonly page: Page;
    readonly heading: Locator;
    readonly firstName: Locator;
    readonly middleName: Locator;
    readonly lastName: Locator;
    readonly employeeId: Locator;
    readonly createLoginDetails: Locator;
    readonly username: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly status: Locator;
    readonly saveButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Add Employee' });
        this.firstName = page.locator('#firstName');
        this.middleName = page.locator('#middleName');
        this.lastName = page.locator('#lastName');
        this.employeeId = page.locator('#employeeId');
        this.createLoginDetails = page.locator('#chkLogin');
        this.username = page.locator('#user_name');
        this.password = page.locator('#user_password');
        this.confirmPassword = page.locator('#re_password');
        this.status = page.locator('#status');
        this.saveButton = page.locator('#btnSave');
    }

    async open(baseUrl: string): Promise<void> {
        await this.page.goto(`${baseUrl}/symfony/web/index.php/pim/addEmployee`);
    }

    async addEmployee(employee: EmployeeData): Promise<void> {
        await expect(this.heading).toBeVisible();
        await this.firstName.fill(employee.firstName);
        await this.middleName.fill(employee.middleName);
        await this.lastName.fill(employee.lastName);
        await this.employeeId.fill(employee.employeeId);
        await this.createLoginDetails.check();
        await this.username.fill(employee.username);
        await this.password.fill(employee.password);
        await this.confirmPassword.fill(employee.password);
        await this.status.selectOption({ label: 'Enabled' });
        await this.saveButton.click();
    }

    async expectEmployeeSaved(): Promise<void> {
        await expect(this.page).toHaveURL(/pim\/viewPersonalDetails\/empNumber\/\d+/);
    }
}
