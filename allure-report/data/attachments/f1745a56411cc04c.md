# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pimpage.spec.ts >> add a PIM employee with login details
- Location: tests\pimpage.spec.ts:9:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /pim\/viewPersonalDetails\/empNumber\/\d+/
Received string:  "http://orangehrm.qedgetech.com/symfony/web/index.php/pim/addEmployee"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    3 × locator resolved to <html lang="en" xml:lang="en" xmlns="http://www.w3.org/1999/xhtml" class="fontawesome-i2svg-active fontawesome-i2svg-complete">…</html>
      - unexpected value "http://orangehrm.qedgetech.com/symfony/web/index.php/pim/addEmployee"
    - waiting for "http://orangehrm.qedgetech.com/symfony/web/index.php/pim/addEmployee" navigation to finish...
    - navigated to "http://orangehrm.qedgetech.com/symfony/web/index.php/pim/addEmployee"
    9 × locator resolved to <html lang="en" xml:lang="en" xmlns="http://www.w3.org/1999/xhtml" class="fontawesome-i2svg-active fontawesome-i2svg-complete">…</html>
      - unexpected value "http://orangehrm.qedgetech.com/symfony/web/index.php/pim/addEmployee"

```

```yaml
- link "OrangeHRM":
  - /url: http://www.orangehrm.com/
  - img "OrangeHRM"
- link "Welcome Ramana":
  - /url: "#"
- link:
  - /url: /symfony/web/index.php/help/help?label=pim_addEmployee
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
- heading "Add Employee" [level=1]
- group:
  - list:
    - listitem:
      - text: Full Name
      - list:
        - listitem:
          - emphasis: "*"
          - text: First Name
          - textbox
        - listitem:
          - text: Middle Name
          - textbox
        - listitem:
          - emphasis: "*"
          - text: Last Name
          - textbox
    - listitem:
      - text: Employee Id
      - textbox "Employee Id": "0791"
    - listitem:
      - text: Photograph
      - button "Photograph"
      - text: "Accepts jpg, .png, .gif up to 1MB. Recommended dimensions: 200px X 200px"
    - listitem:
      - text: Create Login Details
      - checkbox "Create Login Details" [checked]
    - listitem:
      - text: User Name
      - emphasis: "*"
      - textbox "User Name *"
    - listitem:
      - text: Password
      - emphasis: "*"
      - textbox "Password *"
      - text: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - listitem:
      - text: Confirm Password
      - emphasis: "*"
      - textbox "Confirm Password *"
    - listitem:
      - text: Status
      - emphasis: "*"
      - combobox "Status *":
        - option "Enabled" [selected]
        - option "Disabled"
    - listitem:
      - emphasis: "*"
      - text: Required field
  - paragraph:
    - button "Save"
- text: OrangeHRM 4.10.1 © 2005 - 2026
- link "OrangeHRM, Inc":
  - /url: http://www.orangehrm.com
- text: . All rights reserved.
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | 
  3  | export interface EmployeeData {
  4  |     firstName: string;
  5  |     middleName: string;
  6  |     lastName: string;
  7  |     employeeId: string;
  8  |     username: string;
  9  |     password: string;
  10 | }
  11 | 
  12 | export class PIMPage {
  13 |     readonly page: Page;
  14 |     readonly heading: Locator;
  15 |     readonly firstName: Locator;
  16 |     readonly middleName: Locator;
  17 |     readonly lastName: Locator;
  18 |     readonly employeeId: Locator;
  19 |     readonly createLoginDetails: Locator;
  20 |     readonly username: Locator;
  21 |     readonly password: Locator;
  22 |     readonly confirmPassword: Locator;
  23 |     readonly status: Locator;
  24 |     readonly saveButton: Locator;
  25 | 
  26 |     constructor(page: Page) {
  27 |         this.page = page;
  28 |         this.heading = page.getByRole('heading', { name: 'Add Employee' });
  29 |         this.firstName = page.locator('#firstName');
  30 |         this.middleName = page.locator('#middleName');
  31 |         this.lastName = page.locator('#lastName');
  32 |         this.employeeId = page.locator('#employeeId');
  33 |         this.createLoginDetails = page.locator('#chkLogin');
  34 |         this.username = page.locator('#user_name');
  35 |         this.password = page.locator('#user_password');
  36 |         this.confirmPassword = page.locator('#re_password');
  37 |         this.status = page.locator('#status');
  38 |         this.saveButton = page.locator('#btnSave');
  39 |     }
  40 | 
  41 |     async open(baseUrl: string): Promise<void> {
  42 |         await this.page.goto(`${baseUrl}/symfony/web/index.php/pim/addEmployee`);
  43 |     }
  44 | 
  45 |     async addEmployee(employee: EmployeeData): Promise<void> {
  46 |         await expect(this.heading).toBeVisible();
  47 |         await this.firstName.fill(employee.firstName);
  48 |         await this.middleName.fill(employee.middleName);
  49 |         await this.lastName.fill(employee.lastName);
  50 |         await this.employeeId.fill(employee.employeeId);
  51 |         await this.createLoginDetails.check();
  52 |         await this.username.fill(employee.username);
  53 |         await this.password.fill(employee.password);
  54 |         await this.confirmPassword.fill(employee.password);
  55 |         await this.status.selectOption({ label: 'Enabled' });
  56 |         await this.saveButton.click();
  57 |     }
  58 | 
  59 |     async expectEmployeeSaved(): Promise<void> {
> 60 |         await expect(this.page).toHaveURL(/pim\/viewPersonalDetails\/empNumber\/\d+/);
     |                                 ^ Error: expect(page).toHaveURL(expected) failed
  61 |     }
  62 | }
  63 | 
```