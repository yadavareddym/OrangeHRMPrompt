# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: addTab.spec.ts >> add a system user from the Admin tab
- Location: tests\addTab.spec.ts:5:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  getByText('Successfully Saved', { exact: true })
Expected: visible
Received: hidden
Timeout:  5000ms

Call log:
  - Expect "toBeVisible" getByText('Successfully Saved', { exact: true }) with timeout 5000ms
  - waiting for getByText('Successfully Saved', { exact: true })
    2 × locator resolved to <div id="successBodyEdit">↵            Successfully Saved        </div>
      - unexpected value "hidden"
    - waiting for "http://orangehrm.qedgetech.com/symfony/web/index.php/admin/saveSystemUser" navigation to finish...
    - navigated to "http://orangehrm.qedgetech.com/symfony/web/index.php/admin/viewSystemUsers"
    8 × locator resolved to <div id="successBodyEdit">↵            Successfully Saved        </div>
      - unexpected value "hidden"

```

```yaml
- link "OrangeHRM":
  - /url: http://www.orangehrm.com/
  - img "OrangeHRM"
- link "Welcome Ramana":
  - /url: "#"
- link:
  - /url: /symfony/web/index.php/help/help?label=admin_viewSystemUsers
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
- heading "System Users" [level=1]
- group:
  - list:
    - listitem:
      - text: Username
      - textbox "Username"
    - listitem:
      - text: User Role
      - combobox "User Role":
        - option "All" [selected]
        - option "Admin"
        - option "ESS"
    - listitem:
      - text: Employee Name
      - textbox: Type for hints...
    - listitem:
      - text: Status
      - combobox "Status":
        - option "All" [selected]
        - option "Enabled"
        - option "Disabled"
  - paragraph:
    - button "Search"
    - button "Reset"
- link ">":
  - /url: "#"
- button "Add"
- button "Delete" [disabled]
- table:
  - rowgroup:
    - row "Username User Role Employee Name Status":
      - columnheader:
        - checkbox
      - columnheader "Username":
        - link "Username":
          - /url: http://orangehrm.qedgetech.com/symfony/web/index.php/admin/viewSystemUsers?sortField=user_name&sortOrder=ASC
      - columnheader "User Role":
        - link "User Role":
          - /url: http://orangehrm.qedgetech.com/symfony/web/index.php/admin/viewSystemUsers?sortField=display_name&sortOrder=ASC
      - columnheader "Employee Name":
        - link "Employee Name":
          - /url: http://orangehrm.qedgetech.com/symfony/web/index.php/admin/viewSystemUsers?sortField=u.Employee.emp_firstname&sortOrder=ASC
      - columnheader "Status":
        - link "Status":
          - /url: http://orangehrm.qedgetech.com/symfony/web/index.php/admin/viewSystemUsers?sortField=status&sortOrder=ASC
  - rowgroup:
    - row "aditya Admin Aditya Kompella Enabled":
      - cell:
        - checkbox
      - cell "aditya":
        - link "aditya":
          - /url: saveSystemUser?userId=41
      - cell "Admin"
      - cell "Aditya Kompella"
      - cell "Enabled"
    - row "Admin Admin Ramana Reddy Enabled":
      - cell
      - cell "Admin":
        - link "Admin":
          - /url: saveSystemUser?userId=1
      - cell "Admin"
      - cell "Ramana Reddy"
      - cell "Enabled"
    - row "Akhila_yadav23 Admin Akhila yadav Enabled":
      - cell:
        - checkbox
      - cell "Akhila_yadav23":
        - link "Akhila_yadav23":
          - /url: saveSystemUser?userId=33
      - cell "Admin"
      - cell "Akhila yadav"
      - cell "Enabled"
    - row "Akhilesh1 ESS AEFHA WLKKA Enabled":
      - cell:
        - checkbox
      - cell "Akhilesh1":
        - link "Akhilesh1":
          - /url: saveSystemUser?userId=26
      - cell "ESS"
      - cell "AEFHA WLKKA"
      - cell "Enabled"
    - row "akihila_yad233 Admin Akhila yadav Enabled":
      - cell:
        - checkbox
      - cell "akihila_yad233":
        - link "akihila_yad233":
          - /url: saveSystemUser?userId=32
      - cell "Admin"
      - cell "Akhila yadav"
      - cell "Enabled"
    - row "Anirudh ESS Ani rudh Enabled":
      - cell:
        - checkbox
      - cell "Anirudh":
        - link "Anirudh":
          - /url: saveSystemUser?userId=51
      - cell "ESS"
      - cell "Ani rudh"
      - cell "Enabled"
    - row "Annapurna ESS Annapurna Badiger Enabled":
      - cell:
        - checkbox
      - cell "Annapurna":
        - link "Annapurna":
          - /url: saveSystemUser?userId=31
      - cell "ESS"
      - cell "Annapurna Badiger"
      - cell "Enabled"
    - row "Geetap ESS Geeta S Par Enabled":
      - cell:
        - checkbox
      - cell "Geetap":
        - link "Geetap":
          - /url: saveSystemUser?userId=36
      - cell "ESS"
      - cell "Geeta S Par"
      - cell "Enabled"
    - row "Geetapa ESS GeetaPard S Par Enabled":
      - cell:
        - checkbox
      - cell "Geetapa":
        - link "Geetapa":
          - /url: saveSystemUser?userId=40
      - cell "ESS"
      - cell "GeetaPard S Par"
      - cell "Enabled"
    - row "Jayalaxmi ESS QA Demo Orange Enabled":
      - cell:
        - checkbox
      - cell "Jayalaxmi":
        - link "Jayalaxmi":
          - /url: saveSystemUser?userId=14
      - cell "ESS"
      - cell "QA Demo Orange"
      - cell "Enabled"
    - row "Jayalaxmi1 ESS QA Demo Orange Enabled":
      - cell:
        - checkbox
      - cell "Jayalaxmi1":
        - link "Jayalaxmi1":
          - /url: saveSystemUser?userId=15
      - cell "ESS"
      - cell "QA Demo Orange"
      - cell "Enabled"
    - row "Jayalaxmi123 ESS QA Demo Orange Enabled":
      - cell:
        - checkbox
      - cell "Jayalaxmi123":
        - link "Jayalaxmi123":
          - /url: saveSystemUser?userId=17
      - cell "ESS"
      - cell "QA Demo Orange"
      - cell "Enabled"
    - row "Jayalaxmi1234 ESS QA Demo Orange Enabled":
      - cell:
        - checkbox
      - cell "Jayalaxmi1234":
        - link "Jayalaxmi1234":
          - /url: saveSystemUser?userId=18
      - cell "ESS"
      - cell "QA Demo Orange"
      - cell "Enabled"
    - row "Jayalaxmi12345 ESS QA Demo Orange Enabled":
      - cell:
        - checkbox
      - cell "Jayalaxmi12345":
        - link "Jayalaxmi12345":
          - /url: saveSystemUser?userId=19
      - cell "ESS"
      - cell "QA Demo Orange"
      - cell "Enabled"
    - row "Jayalaxmi12345u ESS QA Demo Orange Enabled":
      - cell:
        - checkbox
      - cell "Jayalaxmi12345u":
        - link "Jayalaxmi12345u":
          - /url: saveSystemUser?userId=20
      - cell "ESS"
      - cell "QA Demo Orange"
      - cell "Enabled"
    - row "John123 Admin John Demo Enabled":
      - cell:
        - checkbox
      - cell "John123":
        - link "John123":
          - /url: saveSystemUser?userId=21
      - cell "Admin"
      - cell "John Demo"
      - cell "Enabled"
    - row "JohnDoe0787 ESS John David Doe Enabled":
      - cell:
        - checkbox
      - cell "JohnDoe0787":
        - link "JohnDoe0787":
          - /url: saveSystemUser?userId=55
      - cell "ESS"
      - cell "John David Doe"
      - cell "Enabled"
    - row "JohnDoe0788 ESS John David Doe Enabled":
      - cell:
        - checkbox
      - cell "JohnDoe0788":
        - link "JohnDoe0788":
          - /url: saveSystemUser?userId=56
      - cell "ESS"
      - cell "John David Doe"
      - cell "Enabled"
    - row "JRNTR ESS Aakriti Salve Enabled":
      - cell:
        - checkbox
      - cell "JRNTR":
        - link "JRNTR":
          - /url: saveSystemUser?userId=24
      - cell "ESS"
      - cell "Aakriti Salve"
      - cell "Enabled"
    - row "karthiv Admin Abc1 selenium playwright1 Enabled":
      - cell:
        - checkbox
      - cell "karthiv":
        - link "karthiv":
          - /url: saveSystemUser?userId=53
      - cell "Admin"
      - cell "Abc1 selenium playwright1"
      - cell "Enabled"
    - row "karthivb Admin karthi v Enabled":
      - cell:
        - checkbox
      - cell "karthivb":
        - link "karthivb":
          - /url: saveSystemUser?userId=54
      - cell "Admin"
      - cell "karthi v"
      - cell "Enabled"
    - row "Mukul ESS MBR Reddy Enabled":
      - cell:
        - checkbox
      - cell "Mukul":
        - link "Mukul":
          - /url: saveSystemUser?userId=50
      - cell "ESS"
      - cell "MBR Reddy"
      - cell "Enabled"
    - row "PimTest33087970 ESS PIM Automation Test Enabled":
      - cell:
        - checkbox
      - cell "PimTest33087970":
        - link "PimTest33087970":
          - /url: saveSystemUser?userId=57
      - cell "ESS"
      - cell "PIM Automation Test"
      - cell "Enabled"
    - row "PimTest55851418 ESS PIM Automation Test Enabled":
      - cell:
        - checkbox
      - cell "PimTest55851418":
        - link "PimTest55851418":
          - /url: saveSystemUser?userId=61
      - cell "ESS"
      - cell "PIM Automation Test"
      - cell "Enabled"
    - row "PimTest56795405 ESS PIM Automation Test Enabled":
      - cell:
        - checkbox
      - cell "PimTest56795405":
        - link "PimTest56795405":
          - /url: saveSystemUser?userId=58
      - cell "ESS"
      - cell "PIM Automation Test"
      - cell "Enabled"
    - row "PimTest78875068 ESS PIM Automation Test Enabled":
      - cell:
        - checkbox
      - cell "PimTest78875068":
        - link "PimTest78875068":
          - /url: saveSystemUser?userId=62
      - cell "ESS"
      - cell "PIM Automation Test"
      - cell "Enabled"
    - row "PimTest83988833 ESS PIM Automation Test Enabled":
      - cell:
        - checkbox
      - cell "PimTest83988833":
        - link "PimTest83988833":
          - /url: saveSystemUser?userId=59
      - cell "ESS"
      - cell "PIM Automation Test"
      - cell "Enabled"
    - row "PimTest91355482 ESS PIM Automation Test Enabled":
      - cell:
        - checkbox
      - cell "PimTest91355482":
        - link "PimTest91355482":
          - /url: saveSystemUser?userId=60
      - cell "ESS"
      - cell "PIM Automation Test"
      - cell "Enabled"
    - row "Poorna ESS poorna Demo Enabled":
      - cell:
        - checkbox
      - cell "Poorna":
        - link "Poorna":
          - /url: saveSystemUser?userId=22
      - cell "ESS"
      - cell "poorna Demo"
      - cell "Enabled"
    - row "pwuser458911 ESS Alex Fixture Test Enabled":
      - cell:
        - checkbox
      - cell "pwuser458911":
        - link "pwuser458911":
          - /url: saveSystemUser?userId=63
      - cell "ESS"
      - cell "Alex Fixture Test"
      - cell "Enabled"
    - row "pwuser500811 ESS Alex Fixture Test Enabled":
      - cell:
        - checkbox
      - cell "pwuser500811":
        - link "pwuser500811":
          - /url: saveSystemUser?userId=64
      - cell "ESS"
      - cell "Alex Fixture Test"
      - cell "Enabled"
    - row "qa-playwright-ess-one-1793684970752-0 ESS Playwright17936849707520 Ava EmployeeOne Enabled":
      - cell:
        - checkbox
      - cell "qa-playwright-ess-one-1793684970752-0":
        - link "qa-playwright-ess-one-1793684970752-0":
          - /url: saveSystemUser?userId=11
      - cell "ESS"
      - cell "Playwright17936849707520 Ava EmployeeOne"
      - cell "Enabled"
    - row "qa-playwright-ess-one-1793685063664-0 ESS Playwright17936850636640 Ava EmployeeOne Enabled":
      - cell:
        - checkbox
      - cell "qa-playwright-ess-one-1793685063664-0":
        - link "qa-playwright-ess-one-1793685063664-0":
          - /url: saveSystemUser?userId=12
      - cell "ESS"
      - cell "Playwright17936850636640 Ava EmployeeOne"
      - cell "Enabled"
    - row "qa-playwright-ess-two-1793685063664-1 ESS Playwright17936850636641 Noah EmployeeTwo Enabled":
      - cell:
        - checkbox
      - cell "qa-playwright-ess-two-1793685063664-1":
        - link "qa-playwright-ess-two-1793685063664-1":
          - /url: saveSystemUser?userId=13
      - cell "ESS"
      - cell "Playwright17936850636641 Noah EmployeeTwo"
      - cell "Enabled"
    - row "qa.orange.20261031 ESS QA Demo Orange Enabled":
      - cell:
        - checkbox
      - cell "qa.orange.20261031":
        - link "qa.orange.20261031":
          - /url: saveSystemUser?userId=2
      - cell "ESS"
      - cell "QA Demo Orange"
      - cell "Enabled"
    - row "qa.playwright.sample.user ESS QA Playwright Sample Enabled":
      - cell:
        - checkbox
      - cell "qa.playwright.sample.user":
        - link "qa.playwright.sample.user":
          - /url: saveSystemUser?userId=10
      - cell "ESS"
      - cell "QA Playwright Sample"
      - cell "Enabled"
    - row "qa_ess_nina_1793417354387_a26b5f1f ESS Nina1793417354387_a26b5f1f Automation Enabled":
      - cell:
        - checkbox
      - cell "qa_ess_nina_1793417354387_a26b5f1f":
        - link "qa_ess_nina_1793417354387_a26b5f1f":
          - /url: saveSystemUser?userId=7
      - cell "ESS"
      - cell "Nina1793417354387_a26b5f1f Automation"
      - cell "Enabled"
    - row "qa_ess_omar_1793417295458 ESS Omar1793417295458 Automation Enabled":
      - cell:
        - checkbox
      - cell "qa_ess_omar_1793417295458":
        - link "qa_ess_omar_1793417295458":
          - /url: saveSystemUser?userId=6
      - cell "ESS"
      - cell "Omar1793417295458 Automation"
      - cell "Enabled"
    - row "qa_ess_omar_1793417354387_a26b5f1f ESS Omar1793417354387_a26b5f1f Automation Enabled":
      - cell:
        - checkbox
      - cell "qa_ess_omar_1793417354387_a26b5f1f":
        - link "qa_ess_omar_1793417354387_a26b5f1f":
          - /url: saveSystemUser?userId=8
      - cell "ESS"
      - cell "Omar1793417354387_a26b5f1f Automation"
      - cell "Enabled"
    - row "rahul ESS Rahul Tupte Enabled":
      - cell:
        - checkbox
      - cell "rahul":
        - link "rahul":
          - /url: saveSystemUser?userId=52
      - cell "ESS"
      - cell "Rahul Tupte"
      - cell "Enabled"
    - row "Rekha ESS Chandra Rekha Enabled":
      - cell:
        - checkbox
      - cell "Rekha":
        - link "Rekha":
          - /url: saveSystemUser?userId=27
      - cell "ESS"
      - cell "Chandra Rekha"
      - cell "Enabled"
    - row "Richards ESS Richards Demo Enabled":
      - cell:
        - checkbox
      - cell "Richards":
        - link "Richards":
          - /url: saveSystemUser?userId=9
      - cell "ESS"
      - cell "Richards Demo"
      - cell "Enabled"
    - row "Sandeep ESS sandeep M Enabled":
      - cell:
        - checkbox
      - cell "Sandeep":
        - link "Sandeep":
          - /url: saveSystemUser?userId=39
      - cell "ESS"
      - cell "sandeep M"
      - cell "Enabled"
    - row "satishvk ESS SATISH KUMBHOJKAR Enabled":
      - cell:
        - checkbox
      - cell "satishvk":
        - link "satishvk":
          - /url: saveSystemUser?userId=38
      - cell "ESS"
      - cell "SATISH KUMBHOJKAR"
      - cell "Enabled"
    - row "Shivam Admin Shivam Todankar Enabled":
      - cell:
        - checkbox
      - cell "Shivam":
        - link "Shivam":
          - /url: saveSystemUser?userId=49
      - cell "Admin"
      - cell "Shivam Todankar"
      - cell "Enabled"
    - row "Sirija ESS Siri Nagoti Enabled":
      - cell:
        - checkbox
      - cell "Sirija":
        - link "Sirija":
          - /url: saveSystemUser?userId=25
      - cell "ESS"
      - cell "Siri Nagoti"
      - cell "Enabled"
    - row "ss333 ESS ee ss Enabled":
      - cell:
        - checkbox
      - cell "ss333":
        - link "ss333":
          - /url: saveSystemUser?userId=37
      - cell "ESS"
      - cell "ee ss"
      - cell "Enabled"
- text: OrangeHRM 4.10.1 © 2005 - 2026
- link "OrangeHRM, Inc":
  - /url: http://www.orangehrm.com
- text: . All rights reserved.
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | 
  3  | export interface SystemUserData {
  4  |     username: string;
  5  |     employeeName: string;
  6  |     role: 'Admin' | 'ESS';
  7  |     status: 'Enabled' | 'Disabled';
  8  |     password: string;
  9  | }
  10 | 
  11 | export class AddTab {
  12 |     readonly page: Page;
  13 |     readonly addButton: Locator;
  14 |     readonly addUserHeading: Locator;
  15 |     readonly userRole: Locator;
  16 |     readonly employeeName: Locator;
  17 |     readonly username: Locator;
  18 |     readonly status: Locator;
  19 |     readonly password: Locator;
  20 |     readonly confirmPassword: Locator;
  21 |     readonly saveButton: Locator;
  22 |     readonly saveSuccessMessage: Locator;
  23 |     readonly resultsTable: Locator;
  24 | 
  25 |     constructor(page: Page) {
  26 |         this.page = page;
  27 |         this.addButton = page.locator('#btnAdd');
  28 |         this.addUserHeading = page.getByRole('heading', { name: 'Add User' });
  29 |         this.userRole = page.locator('#systemUser_userType');
  30 |         this.employeeName = page.locator('#systemUser_employeeName_empName');
  31 |         this.username = page.locator('#systemUser_userName');
  32 |         this.status = page.locator('#systemUser_status');
  33 |         this.password = page.locator('#systemUser_password');
  34 |         this.confirmPassword = page.locator('#systemUser_confirmPassword');
  35 |         this.saveButton = page.locator('#btnSave');
  36 |         this.saveSuccessMessage = page.getByText('Successfully Saved', { exact: true });
  37 |         this.resultsTable = page.locator('#resultTable');
  38 |     }
  39 | 
  40 |     async open(baseUrl: string): Promise<void> {
  41 |         await this.page.goto(`${baseUrl}/symfony/web/index.php/admin/viewSystemUsers/reset/1`);
  42 |         await expect(this.page.getByRole('heading', { name: 'System Users' })).toBeVisible();
  43 |         await this.addButton.click();
  44 |         await expect(this.addUserHeading).toBeVisible();
  45 |     }
  46 | 
  47 |     async addUser(user: SystemUserData): Promise<void> {
  48 |         await this.userRole.selectOption({ label: user.role });
  49 |         await this.employeeName.fill(user.employeeName.slice(0, 1));
  50 |         await this.employeeName.pressSequentially(user.employeeName.slice(1));
  51 | 
  52 |         const employeeSuggestion = this.page
  53 |             .locator('.ac_results li')
  54 |             .filter({ hasText: user.employeeName })
  55 |             .first();
  56 |         await expect(employeeSuggestion).toBeVisible();
  57 |         await employeeSuggestion.click();
  58 | 
  59 |         await this.username.fill(user.username);
  60 |         await this.status.selectOption({ label: user.status });
  61 |         await this.password.fill(user.password);
  62 |         await this.confirmPassword.fill(user.password);
  63 |         await this.saveButton.click();
> 64 |         await expect(this.saveSuccessMessage).toBeVisible();
     |                                               ^ Error: expect(locator).toBeVisible() failed
  65 |     }
  66 | 
  67 |     async expectUserAdded(user: SystemUserData): Promise<void> {
  68 |         const usernameSearch = this.page.locator('#searchSystemUser_userName');
  69 |         await usernameSearch.fill(user.username);
  70 |         await this.page.locator('#searchBtn').click();
  71 | 
  72 |         const row = this.resultsTable.getByRole('row').filter({ hasText: user.username });
  73 |         await expect(row).toHaveCount(1);
  74 |         await expect(row).toContainText(user.role);
  75 |         await expect(row).toContainText(user.employeeName);
  76 |         await expect(row).toContainText(user.status);
  77 |     }
  78 | }
  79 | 
```