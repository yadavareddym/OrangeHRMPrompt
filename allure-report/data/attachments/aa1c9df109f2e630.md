# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: leavelist.spec.ts >> export Leave List and My Leave Details to Excel
- Location: tests\leavelist.spec.ts:7:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('.ac_results li').filter({ hasText: 'Ramana Reddy' })
Expected: 1
Received: 0
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" locator('.ac_results li').filter({ hasText: 'Ramana Reddy' }) with timeout 5000ms
  - waiting for locator('.ac_results li').filter({ hasText: 'Ramana Reddy' })
    14 × locator resolved to 0 elements
       - unexpected value "0"

```

# Page snapshot

```yaml
- generic [ref=f2e1]:
  - generic [ref=f2e2]:
    - generic [ref=f2e3]:
      - link [ref=f2e4] [cursor=pointer]:
        - /url: http://www.orangehrm.com/
        - img "OrangeHRM" [ref=f2e5]
      - link "Welcome Ramana" [ref=f2e6] [cursor=pointer]:
        - /url: "#"
      - link [ref=f2e11] [cursor=pointer]:
        - /url: /symfony/web/index.php/help/help?label=leave_viewLeaveList
      - button "Subscribe" [ref=f2e16]
      - button "Marketplace" [ref=f2e18]
      - generic:
        - generic:
          - generic "1"
    - list [ref=f2e20]:
      - listitem [ref=f2e21]:
        - link "Admin" [ref=f2e22] [cursor=pointer]:
          - /url: /symfony/web/index.php/admin/viewAdminModule
        - list [ref=f2e24]:
          - listitem [ref=f2e25]:
            - link "User Management" [ref=f2e26] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e27]:
              - listitem [ref=f2e28]:
                - link "Users" [ref=f2e29] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewSystemUsers
          - listitem [ref=f2e30]:
            - link "Job" [ref=f2e31] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e32]:
              - listitem [ref=f2e33]:
                - link "Job Titles" [ref=f2e34] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewJobTitleList
              - listitem [ref=f2e35]:
                - link "Pay Grades" [ref=f2e36] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewPayGrades
              - listitem [ref=f2e37]:
                - link "Employment Status" [ref=f2e38] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/employmentStatus
              - listitem [ref=f2e39]:
                - link "Job Categories" [ref=f2e40] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/jobCategory
              - listitem [ref=f2e41]:
                - link "Work Shifts" [ref=f2e42] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/workShift
          - listitem [ref=f2e43]:
            - link "Organization" [ref=f2e44] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e45]:
              - listitem [ref=f2e46]:
                - link "General Information" [ref=f2e47] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewOrganizationGeneralInformation
              - listitem [ref=f2e48]:
                - link "Locations" [ref=f2e49] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewLocations
              - listitem [ref=f2e50]:
                - link "Structure" [ref=f2e51] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewCompanyStructure
          - listitem [ref=f2e52]:
            - link "Qualifications" [ref=f2e53] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e54]:
              - listitem [ref=f2e55]:
                - link "Skills" [ref=f2e56] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewSkills
              - listitem [ref=f2e57]:
                - link "Education" [ref=f2e58] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewEducation
              - listitem [ref=f2e59]:
                - link "Licenses" [ref=f2e60] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewLicenses
              - listitem [ref=f2e61]:
                - link "Languages" [ref=f2e62] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewLanguages
              - listitem [ref=f2e63]:
                - link "Memberships" [ref=f2e64] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/membership
          - listitem [ref=f2e65]:
            - link "Nationalities" [ref=f2e66] [cursor=pointer]:
              - /url: /symfony/web/index.php/admin/nationality
          - listitem [ref=f2e67]:
            - link "Corporate Branding" [ref=f2e68] [cursor=pointer]:
              - /url: /symfony/web/index.php/admin/addTheme
          - listitem [ref=f2e69]:
            - link "Configuration" [ref=f2e70] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e71]:
              - listitem [ref=f2e72]:
                - link "Email Configuration" [ref=f2e73] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/listMailConfiguration
              - listitem [ref=f2e74]:
                - link "Email Subscriptions" [ref=f2e75] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewEmailNotification
              - listitem [ref=f2e76]:
                - link "Localization" [ref=f2e77] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/localization
              - listitem [ref=f2e78]:
                - link "Language Packages" [ref=f2e79] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/languagePackage
              - listitem [ref=f2e80]:
                - link "Modules" [ref=f2e81] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewModules
              - listitem [ref=f2e82]:
                - link "Social Media Authentication" [ref=f2e83] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/openIdProvider
              - listitem [ref=f2e84]:
                - link "Register OAuth Client" [ref=f2e85] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/registerOAuthClient
      - listitem [ref=f2e86]:
        - link "PIM" [ref=f2e87] [cursor=pointer]:
          - /url: /symfony/web/index.php/pim/viewPimModule
        - list [ref=f2e89]:
          - listitem [ref=f2e90]:
            - link "Configuration" [ref=f2e91] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e92]:
              - listitem [ref=f2e93]:
                - link "Optional Fields" [ref=f2e94] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/configurePim
              - listitem [ref=f2e95]:
                - link "Custom Fields" [ref=f2e96] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/listCustomFields
              - listitem [ref=f2e97]:
                - link "Data Import" [ref=f2e98] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/pimCsvImport
              - listitem [ref=f2e99]:
                - link "Reporting Methods" [ref=f2e100] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/viewReportingMethods
              - listitem [ref=f2e101]:
                - link "Termination Reasons" [ref=f2e102] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/viewTerminationReasons
          - listitem [ref=f2e103]:
            - link "Employee List" [ref=f2e104] [cursor=pointer]:
              - /url: /symfony/web/index.php/pim/viewEmployeeList/reset/1
          - listitem [ref=f2e105]:
            - link "Add Employee" [ref=f2e106] [cursor=pointer]:
              - /url: /symfony/web/index.php/pim/addEmployee
          - listitem [ref=f2e107]:
            - link "Reports" [ref=f2e108] [cursor=pointer]:
              - /url: /symfony/web/index.php/core/viewDefinedPredefinedReports/reportGroup/3/reportType/PIM_DEFINED
      - listitem [ref=f2e109]:
        - link "Leave" [ref=f2e110] [cursor=pointer]:
          - /url: /symfony/web/index.php/leave/viewLeaveModule
        - list [ref=f2e112]:
          - listitem [ref=f2e113]:
            - link "Apply" [ref=f2e114] [cursor=pointer]:
              - /url: /symfony/web/index.php/leave/applyLeave
          - listitem [ref=f2e115]:
            - link "My Leave" [ref=f2e116] [cursor=pointer]:
              - /url: /symfony/web/index.php/leave/viewMyLeaveList/reset/1
          - listitem [ref=f2e117]:
            - link "Entitlements" [ref=f2e118] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e119]:
              - listitem [ref=f2e120]:
                - link "Add Entitlements" [ref=f2e121] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/addLeaveEntitlement
              - listitem [ref=f2e122]:
                - link "Employee Entitlements" [ref=f2e123] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewLeaveEntitlements/reset/1
              - listitem [ref=f2e124]:
                - link "My Entitlements" [ref=f2e125] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewMyLeaveEntitlements/reset/1
          - listitem [ref=f2e126]:
            - link "Reports" [ref=f2e127] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e128]:
              - listitem [ref=f2e129]:
                - link "Leave Entitlements and Usage Report" [ref=f2e130] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewLeaveBalanceReport
              - listitem [ref=f2e131]:
                - link "My Leave Entitlements and Usage Report" [ref=f2e132] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewMyLeaveBalanceReport
          - listitem [ref=f2e133]:
            - link "Configure" [ref=f2e134] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e135]:
              - listitem [ref=f2e136]:
                - link "Leave Period" [ref=f2e137] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/defineLeavePeriod
              - listitem [ref=f2e138]:
                - link "Leave Types" [ref=f2e139] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/leaveTypeList
              - listitem [ref=f2e140]:
                - link "Work Week" [ref=f2e141] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/defineWorkWeek
              - listitem [ref=f2e142]:
                - link "Holidays" [ref=f2e143] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewHolidayList
          - listitem [ref=f2e144]:
            - link "Leave List" [ref=f2e145] [cursor=pointer]:
              - /url: ""
          - listitem [ref=f2e146]:
            - link "Assign Leave" [ref=f2e147] [cursor=pointer]:
              - /url: /symfony/web/index.php/leave/assignLeave
      - listitem [ref=f2e148]:
        - link "Time" [ref=f2e149] [cursor=pointer]:
          - /url: /symfony/web/index.php/time/viewTimeModule
        - list [ref=f2e151]:
          - listitem [ref=f2e152]:
            - link "Timesheets" [ref=f2e153] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e154]:
              - listitem [ref=f2e155]:
                - link "My Timesheets" [ref=f2e156] [cursor=pointer]:
                  - /url: /symfony/web/index.php/time/viewMyTimesheet
              - listitem [ref=f2e157]:
                - link "Employee Timesheets" [ref=f2e158] [cursor=pointer]:
                  - /url: /symfony/web/index.php/time/viewEmployeeTimesheet
          - listitem [ref=f2e159]:
            - link "Attendance" [ref=f2e160] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e161]:
              - listitem [ref=f2e162]:
                - link "My Records" [ref=f2e163] [cursor=pointer]:
                  - /url: /symfony/web/index.php/attendance/viewMyAttendanceRecord
              - listitem [ref=f2e164]:
                - link "Punch In/Out" [ref=f2e165] [cursor=pointer]:
                  - /url: /symfony/web/index.php/attendance/punchIn
              - listitem [ref=f2e166]:
                - link "Employee Records" [ref=f2e167] [cursor=pointer]:
                  - /url: /symfony/web/index.php/attendance/viewAttendanceRecord
              - listitem [ref=f2e168]:
                - link "Configuration" [ref=f2e169] [cursor=pointer]:
                  - /url: /symfony/web/index.php/attendance/configure
          - listitem [ref=f2e170]:
            - link "Reports" [ref=f2e171] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e172]:
              - listitem [ref=f2e173]:
                - link "Project Reports" [ref=f2e174] [cursor=pointer]:
                  - /url: /symfony/web/index.php/time/displayProjectReportCriteria?reportId=1
              - listitem [ref=f2e175]:
                - link "Employee Reports" [ref=f2e176] [cursor=pointer]:
                  - /url: /symfony/web/index.php/time/displayEmployeeReportCriteria?reportId=2
              - listitem [ref=f2e177]:
                - link "Attendance Summary" [ref=f2e178] [cursor=pointer]:
                  - /url: /symfony/web/index.php/time/displayAttendanceSummaryReportCriteria?reportId=4
          - listitem [ref=f2e179]:
            - link "Project Info" [ref=f2e180] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e181]:
              - listitem [ref=f2e182]:
                - link "Customers" [ref=f2e183] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewCustomers
              - listitem [ref=f2e184]:
                - link "Projects" [ref=f2e185] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewProjects
      - listitem [ref=f2e186]:
        - link "Recruitment" [ref=f2e187] [cursor=pointer]:
          - /url: /symfony/web/index.php/recruitment/viewRecruitmentModule
        - list [ref=f2e189]:
          - listitem [ref=f2e190]:
            - link "Candidates" [ref=f2e191] [cursor=pointer]:
              - /url: /symfony/web/index.php/recruitment/viewCandidates
          - listitem [ref=f2e192]:
            - link "Vacancies" [ref=f2e193] [cursor=pointer]:
              - /url: /symfony/web/index.php/recruitment/viewJobVacancy
      - listitem [ref=f2e194]:
        - link "My Info" [ref=f2e195] [cursor=pointer]:
          - /url: /symfony/web/index.php/pim/viewMyDetails
        - list [ref=f2e197]:
          - listitem
      - listitem [ref=f2e198]:
        - link "Performance" [ref=f2e199] [cursor=pointer]:
          - /url: "#"
        - list [ref=f2e201]:
          - listitem [ref=f2e202]:
            - link "Configure" [ref=f2e203] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e204]:
              - listitem [ref=f2e205]:
                - link "KPIs" [ref=f2e206] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/searchKpi
              - listitem [ref=f2e207]:
                - link "Trackers" [ref=f2e208] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/addPerformanceTracker
          - listitem [ref=f2e209]:
            - link "Manage Reviews" [ref=f2e210] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e211]:
              - listitem [ref=f2e212]:
                - link "Manage Reviews" [ref=f2e213] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/searchPerformancReview
              - listitem [ref=f2e214]:
                - link "My Reviews" [ref=f2e215] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/myPerformanceReview
              - listitem [ref=f2e216]:
                - link "Review List" [ref=f2e217] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/searchEvaluatePerformancReview
          - listitem [ref=f2e218]:
            - link "My Trackers" [ref=f2e219] [cursor=pointer]:
              - /url: /symfony/web/index.php/performance/viewMyPerformanceTrackerList
          - listitem [ref=f2e220]:
            - link "Employee Trackers" [ref=f2e221] [cursor=pointer]:
              - /url: /symfony/web/index.php/performance/viewEmployeePerformanceTrackerList
      - listitem [ref=f2e222]:
        - link "Dashboard" [ref=f2e223] [cursor=pointer]:
          - /url: /symfony/web/index.php/dashboard
        - list [ref=f2e225]:
          - listitem
      - listitem [ref=f2e226]:
        - link "Directory" [ref=f2e227] [cursor=pointer]:
          - /url: /symfony/web/index.php/directory/viewDirectory/reset/1
        - list [ref=f2e229]:
          - listitem
      - listitem [ref=f2e230]:
        - link "Maintenance" [ref=f2e231] [cursor=pointer]:
          - /url: /symfony/web/index.php/maintenance/purgeEmployee
        - list [ref=f2e233]:
          - listitem [ref=f2e234]:
            - link "Purge Records" [ref=f2e235] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e236]:
              - listitem [ref=f2e237]:
                - link "Employee Records" [ref=f2e238] [cursor=pointer]:
                  - /url: /symfony/web/index.php/maintenance/purgeEmployee
              - listitem [ref=f2e239]:
                - link "Candidate Records" [ref=f2e240] [cursor=pointer]:
                  - /url: /symfony/web/index.php/maintenance/purgeCandidateData
          - listitem [ref=f2e241]:
            - link "Access Records" [ref=f2e242] [cursor=pointer]:
              - /url: /symfony/web/index.php/maintenance/accessEmployeeData
      - listitem [ref=f2e243]:
        - link "Buzz" [ref=f2e244] [cursor=pointer]:
          - /url: /symfony/web/index.php/buzz/viewBuzz
        - list [ref=f2e246]:
          - listitem
    - generic [ref=f2e247]:
      - generic [ref=f2e248]:
        - heading "Leave List" [level=1] [ref=f2e250]
        - group [ref=f2e253]:
          - list [ref=f2e254]:
            - listitem [ref=f2e255]:
              - generic [ref=f2e256]: From
              - textbox [ref=f2e257]: 2026-01-01
            - listitem [ref=f2e258]:
              - generic [ref=f2e259]: To
              - textbox [ref=f2e260]: 2027-12-31
            - listitem [ref=f2e261]:
              - generic [ref=f2e262]: Show Leave with Status
              - generic [ref=f2e263]:
                - generic [ref=f2e264]: All
                - checkbox "All" [ref=f2e265]
                - generic [ref=f2e266]: Rejected
                - checkbox "Rejected" [ref=f2e267]
                - generic [ref=f2e268]: Cancelled
                - checkbox "Cancelled" [ref=f2e269]
                - generic [ref=f2e270]: Pending Approval
                - checkbox "Pending Approval" [checked] [ref=f2e271]
                - generic [ref=f2e272]: Scheduled
                - checkbox "Scheduled" [ref=f2e273]
                - generic [ref=f2e274]: Taken
                - checkbox "Taken" [ref=f2e275]
            - listitem [ref=f2e276]:
              - generic [ref=f2e277]: Employee
              - textbox [active] [ref=f2e278]: Type for hints...amana Reddy
            - listitem [ref=f2e279]:
              - generic [ref=f2e280]: Sub Unit
              - combobox "Sub Unit" [ref=f2e281]:
                - option "All" [selected]
            - listitem [ref=f2e282]:
              - generic [ref=f2e283]: Include Past Employees
              - checkbox "Include Past Employees" [ref=f2e284]
          - paragraph [ref=f2e285]:
            - button "Search" [ref=f2e286]
            - button "Reset" [ref=f2e287]
        - link ">" [ref=f2e288] [cursor=pointer]:
          - /url: "#"
      - generic [ref=f2e291]:
        - table [ref=f2e295]:
          - rowgroup [ref=f2e296]:
            - row [ref=f2e297]:
              - columnheader "Date" [ref=f2e298]
              - columnheader "Employee Name" [ref=f2e299]
              - columnheader "Leave Type" [ref=f2e300]
              - columnheader "Leave Balance (Days)" [ref=f2e301]
              - columnheader "Number of Days" [ref=f2e302]
              - columnheader "Status" [ref=f2e303]
              - columnheader "Comments" [ref=f2e304]
              - columnheader "Actions" [ref=f2e305]
          - rowgroup [ref=f2e306]:
            - row [ref=f2e307]:
              - cell [ref=f2e308]:
                - link "2026-12-16 to 2026-12-31" [ref=f2e309] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewLeaveRequest/id/1
              - cell [ref=f2e310]:
                - link "Ramana Reddy" [ref=f2e311] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/viewEmployee/empNumber/1
              - cell "Sick" [ref=f2e312]
              - cell "3.00" [ref=f2e313]
              - cell "12.00" [ref=f2e314]
              - cell [ref=f2e315]:
                - link "Pending Approval(12.00)" [ref=f2e316] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewLeaveRequest/id/1
              - cell [ref=f2e317]:
                - img "Edit" [ref=f2e319]
              - cell "Select Action" [ref=f2e320]:
                - combobox [ref=f2e321]:
                  - option "Select Action" [selected]
                  - option "Cancel"
        - button "Save" [ref=f2e323]
  - generic [ref=f2e324]:
    - text: OrangeHRM 4.10.1 © 2005 - 2026
    - link "OrangeHRM, Inc" [ref=f2e325] [cursor=pointer]:
      - /url: http://www.orangehrm.com/
    - text: . All rights reserved.
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | 
  3  | export class LeaveListPage {
  4  |     readonly page: Page;
  5  |     readonly heading: Locator;
  6  |     readonly employeeName: Locator;
  7  |     readonly employeeId: Locator;
  8  |     readonly allStatuses: Locator;
  9  |     readonly employeeSuggestions: Locator;
  10 |     readonly searchButton: Locator;
  11 |     readonly resultsTable: Locator;
  12 | 
  13 |     constructor(page: Page) {
  14 |         this.page = page;
  15 |         this.heading = page.getByRole('heading', { name: 'Leave List' });
  16 |         this.employeeName = page.locator('#leaveList_txtEmployee_empName');
  17 |         this.employeeId = page.locator('#leaveList_txtEmployee_empId');
  18 |         this.allStatuses = page.locator('#leaveList_chkSearchFilter_checkboxgroup_allcheck');
  19 |         this.employeeSuggestions = page.locator('.ac_results li');
  20 |         this.searchButton = page.locator('#btnSearch');
  21 |         this.resultsTable = page.locator('#resultTable');
  22 |     }
  23 | 
  24 |     async open(baseUrl: string): Promise<void> {
  25 |         await this.page.goto(`${baseUrl}/symfony/web/index.php/leave/viewLeaveList/reset/1`);
  26 |         await expect(this.heading).toBeVisible();
  27 |     }
  28 | 
  29 |     async searchByEmployeeName(name: string, employeeId: string): Promise<void> {
  30 |         const selectedName = await this.employeeName.inputValue();
  31 |         const selectedId = await this.employeeId.inputValue();
  32 |         if (selectedName !== name || selectedId !== employeeId) {
  33 |             await this.employeeName.fill('');
  34 |             await this.employeeName.pressSequentially(name, { delay: 100 });
  35 |             const suggestion = this.employeeSuggestions.filter({ hasText: name });
> 36 |             await expect(suggestion).toHaveCount(1);
     |                                      ^ Error: expect(locator).toHaveCount(expected) failed
  37 |             await suggestion.click();
  38 |         }
  39 | 
  40 |         await expect(this.employeeName).toHaveValue(name);
  41 |         await expect(this.employeeId).toHaveValue(employeeId);
  42 |         await this.allStatuses.setChecked(true);
  43 |         await this.searchButton.click();
  44 |     }
  45 | 
  46 |     async expectEmployeeRequest(name: string, status: string): Promise<void> {
  47 |         const row = this.resultsTable.getByRole('row').filter({ hasText: name });
  48 |         await expect(row).toHaveCount(1);
  49 |         await expect(row).toContainText(status);
  50 |     }
  51 | 
  52 |     async getFirstRequestId(): Promise<string> {
  53 |         const requestLink = this.resultsTable.locator(
  54 |             'tbody tr a[href*="/leave/viewLeaveRequest/id/"]',
  55 |         ).first();
  56 |         const href = await requestLink.getAttribute('href');
  57 |         const requestId = href?.match(/\/leave\/viewLeaveRequest\/id\/([^/?]+)/)?.[1];
  58 |         if (!requestId) {
  59 |             throw new Error('Could not find a leave request link in the Leave List results');
  60 |         }
  61 | 
  62 |         return requestId;
  63 |     }
  64 | 
  65 |     async getVisibleTableData(): Promise<{ headers: string[]; rows: string[][] }> {
  66 |         const headers = await this.resultsTable.locator('thead th').allInnerTexts();
  67 |         const rows = await this.resultsTable.locator('tbody tr').evaluateAll((tableRows) =>
  68 |             tableRows.map((row) =>
  69 |                 Array.from(row.querySelectorAll('td')).map((cell) => cell.innerText.trim()),
  70 |             ),
  71 |         );
  72 | 
  73 |         return {
  74 |             headers: headers.map((header) => header.trim()),
  75 |             rows,
  76 |         };
  77 |     }
  78 | }
  79 | 
```