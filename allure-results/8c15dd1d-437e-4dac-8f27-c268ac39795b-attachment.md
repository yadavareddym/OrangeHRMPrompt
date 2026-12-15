# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: recruitment.spec.ts >> add a candidate from the Recruitment Candidates page
- Location: tests\recruitment.spec.ts:5:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#historyTable')
Expected substring: "added Recruitment Automation Test942782"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" locator('#historyTable') with timeout 5000ms
  - waiting for locator('#historyTable')

```

```yaml
- link "OrangeHRM":
  - /url: http://www.orangehrm.com/
  - img "OrangeHRM"
- link "Welcome Ramana":
  - /url: "#"
- link:
  - /url: /symfony/web/index.php/help/help?label=recruitment_addCandidate
- button "Subscribe"
- button "Marketplace"
- list:
  - listitem:
    - link "Admin":
      - /url: /symfony/web/index.php/admin/viewAdminModule
    - list:
      - listitem:
        - link "User Management":
          - /url: "#"
        - list:
          - listitem:
            - link "Users":
              - /url: /symfony/web/index.php/admin/viewSystemUsers
      - listitem:
        - link "Job":
          - /url: "#"
        - list:
          - listitem:
            - link "Job Titles":
              - /url: /symfony/web/index.php/admin/viewJobTitleList
          - listitem:
            - link "Pay Grades":
              - /url: /symfony/web/index.php/admin/viewPayGrades
          - listitem:
            - link "Employment Status":
              - /url: /symfony/web/index.php/admin/employmentStatus
          - listitem:
            - link "Job Categories":
              - /url: /symfony/web/index.php/admin/jobCategory
          - listitem:
            - link "Work Shifts":
              - /url: /symfony/web/index.php/admin/workShift
      - listitem:
        - link "Organization":
          - /url: "#"
        - list:
          - listitem:
            - link "General Information":
              - /url: /symfony/web/index.php/admin/viewOrganizationGeneralInformation
          - listitem:
            - link "Locations":
              - /url: /symfony/web/index.php/admin/viewLocations
          - listitem:
            - link "Structure":
              - /url: /symfony/web/index.php/admin/viewCompanyStructure
      - listitem:
        - link "Qualifications":
          - /url: "#"
        - list:
          - listitem:
            - link "Skills":
              - /url: /symfony/web/index.php/admin/viewSkills
          - listitem:
            - link "Education":
              - /url: /symfony/web/index.php/admin/viewEducation
          - listitem:
            - link "Licenses":
              - /url: /symfony/web/index.php/admin/viewLicenses
          - listitem:
            - link "Languages":
              - /url: /symfony/web/index.php/admin/viewLanguages
          - listitem:
            - link "Memberships":
              - /url: /symfony/web/index.php/admin/membership
      - listitem:
        - link "Nationalities":
          - /url: /symfony/web/index.php/admin/nationality
      - listitem:
        - link "Corporate Branding":
          - /url: /symfony/web/index.php/admin/addTheme
      - listitem:
        - link "Configuration":
          - /url: "#"
        - list:
          - listitem:
            - link "Email Configuration":
              - /url: /symfony/web/index.php/admin/listMailConfiguration
          - listitem:
            - link "Email Subscriptions":
              - /url: /symfony/web/index.php/admin/viewEmailNotification
          - listitem:
            - link "Localization":
              - /url: /symfony/web/index.php/admin/localization
          - listitem:
            - link "Language Packages":
              - /url: /symfony/web/index.php/admin/languagePackage
          - listitem:
            - link "Modules":
              - /url: /symfony/web/index.php/admin/viewModules
          - listitem:
            - link "Social Media Authentication":
              - /url: /symfony/web/index.php/admin/openIdProvider
          - listitem:
            - link "Register OAuth Client":
              - /url: /symfony/web/index.php/admin/registerOAuthClient
  - listitem:
    - link "PIM":
      - /url: /symfony/web/index.php/pim/viewPimModule
    - list:
      - listitem:
        - link "Configuration":
          - /url: "#"
        - list:
          - listitem:
            - link "Optional Fields":
              - /url: /symfony/web/index.php/pim/configurePim
          - listitem:
            - link "Custom Fields":
              - /url: /symfony/web/index.php/pim/listCustomFields
          - listitem:
            - link "Data Import":
              - /url: /symfony/web/index.php/admin/pimCsvImport
          - listitem:
            - link "Reporting Methods":
              - /url: /symfony/web/index.php/pim/viewReportingMethods
          - listitem:
            - link "Termination Reasons":
              - /url: /symfony/web/index.php/pim/viewTerminationReasons
      - listitem:
        - link "Employee List":
          - /url: /symfony/web/index.php/pim/viewEmployeeList/reset/1
      - listitem:
        - link "Add Employee":
          - /url: /symfony/web/index.php/pim/addEmployee
      - listitem:
        - link "Reports":
          - /url: /symfony/web/index.php/core/viewDefinedPredefinedReports/reportGroup/3/reportType/PIM_DEFINED
  - listitem:
    - link "Leave":
      - /url: /symfony/web/index.php/leave/viewLeaveModule
    - list:
      - listitem:
        - link "Apply":
          - /url: /symfony/web/index.php/leave/applyLeave
      - listitem:
        - link "My Leave":
          - /url: /symfony/web/index.php/leave/viewMyLeaveList/reset/1
      - listitem:
        - link "Entitlements":
          - /url: "#"
        - list:
          - listitem:
            - link "Add Entitlements":
              - /url: /symfony/web/index.php/leave/addLeaveEntitlement
          - listitem:
            - link "Employee Entitlements":
              - /url: /symfony/web/index.php/leave/viewLeaveEntitlements/reset/1
          - listitem:
            - link "My Entitlements":
              - /url: /symfony/web/index.php/leave/viewMyLeaveEntitlements/reset/1
      - listitem:
        - link "Reports":
          - /url: "#"
        - list:
          - listitem:
            - link "Leave Entitlements and Usage Report":
              - /url: /symfony/web/index.php/leave/viewLeaveBalanceReport
          - listitem:
            - link "My Leave Entitlements and Usage Report":
              - /url: /symfony/web/index.php/leave/viewMyLeaveBalanceReport
      - listitem:
        - link "Configure":
          - /url: "#"
        - list:
          - listitem:
            - link "Leave Period":
              - /url: /symfony/web/index.php/leave/defineLeavePeriod
          - listitem:
            - link "Leave Types":
              - /url: /symfony/web/index.php/leave/leaveTypeList
          - listitem:
            - link "Work Week":
              - /url: /symfony/web/index.php/leave/defineWorkWeek
          - listitem:
            - link "Holidays":
              - /url: /symfony/web/index.php/leave/viewHolidayList
      - listitem:
        - link "Leave List":
          - /url: /symfony/web/index.php/leave/viewLeaveList/reset/1
      - listitem:
        - link "Assign Leave":
          - /url: /symfony/web/index.php/leave/assignLeave
  - listitem:
    - link "Time":
      - /url: /symfony/web/index.php/time/viewTimeModule
    - list:
      - listitem:
        - link "Timesheets":
          - /url: "#"
        - list:
          - listitem:
            - link "My Timesheets":
              - /url: /symfony/web/index.php/time/viewMyTimesheet
          - listitem:
            - link "Employee Timesheets":
              - /url: /symfony/web/index.php/time/viewEmployeeTimesheet
      - listitem:
        - link "Attendance":
          - /url: "#"
        - list:
          - listitem:
            - link "My Records":
              - /url: /symfony/web/index.php/attendance/viewMyAttendanceRecord
          - listitem:
            - link "Punch In/Out":
              - /url: /symfony/web/index.php/attendance/punchIn
          - listitem:
            - link "Employee Records":
              - /url: /symfony/web/index.php/attendance/viewAttendanceRecord
          - listitem:
            - link "Configuration":
              - /url: /symfony/web/index.php/attendance/configure
      - listitem:
        - link "Reports":
          - /url: "#"
        - list:
          - listitem:
            - link "Project Reports":
              - /url: /symfony/web/index.php/time/displayProjectReportCriteria?reportId=1
          - listitem:
            - link "Employee Reports":
              - /url: /symfony/web/index.php/time/displayEmployeeReportCriteria?reportId=2
          - listitem:
            - link "Attendance Summary":
              - /url: /symfony/web/index.php/time/displayAttendanceSummaryReportCriteria?reportId=4
      - listitem:
        - link "Project Info":
          - /url: "#"
        - list:
          - listitem:
            - link "Customers":
              - /url: /symfony/web/index.php/admin/viewCustomers
          - listitem:
            - link "Projects":
              - /url: /symfony/web/index.php/admin/viewProjects
  - listitem:
    - link "Recruitment":
      - /url: /symfony/web/index.php/recruitment/viewRecruitmentModule
    - list:
      - listitem:
        - link "Candidates":
          - /url: /symfony/web/index.php/recruitment/viewCandidates
      - listitem:
        - link "Vacancies":
          - /url: /symfony/web/index.php/recruitment/viewJobVacancy
  - listitem:
    - link "My Info":
      - /url: /symfony/web/index.php/pim/viewMyDetails
    - list:
      - listitem
  - listitem:
    - link "Performance":
      - /url: "#"
    - list:
      - listitem:
        - link "Configure":
          - /url: "#"
        - list:
          - listitem:
            - link "KPIs":
              - /url: /symfony/web/index.php/performance/searchKpi
          - listitem:
            - link "Trackers":
              - /url: /symfony/web/index.php/performance/addPerformanceTracker
      - listitem:
        - link "Manage Reviews":
          - /url: "#"
        - list:
          - listitem:
            - link "Manage Reviews":
              - /url: /symfony/web/index.php/performance/searchPerformancReview
          - listitem:
            - link "My Reviews":
              - /url: /symfony/web/index.php/performance/myPerformanceReview
          - listitem:
            - link "Review List":
              - /url: /symfony/web/index.php/performance/searchEvaluatePerformancReview
      - listitem:
        - link "My Trackers":
          - /url: /symfony/web/index.php/performance/viewMyPerformanceTrackerList
      - listitem:
        - link "Employee Trackers":
          - /url: /symfony/web/index.php/performance/viewEmployeePerformanceTrackerList
  - listitem:
    - link "Dashboard":
      - /url: /symfony/web/index.php/dashboard
    - list:
      - listitem
  - listitem:
    - link "Directory":
      - /url: /symfony/web/index.php/directory/viewDirectory/reset/1
    - list:
      - listitem
  - listitem:
    - link "Maintenance":
      - /url: /symfony/web/index.php/maintenance/purgeEmployee
    - list:
      - listitem:
        - link "Purge Records":
          - /url: "#"
        - list:
          - listitem:
            - link "Employee Records":
              - /url: /symfony/web/index.php/maintenance/purgeEmployee
          - listitem:
            - link "Candidate Records":
              - /url: /symfony/web/index.php/maintenance/purgeCandidateData
      - listitem:
        - link "Access Records":
          - /url: /symfony/web/index.php/maintenance/accessEmployeeData
  - listitem:
    - link "Buzz":
      - /url: /symfony/web/index.php/buzz/viewBuzz
    - list:
      - listitem
- heading "Candidate" [level=1]
- group:
  - list:
    - listitem:
      - text: Full Name
      - list:
        - listitem:
          - emphasis: "*"
          - text: First Name
          - textbox [disabled]: Recruitment
        - listitem:
          - text: Middle Name
          - textbox [disabled]: Automation
        - listitem:
          - emphasis: "*"
          - text: Last Name
          - textbox [disabled]: Test942782
    - listitem:
      - text: Email
      - emphasis: "*"
      - textbox "Email *" [disabled]: qa942782@example.com
    - listitem:
      - text: Contact No
      - textbox "Contact No" [disabled]: "5550101234"
  - list:
    - listitem:
      - text: Job Vacancy
      - combobox "Job Vacancy" [disabled]:
        - option "-- Select --" [selected]
    - listitem:
      - text: Resume
      - button "Resume" [disabled]
      - text: Accepts .docx, .doc, .odt, .pdf, .rtf, .txt up to 1MB
    - listitem:
      - text: Keywords
      - textbox "Keywords" [disabled]: Playwright automation
    - listitem:
      - text: Comment
      - textbox "Comment" [disabled]: Candidate added by the Recruitment test
    - listitem:
      - text: Date of Application
      - textbox "Date of Application" [disabled]: 2026-12-15
    - listitem:
      - text: Consent to keep data
      - checkbox "Consent to keep data" [checked] [disabled]
    - listitem:
      - emphasis: "*"
      - text: Required field
  - paragraph:
    - button "Edit"
    - button "Back"
- heading "Candidate's History" [level=1]
- table:
  - rowgroup:
    - row "Performed Date Description Details":
      - columnheader "Performed Date"
      - columnheader "Description"
      - columnheader "Details"
  - rowgroup:
    - row "2026-12-15 Ramana Reddy added Recruitment Automation Test942782":
      - cell "2026-12-15"
      - cell "Ramana Reddy added Recruitment Automation Test942782"
      - cell:
        - link:
          - /url: http://orangehrm.qedgetech.com/symfony/web/index.php/recruitment/changeCandidateVacancyStatus?id=2
- text: OrangeHRM 4.10.1 © 2005 - 2026
- link "OrangeHRM, Inc":
  - /url: http://www.orangehrm.com
- text: . All rights reserved.
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | 
  3  | export interface CandidateData {
  4  |     firstName: string;
  5  |     middleName: string;
  6  |     lastName: string;
  7  |     email: string;
  8  |     contactNo: string;
  9  |     keywords: string;
  10 |     comment: string;
  11 | }
  12 | 
  13 | export class RecruitmentPage {
  14 |     readonly page: Page;
  15 |     readonly candidatesHeading: Locator;
  16 |     readonly addCandidateButton: Locator;
  17 |     readonly candidateFormHeading: Locator;
  18 |     readonly firstName: Locator;
  19 |     readonly middleName: Locator;
  20 |     readonly lastName: Locator;
  21 |     readonly email: Locator;
  22 |     readonly contactNo: Locator;
  23 |     readonly keywords: Locator;
  24 |     readonly comment: Locator;
  25 |     readonly consentToKeepData: Locator;
  26 |     readonly saveButton: Locator;
  27 |     readonly candidateHistory: Locator;
  28 | 
  29 |     constructor(page: Page) {
  30 |         this.page = page;
  31 |         this.candidatesHeading = page.getByRole('heading', { name: 'Candidates' });
  32 |         this.addCandidateButton = page.locator('#btnAdd');
  33 |         this.candidateFormHeading = page.getByRole('heading', { name: 'Add Candidate' });
  34 |         this.firstName = page.locator('#addCandidate_firstName');
  35 |         this.middleName = page.locator('#addCandidate_middleName');
  36 |         this.lastName = page.locator('#addCandidate_lastName');
  37 |         this.email = page.locator('#addCandidate_email');
  38 |         this.contactNo = page.locator('#addCandidate_contactNo');
  39 |         this.keywords = page.locator('#addCandidate_keyWords');
  40 |         this.comment = page.locator('#addCandidate_comment');
  41 |         this.consentToKeepData = page.locator('#addCandidate_consentToKeepData');
  42 |         this.saveButton = page.locator('#btnSave');
  43 |         this.candidateHistory = page.getByRole('heading', { name: "Candidate's History" });
  44 |     }
  45 | 
  46 |     async openCandidates(baseUrl: string): Promise<void> {
  47 |         await this.page.goto(`${baseUrl}/symfony/web/index.php/recruitment/viewCandidates`);
  48 |         await expect(this.candidatesHeading).toBeVisible();
  49 |     }
  50 | 
  51 |     async addCandidate(candidate: CandidateData): Promise<void> {
  52 |         await this.addCandidateButton.click();
  53 |         await expect(this.candidateFormHeading).toBeVisible();
  54 |         await this.firstName.fill(candidate.firstName);
  55 |         await this.middleName.fill(candidate.middleName);
  56 |         await this.lastName.fill(candidate.lastName);
  57 |         await this.email.fill(candidate.email);
  58 |         await this.contactNo.fill(candidate.contactNo);
  59 |         await this.keywords.fill(candidate.keywords);
  60 |         await this.comment.fill(candidate.comment);
  61 |         await this.consentToKeepData.check();
  62 |         await this.saveButton.click();
  63 |     }
  64 | 
  65 |     async expectCandidateAdded(candidate: CandidateData): Promise<void> {
  66 |         await expect(this.page).toHaveURL(/recruitment\/addCandidate\/id\/\d+/);
  67 |         await expect(this.page.getByRole('heading', { name: 'Candidate', exact: true })).toBeVisible();
  68 |         await expect(this.firstName).toHaveValue(candidate.firstName);
  69 |         await expect(this.middleName).toHaveValue(candidate.middleName);
  70 |         await expect(this.lastName).toHaveValue(candidate.lastName);
  71 |         await expect(this.email).toHaveValue(candidate.email);
  72 |         await expect(this.candidateHistory).toBeVisible();
> 73 |         await expect(this.page.locator('#historyTable')).toContainText(
     |                                                          ^ Error: expect(locator).toContainText(expected) failed
  74 |             `added ${candidate.firstName} ${candidate.middleName} ${candidate.lastName}`,
  75 |         );
  76 |     }
  77 | }
  78 | 
```