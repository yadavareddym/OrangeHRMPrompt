# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: addTab.spec.ts >> add a system user from the Admin tab
- Location: tests\addTab.spec.ts:5:1

# Error details

```
Error: page.goto: net::ERR_ABORTED at http://orangehrm.qedgetech.com/symfony/web/index.php/admin/viewSystemUsers/reset/1
Call log:
  - navigating to "http://orangehrm.qedgetech.com/symfony/web/index.php/admin/viewSystemUsers/reset/1", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]:
  - generic [ref=f4e2]:
    - generic [ref=f4e3]:
      - link [ref=f4e4] [cursor=pointer]:
        - /url: http://www.orangehrm.com/
        - img "OrangeHRM" [ref=f4e5]
      - link "Welcome Ramana" [ref=f4e6] [cursor=pointer]:
        - /url: "#"
      - link [ref=f4e11] [cursor=pointer]:
        - /url: /symfony/web/index.php/help/help?label=admin_viewSystemUsers
      - button "Subscribe" [ref=f4e16]
      - button "Marketplace" [ref=f4e18]
      - generic:
        - generic:
          - generic "1"
    - list [ref=f4e20]:
      - listitem [ref=f4e21]:
        - link "Admin" [ref=f4e22] [cursor=pointer]:
          - /url: /symfony/web/index.php/admin/viewAdminModule
        - list [ref=f4e24]:
          - listitem [ref=f4e25]:
            - link "User Management" [ref=f4e26] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e27]:
              - listitem [ref=f4e28]:
                - link "Users" [ref=f4e29] [cursor=pointer]:
                  - /url: ""
          - listitem [ref=f4e30]:
            - link "Job" [ref=f4e31] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e32]:
              - listitem [ref=f4e33]:
                - link "Job Titles" [ref=f4e34] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewJobTitleList
              - listitem [ref=f4e35]:
                - link "Pay Grades" [ref=f4e36] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewPayGrades
              - listitem [ref=f4e37]:
                - link "Employment Status" [ref=f4e38] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/employmentStatus
              - listitem [ref=f4e39]:
                - link "Job Categories" [ref=f4e40] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/jobCategory
              - listitem [ref=f4e41]:
                - link "Work Shifts" [ref=f4e42] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/workShift
          - listitem [ref=f4e43]:
            - link "Organization" [ref=f4e44] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e45]:
              - listitem [ref=f4e46]:
                - link "General Information" [ref=f4e47] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewOrganizationGeneralInformation
              - listitem [ref=f4e48]:
                - link "Locations" [ref=f4e49] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewLocations
              - listitem [ref=f4e50]:
                - link "Structure" [ref=f4e51] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewCompanyStructure
          - listitem [ref=f4e52]:
            - link "Qualifications" [ref=f4e53] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e54]:
              - listitem [ref=f4e55]:
                - link "Skills" [ref=f4e56] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewSkills
              - listitem [ref=f4e57]:
                - link "Education" [ref=f4e58] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewEducation
              - listitem [ref=f4e59]:
                - link "Licenses" [ref=f4e60] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewLicenses
              - listitem [ref=f4e61]:
                - link "Languages" [ref=f4e62] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewLanguages
              - listitem [ref=f4e63]:
                - link "Memberships" [ref=f4e64] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/membership
          - listitem [ref=f4e65]:
            - link "Nationalities" [ref=f4e66] [cursor=pointer]:
              - /url: /symfony/web/index.php/admin/nationality
          - listitem [ref=f4e67]:
            - link "Corporate Branding" [ref=f4e68] [cursor=pointer]:
              - /url: /symfony/web/index.php/admin/addTheme
          - listitem [ref=f4e69]:
            - link "Configuration" [ref=f4e70] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e71]:
              - listitem [ref=f4e72]:
                - link "Email Configuration" [ref=f4e73] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/listMailConfiguration
              - listitem [ref=f4e74]:
                - link "Email Subscriptions" [ref=f4e75] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewEmailNotification
              - listitem [ref=f4e76]:
                - link "Localization" [ref=f4e77] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/localization
              - listitem [ref=f4e78]:
                - link "Language Packages" [ref=f4e79] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/languagePackage
              - listitem [ref=f4e80]:
                - link "Modules" [ref=f4e81] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewModules
              - listitem [ref=f4e82]:
                - link "Social Media Authentication" [ref=f4e83] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/openIdProvider
              - listitem [ref=f4e84]:
                - link "Register OAuth Client" [ref=f4e85] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/registerOAuthClient
      - listitem [ref=f4e86]:
        - link "PIM" [ref=f4e87] [cursor=pointer]:
          - /url: /symfony/web/index.php/pim/viewPimModule
        - list [ref=f4e89]:
          - listitem [ref=f4e90]:
            - link "Configuration" [ref=f4e91] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e92]:
              - listitem [ref=f4e93]:
                - link "Optional Fields" [ref=f4e94] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/configurePim
              - listitem [ref=f4e95]:
                - link "Custom Fields" [ref=f4e96] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/listCustomFields
              - listitem [ref=f4e97]:
                - link "Data Import" [ref=f4e98] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/pimCsvImport
              - listitem [ref=f4e99]:
                - link "Reporting Methods" [ref=f4e100] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/viewReportingMethods
              - listitem [ref=f4e101]:
                - link "Termination Reasons" [ref=f4e102] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/viewTerminationReasons
          - listitem [ref=f4e103]:
            - link "Employee List" [ref=f4e104] [cursor=pointer]:
              - /url: /symfony/web/index.php/pim/viewEmployeeList/reset/1
          - listitem [ref=f4e105]:
            - link "Add Employee" [ref=f4e106] [cursor=pointer]:
              - /url: /symfony/web/index.php/pim/addEmployee
          - listitem [ref=f4e107]:
            - link "Reports" [ref=f4e108] [cursor=pointer]:
              - /url: /symfony/web/index.php/core/viewDefinedPredefinedReports/reportGroup/3/reportType/PIM_DEFINED
      - listitem [ref=f4e109]:
        - link "Leave" [ref=f4e110] [cursor=pointer]:
          - /url: /symfony/web/index.php/leave/viewLeaveModule
        - list [ref=f4e112]:
          - listitem [ref=f4e113]:
            - link "Apply" [ref=f4e114] [cursor=pointer]:
              - /url: /symfony/web/index.php/leave/applyLeave
          - listitem [ref=f4e115]:
            - link "My Leave" [ref=f4e116] [cursor=pointer]:
              - /url: /symfony/web/index.php/leave/viewMyLeaveList/reset/1
          - listitem [ref=f4e117]:
            - link "Entitlements" [ref=f4e118] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e119]:
              - listitem [ref=f4e120]:
                - link "Add Entitlements" [ref=f4e121] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/addLeaveEntitlement
              - listitem [ref=f4e122]:
                - link "Employee Entitlements" [ref=f4e123] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewLeaveEntitlements/reset/1
              - listitem [ref=f4e124]:
                - link "My Entitlements" [ref=f4e125] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewMyLeaveEntitlements/reset/1
          - listitem [ref=f4e126]:
            - link "Reports" [ref=f4e127] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e128]:
              - listitem [ref=f4e129]:
                - link "Leave Entitlements and Usage Report" [ref=f4e130] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewLeaveBalanceReport
              - listitem [ref=f4e131]:
                - link "My Leave Entitlements and Usage Report" [ref=f4e132] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewMyLeaveBalanceReport
          - listitem [ref=f4e133]:
            - link "Configure" [ref=f4e134] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e135]:
              - listitem [ref=f4e136]:
                - link "Leave Period" [ref=f4e137] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/defineLeavePeriod
              - listitem [ref=f4e138]:
                - link "Leave Types" [ref=f4e139] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/leaveTypeList
              - listitem [ref=f4e140]:
                - link "Work Week" [ref=f4e141] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/defineWorkWeek
              - listitem [ref=f4e142]:
                - link "Holidays" [ref=f4e143] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewHolidayList
          - listitem [ref=f4e144]:
            - link "Leave List" [ref=f4e145] [cursor=pointer]:
              - /url: /symfony/web/index.php/leave/viewLeaveList/reset/1
          - listitem [ref=f4e146]:
            - link "Assign Leave" [ref=f4e147] [cursor=pointer]:
              - /url: /symfony/web/index.php/leave/assignLeave
      - listitem [ref=f4e148]:
        - link "Time" [ref=f4e149] [cursor=pointer]:
          - /url: /symfony/web/index.php/time/viewTimeModule
        - list [ref=f4e151]:
          - listitem [ref=f4e152]:
            - link "Timesheets" [ref=f4e153] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e154]:
              - listitem [ref=f4e155]:
                - link "My Timesheets" [ref=f4e156] [cursor=pointer]:
                  - /url: /symfony/web/index.php/time/viewMyTimesheet
              - listitem [ref=f4e157]:
                - link "Employee Timesheets" [ref=f4e158] [cursor=pointer]:
                  - /url: /symfony/web/index.php/time/viewEmployeeTimesheet
          - listitem [ref=f4e159]:
            - link "Attendance" [ref=f4e160] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e161]:
              - listitem [ref=f4e162]:
                - link "My Records" [ref=f4e163] [cursor=pointer]:
                  - /url: /symfony/web/index.php/attendance/viewMyAttendanceRecord
              - listitem [ref=f4e164]:
                - link "Punch In/Out" [ref=f4e165] [cursor=pointer]:
                  - /url: /symfony/web/index.php/attendance/punchIn
              - listitem [ref=f4e166]:
                - link "Employee Records" [ref=f4e167] [cursor=pointer]:
                  - /url: /symfony/web/index.php/attendance/viewAttendanceRecord
              - listitem [ref=f4e168]:
                - link "Configuration" [ref=f4e169] [cursor=pointer]:
                  - /url: /symfony/web/index.php/attendance/configure
          - listitem [ref=f4e170]:
            - link "Reports" [ref=f4e171] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e172]:
              - listitem [ref=f4e173]:
                - link "Project Reports" [ref=f4e174] [cursor=pointer]:
                  - /url: /symfony/web/index.php/time/displayProjectReportCriteria?reportId=1
              - listitem [ref=f4e175]:
                - link "Employee Reports" [ref=f4e176] [cursor=pointer]:
                  - /url: /symfony/web/index.php/time/displayEmployeeReportCriteria?reportId=2
              - listitem [ref=f4e177]:
                - link "Attendance Summary" [ref=f4e178] [cursor=pointer]:
                  - /url: /symfony/web/index.php/time/displayAttendanceSummaryReportCriteria?reportId=4
          - listitem [ref=f4e179]:
            - link "Project Info" [ref=f4e180] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e181]:
              - listitem [ref=f4e182]:
                - link "Customers" [ref=f4e183] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewCustomers
              - listitem [ref=f4e184]:
                - link "Projects" [ref=f4e185] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewProjects
      - listitem [ref=f4e186]:
        - link "Recruitment" [ref=f4e187] [cursor=pointer]:
          - /url: /symfony/web/index.php/recruitment/viewRecruitmentModule
        - list [ref=f4e189]:
          - listitem [ref=f4e190]:
            - link "Candidates" [ref=f4e191] [cursor=pointer]:
              - /url: /symfony/web/index.php/recruitment/viewCandidates
          - listitem [ref=f4e192]:
            - link "Vacancies" [ref=f4e193] [cursor=pointer]:
              - /url: /symfony/web/index.php/recruitment/viewJobVacancy
      - listitem [ref=f4e194]:
        - link "My Info" [ref=f4e195] [cursor=pointer]:
          - /url: /symfony/web/index.php/pim/viewMyDetails
        - list [ref=f4e197]:
          - listitem
      - listitem [ref=f4e198]:
        - link "Performance" [ref=f4e199] [cursor=pointer]:
          - /url: "#"
        - list [ref=f4e201]:
          - listitem [ref=f4e202]:
            - link "Configure" [ref=f4e203] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e204]:
              - listitem [ref=f4e205]:
                - link "KPIs" [ref=f4e206] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/searchKpi
              - listitem [ref=f4e207]:
                - link "Trackers" [ref=f4e208] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/addPerformanceTracker
          - listitem [ref=f4e209]:
            - link "Manage Reviews" [ref=f4e210] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e211]:
              - listitem [ref=f4e212]:
                - link "Manage Reviews" [ref=f4e213] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/searchPerformancReview
              - listitem [ref=f4e214]:
                - link "My Reviews" [ref=f4e215] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/myPerformanceReview
              - listitem [ref=f4e216]:
                - link "Review List" [ref=f4e217] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/searchEvaluatePerformancReview
          - listitem [ref=f4e218]:
            - link "My Trackers" [ref=f4e219] [cursor=pointer]:
              - /url: /symfony/web/index.php/performance/viewMyPerformanceTrackerList
          - listitem [ref=f4e220]:
            - link "Employee Trackers" [ref=f4e221] [cursor=pointer]:
              - /url: /symfony/web/index.php/performance/viewEmployeePerformanceTrackerList
      - listitem [ref=f4e222]:
        - link "Dashboard" [ref=f4e223] [cursor=pointer]:
          - /url: /symfony/web/index.php/dashboard
        - list [ref=f4e225]:
          - listitem
      - listitem [ref=f4e226]:
        - link "Directory" [ref=f4e227] [cursor=pointer]:
          - /url: /symfony/web/index.php/directory/viewDirectory/reset/1
        - list [ref=f4e229]:
          - listitem
      - listitem [ref=f4e230]:
        - link "Maintenance" [ref=f4e231] [cursor=pointer]:
          - /url: /symfony/web/index.php/maintenance/purgeEmployee
        - list [ref=f4e233]:
          - listitem [ref=f4e234]:
            - link "Purge Records" [ref=f4e235] [cursor=pointer]:
              - /url: "#"
            - list [ref=f4e236]:
              - listitem [ref=f4e237]:
                - link "Employee Records" [ref=f4e238] [cursor=pointer]:
                  - /url: /symfony/web/index.php/maintenance/purgeEmployee
              - listitem [ref=f4e239]:
                - link "Candidate Records" [ref=f4e240] [cursor=pointer]:
                  - /url: /symfony/web/index.php/maintenance/purgeCandidateData
          - listitem [ref=f4e241]:
            - link "Access Records" [ref=f4e242] [cursor=pointer]:
              - /url: /symfony/web/index.php/maintenance/accessEmployeeData
      - listitem [ref=f4e243]:
        - link "Buzz" [ref=f4e244] [cursor=pointer]:
          - /url: /symfony/web/index.php/buzz/viewBuzz
        - list [ref=f4e246]:
          - listitem
    - generic [ref=f4e247]:
      - generic [ref=f4e248]:
        - heading "System Users" [level=1] [ref=f4e250]
        - group [ref=f4e253]:
          - list [ref=f4e254]:
            - listitem [ref=f4e255]:
              - generic [ref=f4e256]: Username
              - textbox "Username" [ref=f4e257]
            - listitem [ref=f4e258]:
              - generic [ref=f4e259]: User Role
              - combobox "User Role" [ref=f4e260]:
                - option "All" [selected]
                - option "Admin"
                - option "ESS"
            - listitem [ref=f4e261]:
              - generic [ref=f4e262]: Employee Name
              - textbox [ref=f4e263]: Type for hints...
            - listitem [ref=f4e264]:
              - generic [ref=f4e265]: Status
              - combobox "Status" [ref=f4e266]:
                - option "All" [selected]
                - option "Enabled"
                - option "Disabled"
          - paragraph [ref=f4e267]:
            - button "Search" [ref=f4e268]
            - button "Reset" [ref=f4e269]
        - link ">" [ref=f4e270] [cursor=pointer]:
          - /url: "#"
      - generic [ref=f4e274]:
        - generic [ref=f4e275]:
          - button "Add" [ref=f4e276]
          - button "Delete" [disabled] [ref=f4e277]
        - generic [ref=f4e278]: Successfully Saved
        - table [ref=f4e282]:
          - rowgroup [ref=f4e283]:
            - row [ref=f4e284]:
              - columnheader [ref=f4e285]:
                - checkbox [ref=f4e286]
              - columnheader "Username" [ref=f4e287] [cursor=pointer]:
                - link "Username" [ref=f4e288]:
                  - /url: "?sortField=user_name&sortOrder=ASC"
              - columnheader "User Role" [ref=f4e289] [cursor=pointer]:
                - link "User Role" [ref=f4e290]:
                  - /url: "?sortField=display_name&sortOrder=ASC"
              - columnheader "Employee Name" [ref=f4e291] [cursor=pointer]:
                - link "Employee Name" [ref=f4e292]:
                  - /url: "?sortField=u.Employee.emp_firstname&sortOrder=ASC"
              - columnheader "Status" [ref=f4e293] [cursor=pointer]:
                - link "Status" [ref=f4e294]:
                  - /url: "?sortField=status&sortOrder=ASC"
          - rowgroup [ref=f4e295]:
            - row [ref=f4e296]:
              - cell [ref=f4e297]:
                - checkbox [ref=f4e298]
              - cell [ref=f4e299]:
                - link "aditya" [ref=f4e300] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=41
              - cell "Admin" [ref=f4e301]
              - cell "Aditya Kompella" [ref=f4e302]
              - cell "Enabled" [ref=f4e303]
            - row [ref=f4e304]:
              - cell [ref=f4e305]
              - cell [ref=f4e306]:
                - link "Admin" [ref=f4e307] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=1
              - cell "Admin" [ref=f4e308]
              - cell "Ramana Reddy" [ref=f4e309]
              - cell "Enabled" [ref=f4e310]
            - row [ref=f4e311]:
              - cell [ref=f4e312]:
                - checkbox [ref=f4e313]
              - cell [ref=f4e314]:
                - link "Akhila_yadav23" [ref=f4e315] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=33
              - cell "Admin" [ref=f4e316]
              - cell "Akhila yadav" [ref=f4e317]
              - cell "Enabled" [ref=f4e318]
            - row [ref=f4e319]:
              - cell [ref=f4e320]:
                - checkbox [ref=f4e321]
              - cell [ref=f4e322]:
                - link "Akhilesh1" [ref=f4e323] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=26
              - cell "ESS" [ref=f4e324]
              - cell "AEFHA WLKKA" [ref=f4e325]
              - cell "Enabled" [ref=f4e326]
            - row [ref=f4e327]:
              - cell [ref=f4e328]:
                - checkbox [ref=f4e329]
              - cell [ref=f4e330]:
                - link "akihila_yad233" [ref=f4e331] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=32
              - cell "Admin" [ref=f4e332]
              - cell "Akhila yadav" [ref=f4e333]
              - cell "Enabled" [ref=f4e334]
            - row [ref=f4e335]:
              - cell [ref=f4e336]:
                - checkbox [ref=f4e337]
              - cell [ref=f4e338]:
                - link "Anirudh" [ref=f4e339] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=51
              - cell "ESS" [ref=f4e340]
              - cell "Ani rudh" [ref=f4e341]
              - cell "Enabled" [ref=f4e342]
            - row [ref=f4e343]:
              - cell [ref=f4e344]:
                - checkbox [ref=f4e345]
              - cell [ref=f4e346]:
                - link "Annapurna" [ref=f4e347] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=31
              - cell "ESS" [ref=f4e348]
              - cell "Annapurna Badiger" [ref=f4e349]
              - cell "Enabled" [ref=f4e350]
            - row [ref=f4e351]:
              - cell [ref=f4e352]:
                - checkbox [ref=f4e353]
              - cell [ref=f4e354]:
                - link "Geetap" [ref=f4e355] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=36
              - cell "ESS" [ref=f4e356]
              - cell "Geeta S Par" [ref=f4e357]
              - cell "Enabled" [ref=f4e358]
            - row [ref=f4e359]:
              - cell [ref=f4e360]:
                - checkbox [ref=f4e361]
              - cell [ref=f4e362]:
                - link "Geetapa" [ref=f4e363] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=40
              - cell "ESS" [ref=f4e364]
              - cell "GeetaPard S Par" [ref=f4e365]
              - cell "Enabled" [ref=f4e366]
            - row [ref=f4e367]:
              - cell [ref=f4e368]:
                - checkbox [ref=f4e369]
              - cell [ref=f4e370]:
                - link "Jayalaxmi" [ref=f4e371] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=14
              - cell "ESS" [ref=f4e372]
              - cell "QA Demo Orange" [ref=f4e373]
              - cell "Enabled" [ref=f4e374]
            - row [ref=f4e375]:
              - cell [ref=f4e376]:
                - checkbox [ref=f4e377]
              - cell [ref=f4e378]:
                - link "Jayalaxmi1" [ref=f4e379] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=15
              - cell "ESS" [ref=f4e380]
              - cell "QA Demo Orange" [ref=f4e381]
              - cell "Enabled" [ref=f4e382]
            - row [ref=f4e383]:
              - cell [ref=f4e384]:
                - checkbox [ref=f4e385]
              - cell [ref=f4e386]:
                - link "Jayalaxmi123" [ref=f4e387] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=17
              - cell "ESS" [ref=f4e388]
              - cell "QA Demo Orange" [ref=f4e389]
              - cell "Enabled" [ref=f4e390]
            - row [ref=f4e391]:
              - cell [ref=f4e392]:
                - checkbox [ref=f4e393]
              - cell [ref=f4e394]:
                - link "Jayalaxmi1234" [ref=f4e395] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=18
              - cell "ESS" [ref=f4e396]
              - cell "QA Demo Orange" [ref=f4e397]
              - cell "Enabled" [ref=f4e398]
            - row [ref=f4e399]:
              - cell [ref=f4e400]:
                - checkbox [ref=f4e401]
              - cell [ref=f4e402]:
                - link "Jayalaxmi12345" [ref=f4e403] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=19
              - cell "ESS" [ref=f4e404]
              - cell "QA Demo Orange" [ref=f4e405]
              - cell "Enabled" [ref=f4e406]
            - row [ref=f4e407]:
              - cell [ref=f4e408]:
                - checkbox [ref=f4e409]
              - cell [ref=f4e410]:
                - link "Jayalaxmi12345u" [ref=f4e411] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=20
              - cell "ESS" [ref=f4e412]
              - cell "QA Demo Orange" [ref=f4e413]
              - cell "Enabled" [ref=f4e414]
            - row [ref=f4e415]:
              - cell [ref=f4e416]:
                - checkbox [ref=f4e417]
              - cell [ref=f4e418]:
                - link "John123" [ref=f4e419] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=21
              - cell "Admin" [ref=f4e420]
              - cell "John Demo" [ref=f4e421]
              - cell "Enabled" [ref=f4e422]
            - row [ref=f4e423]:
              - cell [ref=f4e424]:
                - checkbox [ref=f4e425]
              - cell [ref=f4e426]:
                - link "JohnDoe0787" [ref=f4e427] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=55
              - cell "ESS" [ref=f4e428]
              - cell "John David Doe" [ref=f4e429]
              - cell "Enabled" [ref=f4e430]
            - row [ref=f4e431]:
              - cell [ref=f4e432]:
                - checkbox [ref=f4e433]
              - cell [ref=f4e434]:
                - link "JohnDoe0788" [ref=f4e435] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=56
              - cell "ESS" [ref=f4e436]
              - cell "John David Doe" [ref=f4e437]
              - cell "Enabled" [ref=f4e438]
            - row [ref=f4e439]:
              - cell [ref=f4e440]:
                - checkbox [ref=f4e441]
              - cell [ref=f4e442]:
                - link "JRNTR" [ref=f4e443] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=24
              - cell "ESS" [ref=f4e444]
              - cell "Aakriti Salve" [ref=f4e445]
              - cell "Enabled" [ref=f4e446]
            - row [ref=f4e447]:
              - cell [ref=f4e448]:
                - checkbox [ref=f4e449]
              - cell [ref=f4e450]:
                - link "karthiv" [ref=f4e451] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=53
              - cell "Admin" [ref=f4e452]
              - cell "Abc1 selenium playwright1" [ref=f4e453]
              - cell "Enabled" [ref=f4e454]
            - row [ref=f4e455]:
              - cell [ref=f4e456]:
                - checkbox [ref=f4e457]
              - cell [ref=f4e458]:
                - link "karthivb" [ref=f4e459] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=54
              - cell "Admin" [ref=f4e460]
              - cell "karthi v" [ref=f4e461]
              - cell "Enabled" [ref=f4e462]
            - row [ref=f4e463]:
              - cell [ref=f4e464]:
                - checkbox [ref=f4e465]
              - cell [ref=f4e466]:
                - link "Mukul" [ref=f4e467] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=50
              - cell "ESS" [ref=f4e468]
              - cell "MBR Reddy" [ref=f4e469]
              - cell "Enabled" [ref=f4e470]
            - row [ref=f4e471]:
              - cell [ref=f4e472]:
                - checkbox [ref=f4e473]
              - cell [ref=f4e474]:
                - link "PimTest33087970" [ref=f4e475] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=57
              - cell "ESS" [ref=f4e476]
              - cell "PIM Automation Test" [ref=f4e477]
              - cell "Enabled" [ref=f4e478]
            - row [ref=f4e479]:
              - cell [ref=f4e480]:
                - checkbox [ref=f4e481]
              - cell [ref=f4e482]:
                - link "PimTest55851418" [ref=f4e483] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=61
              - cell "ESS" [ref=f4e484]
              - cell "PIM Automation Test" [ref=f4e485]
              - cell "Enabled" [ref=f4e486]
            - row [ref=f4e487]:
              - cell [ref=f4e488]:
                - checkbox [ref=f4e489]
              - cell [ref=f4e490]:
                - link "PimTest56795405" [ref=f4e491] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=58
              - cell "ESS" [ref=f4e492]
              - cell "PIM Automation Test" [ref=f4e493]
              - cell "Enabled" [ref=f4e494]
            - row [ref=f4e495]:
              - cell [ref=f4e496]:
                - checkbox [ref=f4e497]
              - cell [ref=f4e498]:
                - link "PimTest78875068" [ref=f4e499] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=62
              - cell "ESS" [ref=f4e500]
              - cell "PIM Automation Test" [ref=f4e501]
              - cell "Enabled" [ref=f4e502]
            - row [ref=f4e503]:
              - cell [ref=f4e504]:
                - checkbox [ref=f4e505]
              - cell [ref=f4e506]:
                - link "PimTest83988833" [ref=f4e507] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=59
              - cell "ESS" [ref=f4e508]
              - cell "PIM Automation Test" [ref=f4e509]
              - cell "Enabled" [ref=f4e510]
            - row [ref=f4e511]:
              - cell [ref=f4e512]:
                - checkbox [ref=f4e513]
              - cell [ref=f4e514]:
                - link "PimTest91355482" [ref=f4e515] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=60
              - cell "ESS" [ref=f4e516]
              - cell "PIM Automation Test" [ref=f4e517]
              - cell "Enabled" [ref=f4e518]
            - row [ref=f4e519]:
              - cell [ref=f4e520]:
                - checkbox [ref=f4e521]
              - cell [ref=f4e522]:
                - link "Poorna" [ref=f4e523] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=22
              - cell "ESS" [ref=f4e524]
              - cell "poorna Demo" [ref=f4e525]
              - cell "Enabled" [ref=f4e526]
            - row [ref=f4e527]:
              - cell [ref=f4e528]:
                - checkbox [ref=f4e529]
              - cell [ref=f4e530]:
                - link "pwuser458911" [ref=f4e531] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=63
              - cell "ESS" [ref=f4e532]
              - cell "Alex Fixture Test" [ref=f4e533]
              - cell "Enabled" [ref=f4e534]
            - row [ref=f4e535]:
              - cell [ref=f4e536]:
                - checkbox [ref=f4e537]
              - cell [ref=f4e538]:
                - link "qa-playwright-ess-one-1793684970752-0" [ref=f4e539] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=11
              - cell "ESS" [ref=f4e540]
              - cell "Playwright17936849707520 Ava EmployeeOne" [ref=f4e541]
              - cell "Enabled" [ref=f4e542]
            - row [ref=f4e543]:
              - cell [ref=f4e544]:
                - checkbox [ref=f4e545]
              - cell [ref=f4e546]:
                - link "qa-playwright-ess-one-1793685063664-0" [ref=f4e547] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=12
              - cell "ESS" [ref=f4e548]
              - cell "Playwright17936850636640 Ava EmployeeOne" [ref=f4e549]
              - cell "Enabled" [ref=f4e550]
            - row [ref=f4e551]:
              - cell [ref=f4e552]:
                - checkbox [ref=f4e553]
              - cell [ref=f4e554]:
                - link "qa-playwright-ess-two-1793685063664-1" [ref=f4e555] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=13
              - cell "ESS" [ref=f4e556]
              - cell "Playwright17936850636641 Noah EmployeeTwo" [ref=f4e557]
              - cell "Enabled" [ref=f4e558]
            - row [ref=f4e559]:
              - cell [ref=f4e560]:
                - checkbox [ref=f4e561]
              - cell [ref=f4e562]:
                - link "qa.orange.20261031" [ref=f4e563] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=2
              - cell "ESS" [ref=f4e564]
              - cell "QA Demo Orange" [ref=f4e565]
              - cell "Enabled" [ref=f4e566]
            - row [ref=f4e567]:
              - cell [ref=f4e568]:
                - checkbox [ref=f4e569]
              - cell [ref=f4e570]:
                - link "qa.playwright.sample.user" [ref=f4e571] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=10
              - cell "ESS" [ref=f4e572]
              - cell "QA Playwright Sample" [ref=f4e573]
              - cell "Enabled" [ref=f4e574]
            - row [ref=f4e575]:
              - cell [ref=f4e576]:
                - checkbox [ref=f4e577]
              - cell [ref=f4e578]:
                - link "qa_ess_nina_1793417354387_a26b5f1f" [ref=f4e579] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=7
              - cell "ESS" [ref=f4e580]
              - cell "Nina1793417354387_a26b5f1f Automation" [ref=f4e581]
              - cell "Enabled" [ref=f4e582]
            - row [ref=f4e583]:
              - cell [ref=f4e584]:
                - checkbox [ref=f4e585]
              - cell [ref=f4e586]:
                - link "qa_ess_omar_1793417295458" [ref=f4e587] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=6
              - cell "ESS" [ref=f4e588]
              - cell "Omar1793417295458 Automation" [ref=f4e589]
              - cell "Enabled" [ref=f4e590]
            - row [ref=f4e591]:
              - cell [ref=f4e592]:
                - checkbox [ref=f4e593]
              - cell [ref=f4e594]:
                - link "qa_ess_omar_1793417354387_a26b5f1f" [ref=f4e595] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=8
              - cell "ESS" [ref=f4e596]
              - cell "Omar1793417354387_a26b5f1f Automation" [ref=f4e597]
              - cell "Enabled" [ref=f4e598]
            - row [ref=f4e599]:
              - cell [ref=f4e600]:
                - checkbox [ref=f4e601]
              - cell [ref=f4e602]:
                - link "rahul" [ref=f4e603] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=52
              - cell "ESS" [ref=f4e604]
              - cell "Rahul Tupte" [ref=f4e605]
              - cell "Enabled" [ref=f4e606]
            - row [ref=f4e607]:
              - cell [ref=f4e608]:
                - checkbox [ref=f4e609]
              - cell [ref=f4e610]:
                - link "Rekha" [ref=f4e611] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=27
              - cell "ESS" [ref=f4e612]
              - cell "Chandra Rekha" [ref=f4e613]
              - cell "Enabled" [ref=f4e614]
            - row [ref=f4e615]:
              - cell [ref=f4e616]:
                - checkbox [ref=f4e617]
              - cell [ref=f4e618]:
                - link "Richards" [ref=f4e619] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=9
              - cell "ESS" [ref=f4e620]
              - cell "Richards Demo" [ref=f4e621]
              - cell "Enabled" [ref=f4e622]
            - row [ref=f4e623]:
              - cell [ref=f4e624]:
                - checkbox [ref=f4e625]
              - cell [ref=f4e626]:
                - link "Sandeep" [ref=f4e627] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=39
              - cell "ESS" [ref=f4e628]
              - cell "sandeep M" [ref=f4e629]
              - cell "Enabled" [ref=f4e630]
            - row [ref=f4e631]:
              - cell [ref=f4e632]:
                - checkbox [ref=f4e633]
              - cell [ref=f4e634]:
                - link "satishvk" [ref=f4e635] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=38
              - cell "ESS" [ref=f4e636]
              - cell "SATISH KUMBHOJKAR" [ref=f4e637]
              - cell "Enabled" [ref=f4e638]
            - row [ref=f4e639]:
              - cell [ref=f4e640]:
                - checkbox [ref=f4e641]
              - cell [ref=f4e642]:
                - link "Shivam" [ref=f4e643] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=49
              - cell "Admin" [ref=f4e644]
              - cell "Shivam Todankar" [ref=f4e645]
              - cell "Enabled" [ref=f4e646]
            - row [ref=f4e647]:
              - cell [ref=f4e648]:
                - checkbox [ref=f4e649]
              - cell [ref=f4e650]:
                - link "Sirija" [ref=f4e651] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=25
              - cell "ESS" [ref=f4e652]
              - cell "Siri Nagoti" [ref=f4e653]
              - cell "Enabled" [ref=f4e654]
            - row [ref=f4e655]:
              - cell [ref=f4e656]:
                - checkbox [ref=f4e657]
              - cell [ref=f4e658]:
                - link "ss333" [ref=f4e659] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/saveSystemUser?userId=37
              - cell "ESS" [ref=f4e660]
              - cell "ee ss" [ref=f4e661]
              - cell "Enabled" [ref=f4e662]
  - generic [ref=f4e663]:
    - text: OrangeHRM 4.10.1 © 2005 - 2026
    - link "OrangeHRM, Inc" [ref=f4e664] [cursor=pointer]:
      - /url: http://www.orangehrm.com/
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
  22 |     readonly resultsTable: Locator;
  23 | 
  24 |     constructor(page: Page) {
  25 |         this.page = page;
  26 |         this.addButton = page.locator('#btnAdd');
  27 |         this.addUserHeading = page.getByRole('heading', { name: 'Add User' });
  28 |         this.userRole = page.locator('#systemUser_userType');
  29 |         this.employeeName = page.locator('#systemUser_employeeName_empName');
  30 |         this.username = page.locator('#systemUser_userName');
  31 |         this.status = page.locator('#systemUser_status');
  32 |         this.password = page.locator('#systemUser_password');
  33 |         this.confirmPassword = page.locator('#systemUser_confirmPassword');
  34 |         this.saveButton = page.locator('#btnSave');
  35 |         this.resultsTable = page.locator('#resultTable');
  36 |     }
  37 | 
  38 |     async open(baseUrl: string): Promise<void> {
  39 |         await this.page.goto(`${baseUrl}/symfony/web/index.php/admin/viewSystemUsers/reset/1`);
  40 |         await expect(this.page.getByRole('heading', { name: 'System Users' })).toBeVisible();
  41 |         await this.addButton.click();
  42 |         await expect(this.addUserHeading).toBeVisible();
  43 |     }
  44 | 
  45 |     async addUser(user: SystemUserData): Promise<void> {
  46 |         await this.userRole.selectOption({ label: user.role });
  47 |         await this.employeeName.fill(user.employeeName.slice(0, 1));
  48 |         await this.employeeName.pressSequentially(user.employeeName.slice(1));
  49 | 
  50 |         const employeeSuggestion = this.page
  51 |             .locator('.ac_results li')
  52 |             .filter({ hasText: user.employeeName })
  53 |             .first();
  54 |         await expect(employeeSuggestion).toBeVisible();
  55 |         await employeeSuggestion.click();
  56 | 
  57 |         await this.username.fill(user.username);
  58 |         await this.status.selectOption({ label: user.status });
  59 |         await this.password.fill(user.password);
  60 |         await this.confirmPassword.fill(user.password);
  61 |         await this.saveButton.click();
  62 |     }
  63 | 
  64 |     async expectUserAdded(baseUrl: string, user: SystemUserData): Promise<void> {
> 65 |         await this.page.goto(`${baseUrl}/symfony/web/index.php/admin/viewSystemUsers/reset/1`);
     |                         ^ Error: page.goto: net::ERR_ABORTED at http://orangehrm.qedgetech.com/symfony/web/index.php/admin/viewSystemUsers/reset/1
  66 |         const usernameSearch = this.page.locator('#searchSystemUser_userName');
  67 |         await usernameSearch.fill(user.username);
  68 |         await this.page.locator('#searchBtn').click();
  69 | 
  70 |         const row = this.resultsTable.getByRole('row').filter({ hasText: user.username });
  71 |         await expect(row).toHaveCount(1);
  72 |         await expect(row).toContainText(user.role);
  73 |         await expect(row).toContainText(user.employeeName);
  74 |         await expect(row).toContainText(user.status);
  75 |     }
  76 | }
  77 | 
```