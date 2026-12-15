import { expect, Locator, Page } from '@playwright/test';

export interface CandidateData {
    firstName: string;
    middleName: string;
    lastName: string;
    email: string;
    contactNo: string;
    keywords: string;
    comment: string;
}

export class RecruitmentPage {
    readonly page: Page;
    readonly candidatesHeading: Locator;
    readonly addCandidateButton: Locator;
    readonly candidateFormHeading: Locator;
    readonly firstName: Locator;
    readonly middleName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;
    readonly contactNo: Locator;
    readonly keywords: Locator;
    readonly comment: Locator;
    readonly consentToKeepData: Locator;
    readonly saveButton: Locator;
    readonly candidateHistory: Locator;

    constructor(page: Page) {
        this.page = page;
        this.candidatesHeading = page.getByRole('heading', { name: 'Candidates' });
        this.addCandidateButton = page.locator('#btnAdd');
        this.candidateFormHeading = page.getByRole('heading', { name: 'Add Candidate' });
        this.firstName = page.locator('#addCandidate_firstName');
        this.middleName = page.locator('#addCandidate_middleName');
        this.lastName = page.locator('#addCandidate_lastName');
        this.email = page.locator('#addCandidate_email');
        this.contactNo = page.locator('#addCandidate_contactNo');
        this.keywords = page.locator('#addCandidate_keyWords');
        this.comment = page.locator('#addCandidate_comment');
        this.consentToKeepData = page.locator('#addCandidate_consentToKeepData');
        this.saveButton = page.locator('#btnSave');
        this.candidateHistory = page.getByRole('heading', { name: "Candidate's History" });
    }

    async openCandidates(baseUrl: string): Promise<void> {
        await this.page.goto(`${baseUrl}/symfony/web/index.php/recruitment/viewCandidates`);
        await expect(this.candidatesHeading).toBeVisible();
    }

    async addCandidate(candidate: CandidateData): Promise<void> {
        await this.addCandidateButton.click();
        await expect(this.candidateFormHeading).toBeVisible();
        await this.firstName.fill(candidate.firstName);
        await this.middleName.fill(candidate.middleName);
        await this.lastName.fill(candidate.lastName);
        await this.email.fill(candidate.email);
        await this.contactNo.fill(candidate.contactNo);
        await this.keywords.fill(candidate.keywords);
        await this.comment.fill(candidate.comment);
        await this.consentToKeepData.check();
        await this.saveButton.click();
    }

    async expectCandidateAdded(candidate: CandidateData): Promise<void> {
        await expect(this.page).toHaveURL(/recruitment\/addCandidate\/id\/\d+/);
        await expect(this.page.getByRole('heading', { name: 'Candidate', exact: true })).toBeVisible();
        await expect(this.firstName).toHaveValue(candidate.firstName);
        await expect(this.middleName).toHaveValue(candidate.middleName);
        await expect(this.lastName).toHaveValue(candidate.lastName);
        await expect(this.email).toHaveValue(candidate.email);
        await expect(this.candidateHistory).toBeVisible();
        await expect(this.page.locator('#resultTable')).toContainText(
            `added ${candidate.firstName} ${candidate.middleName} ${candidate.lastName}`,
        );
    }
}
