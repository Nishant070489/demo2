# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Demo\AdminHRM2Test.spec.ts >> AdminHRM_222 >> TC-04 | DELETE USER
- Location: tests\Demo\AdminHRM2Test.spec.ts:54:18

# Error details

```
TypeError: Cannot read properties of undefined (reading 'enterUserNameToSearchUserInAdminPanel_DELETE')
```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - generic:
    - complementary [ref=f1e4]:
      - navigation "Sidepanel" [ref=f1e5]:
        - generic [ref=f1e6]:
          - link [ref=f1e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=f1e9]
          - text: 
        - generic [ref=f1e10]:
          - generic [ref=f1e11]:
            - generic [ref=f1e12]:
              - textbox "Search" [ref=f1e15]
              - button "" [ref=f1e16] [cursor=pointer]
            - separator [ref=f1e18]
          - list [ref=f1e19]:
            - listitem [ref=f1e20]:
              - link "Admin" [ref=f1e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
            - listitem [ref=f1e25]:
              - link "PIM" [ref=f1e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
            - listitem [ref=f1e41]:
              - link "Leave" [ref=f1e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
            - listitem [ref=f1e46]:
              - link "Time" [ref=f1e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
            - listitem [ref=f1e54]:
              - link "Recruitment" [ref=f1e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
            - listitem [ref=f1e62]:
              - link "My Info" [ref=f1e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
            - listitem [ref=f1e70]:
              - link "Performance" [ref=f1e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
            - listitem [ref=f1e80]:
              - link "Dashboard" [ref=f1e81] [cursor=pointer]:
                - /url: /web/index.php/dashboard/index
            - listitem [ref=f1e85]:
              - link "Directory" [ref=f1e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
            - listitem [ref=f1e90]:
              - link "Maintenance" [ref=f1e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
            - listitem [ref=f1e96]:
              - link "Claim" [ref=f1e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
            - listitem [ref=f1e105]:
              - link "Buzz" [ref=f1e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
    - banner [ref=f1e110]:
      - generic [ref=f1e111]:
        - generic [ref=f1e112]:
          - text: 
          - heading "Dashboard" [level=6] [ref=f1e114]
        - link [ref=f1e116]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=f1e117] [cursor=pointer]
        - list [ref=f1e123]:
          - listitem [ref=f1e124]:
            - generic [ref=f1e125] [cursor=pointer]:
              - img "profile picture" [ref=f1e126]
              - paragraph [ref=f1e127]: manda user
              - generic [ref=f1e128]: 
      - navigation "Topbar Menu" [ref=f1e130]:
        - list [ref=f1e131]:
          - button "" [ref=f1e133] [cursor=pointer]
  - generic [ref=f1e135]:
    - generic [ref=f1e137]:
      - generic [ref=f1e139]:
        - generic [ref=f1e141]:
          - generic [ref=f1e142]: 
          - paragraph [ref=f1e143]: Time at Work
        - separator [ref=f1e144]
        - generic [ref=f1e146]:
          - generic [ref=f1e147]:
            - img "profile picture" [ref=f1e149]
            - generic [ref=f1e150]:
              - paragraph [ref=f1e151]: Punched Out
              - paragraph [ref=f1e152]: "Punched Out: Today at 07:33 AM (GMT -7)"
          - generic [ref=f1e153]:
            - generic [ref=f1e154]: 0h 18m Today
            - button "" [ref=f1e155] [cursor=pointer]
          - separator [ref=f1e157]
          - generic [ref=f1e158]:
            - generic [ref=f1e159]:
              - paragraph [ref=f1e160]: This Week
              - paragraph [ref=f1e161]: Aug 03 - Aug 09
            - generic [ref=f1e162]:
              - generic [ref=f1e163]: 
              - paragraph [ref=f1e164]: 0h 18m
      - generic [ref=f1e168]:
        - generic [ref=f1e170]:
          - generic [ref=f1e171]: 
          - paragraph [ref=f1e172]: My Actions
        - separator [ref=f1e173]
        - generic [ref=f1e175]:
          - generic [ref=f1e176]:
            - button [ref=f1e177] [cursor=pointer]
            - paragraph [ref=f1e183] [cursor=pointer]: (1) Pending Self Review
          - generic [ref=f1e184]:
            - button [ref=f1e185] [cursor=pointer]
            - paragraph [ref=f1e194] [cursor=pointer]: (1) Candidate to Interview
      - generic [ref=f1e196]:
        - generic [ref=f1e198]:
          - generic [ref=f1e199]: 
          - paragraph [ref=f1e200]: Quick Launch
        - separator [ref=f1e201]
        - generic [ref=f1e203]:
          - generic [ref=f1e204]:
            - button "Assign Leave" [ref=f1e205] [cursor=pointer]
            - generic "Assign Leave" [ref=f1e208]:
              - paragraph [ref=f1e209]: Assign Leave
          - generic [ref=f1e210]:
            - button "Leave List" [ref=f1e211] [cursor=pointer]
            - generic "Leave List" [ref=f1e218]:
              - paragraph [ref=f1e219]: Leave List
          - generic [ref=f1e220]:
            - button "Timesheets" [ref=f1e221] [cursor=pointer]
            - generic "Timesheets" [ref=f1e227]:
              - paragraph [ref=f1e228]: Timesheets
          - generic [ref=f1e229]:
            - button "Apply Leave" [ref=f1e230] [cursor=pointer]
            - generic "Apply Leave" [ref=f1e233]:
              - paragraph [ref=f1e234]: Apply Leave
          - generic [ref=f1e235]:
            - button "My Leave" [ref=f1e236] [cursor=pointer]
            - generic "My Leave" [ref=f1e241]:
              - paragraph [ref=f1e242]: My Leave
          - generic [ref=f1e243]:
            - button "My Timesheet" [ref=f1e244] [cursor=pointer]
            - generic "My Timesheet" [ref=f1e247]:
              - paragraph [ref=f1e248]: My Timesheet
      - generic [ref=f1e250]:
        - generic [ref=f1e252]:
          - generic [ref=f1e253]: 
          - paragraph [ref=f1e254]: Buzz Latest Posts
        - separator [ref=f1e255]
        - generic [ref=f1e257]:
          - generic [ref=f1e258]:
            - generic [ref=f1e259] [cursor=pointer]:
              - img "profile picture" [ref=f1e261]
              - generic [ref=f1e262]:
                - paragraph [ref=f1e263]: manda akhil user
                - paragraph [ref=f1e264]: 2026-04-08 09:23 PM
            - separator [ref=f1e265]
            - paragraph [ref=f1e266]: Automated test buzz post content
          - generic [ref=f1e267]:
            - generic [ref=f1e268] [cursor=pointer]:
              - img "profile picture" [ref=f1e270]
              - generic [ref=f1e271]:
                - paragraph [ref=f1e272]: manda akhil user
                - paragraph [ref=f1e273]: 2020-08-10 10:38 AM
            - separator [ref=f1e274]
            - paragraph [ref=f1e275]: "Hi All; Linda has been blessed with a baby boy! Linda: With love, we welcome your dear new baby to this world. Congratulations!"
          - generic [ref=f1e276]:
            - generic [ref=f1e277] [cursor=pointer]:
              - img "profile picture" [ref=f1e279]
              - generic [ref=f1e280]:
                - paragraph [ref=f1e281]: Sania Shaheen
                - paragraph [ref=f1e282]: 2020-08-10 10:38 AM
            - separator [ref=f1e283]
            - paragraph [ref=f1e284]: "World Championship: What makes the perfect snooker player? Mark Selby: Robertson has one of the best techniques in the game. It is very, very straight and he fully commits to every single shot he plays. John Higgins: Every shot is repetitive. He always keeps the same technique and cues through the ball bang straight. Barry Hawkins: Robertson is textbook with his grip and has a ramrod solid cue action, delivering it in a straight line. Honourable mentions: Shaun Murphy, Ding Junhui, Jack Lisowski."
          - generic [ref=f1e285]:
            - generic [ref=f1e286] [cursor=pointer]:
              - img "profile picture" [ref=f1e288]
              - generic [ref=f1e289]:
                - paragraph [ref=f1e290]: Rebecca Harmony
                - paragraph [ref=f1e291]: 2020-08-10 10:34 AM
            - separator [ref=f1e292]
            - paragraph [ref=f1e293]: Throwback Thursdays!!
          - generic [ref=f1e295]:
            - generic [ref=f1e296] [cursor=pointer]:
              - img "profile picture" [ref=f1e298]
              - generic [ref=f1e299]:
                - paragraph [ref=f1e300]: Russel Hamilton
                - paragraph [ref=f1e301]: 2020-08-10 10:33 AM
            - separator [ref=f1e302]
            - paragraph [ref=f1e303]: Live SIMPLY Dream BIG Be GREATFULL Give LOVE Laugh LOT.......
      - generic [ref=f1e305]:
        - generic [ref=f1e306]:
          - paragraph [ref=f1e311]: Employees on Leave Today
          - generic [ref=f1e312] [cursor=pointer]: 
        - separator [ref=f1e313]
        - generic [ref=f1e315]:
          - img "No Content" [ref=f1e316]
          - paragraph [ref=f1e317]: No Employees are on Leave Today
      - generic [ref=f1e319]:
        - generic [ref=f1e321]:
          - generic [ref=f1e322]: 
          - paragraph [ref=f1e323]: Employee Distribution by Sub Unit
        - separator [ref=f1e324]
        - list [ref=f1e329]:
          - listitem [ref=f1e330] [cursor=pointer]:
            - generic "Engineering" [ref=f1e332]
          - listitem [ref=f1e333] [cursor=pointer]:
            - generic "Human Resources" [ref=f1e335]
          - listitem [ref=f1e336] [cursor=pointer]:
            - generic "Administration" [ref=f1e338]
          - listitem [ref=f1e339] [cursor=pointer]:
            - generic "Client Services" [ref=f1e341]
          - listitem [ref=f1e342] [cursor=pointer]:
            - generic "Unassigned" [ref=f1e344]
      - generic [ref=f1e346]:
        - generic [ref=f1e348]:
          - generic [ref=f1e349]: 
          - paragraph [ref=f1e350]: Employee Distribution by Location
        - separator [ref=f1e351]
        - list [ref=f1e356]:
          - listitem [ref=f1e357] [cursor=pointer]:
            - generic "Texas R&D" [ref=f1e359]
          - listitem [ref=f1e360] [cursor=pointer]:
            - generic "New York Sales Office" [ref=f1e362]
          - listitem [ref=f1e363] [cursor=pointer]:
            - generic "Unassigned" [ref=f1e365]
    - generic [ref=f1e366]:
      - paragraph [ref=f1e367]: OrangeHRM OS 5.9
      - paragraph [ref=f1e368]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=f1e369] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
```

# Test source

```ts
  1  | import {test , expect , Locator } from "@playwright/test";
  2  | import { Test_Configu, UserDetails } from "../Config/test-config";
  3  | import { BaseSetup } from "../Base/BaseSetup";
  4  | import { LeftPanelPage } from "../Pages/LeftPanelPage";
  5  | //import { ProductUtils } from "../Utils/ProductUtils";
  6  | // import { feature, story, severity, label, step } from 'allure-js-commons';
  7  | import { AdminPage2 } from "../Pages/AdminPage2";
  8  | 
  9  | 
  10 | class AdminHRM2Test extends BaseSetup
  11 | {
  12 |     override defineTests(): void {
  13 |         
  14 |         
  15 |         test.describe.serial('AdminHRM_222',()=>{
  16 |             
  17 |             let adminPanel:AdminPage2;
  18 |             let leftPanel:LeftPanelPage;
  19 | 
  20 |                 test('TC-01 | ADD USER',async({})=>{
  21 | 
  22 |                 // await feature('User Management');
  23 |                 // await story('Add User');
  24 |                 // await severity('critical');
  25 | 
  26 |                 leftPanel = new LeftPanelPage(this.page);
  27 |                 await leftPanel.clickOnAdmin();
  28 |                 
  29 |                 adminPanel = new AdminPage2(this.page);
  30 |                 await adminPanel.validatePageVisibility('Admin');
  31 |                 await adminPanel.clickOnAddButton();
  32 |                 await adminPanel.validatePageVisibility('Add User');
  33 |                 await adminPanel.selectUserRoleInAdminPanel_ADD();
  34 |                 await adminPanel.selectEmployeeNameInAdminPanel_ADD();
  35 |                 await adminPanel.selectStatusInAdminPanel_ADD();
  36 |                 await adminPanel.enterUserNameInAdminPanel_ADD();
  37 |                 await adminPanel.enterPasswordInAdmin_ADD();
  38 |                 await adminPanel.enterConfirmPasswordInAdminPanel_ADD();
  39 |                 await adminPanel.clickOnSaveButtonInAdminPanel_ADD();
  40 |                 await adminPanel.validatePageVisibility('System Users');
  41 |             })
  42 |             test('TC-02 | SEARCH USER',async({})=>{
  43 |                 await adminPanel.enterUserNameToSearchUserInAdminPanel_SEARCH();
  44 |                 await adminPanel.clickOnSearchButtonToSearchUserInAdminPanel_SEARCH();
  45 |                 await adminPanel.validateUserVisibility(UserDetails.usernameIn_ADD);
  46 |             })
  47 |             test('TC-03 | UPDATE USER',async({})=>{
  48 |                 await adminPanel.clickOnUpdateIconInAdminPanel_UPDATE();
  49 |                 await adminPanel.validatePageVisibility('Edit User');
  50 |                 await adminPanel.updateUserNameInAdminPanel_UPDATE();
  51 |                 await adminPanel.clickOnSaveButtonToSaveUserDetailsInAdminPanel_UPDATE();
  52 |                 await adminPanel.validatePageVisibility('System Users');
  53 |             })
  54 |             test.only('TC-04 | DELETE USER',async({})=>{
  55 |                 // leftPanel = new LeftPanelPage(this.page);
  56 |                 // await leftPanel.clickOnAdmin();
  57 |                 // adminPanel = new AdminPage2(this.page);
  58 |                 // await this.page.waitForTimeout(5000);
  59 |                 // await adminPanel.clickcheckBox();
> 60 |                 await adminPanel.enterUserNameToSearchUserInAdminPanel_DELETE();
     |                                  ^ TypeError: Cannot read properties of undefined (reading 'enterUserNameToSearchUserInAdminPanel_DELETE')
  61 |                 await adminPanel.clickOnSearchButtonInAdminPanel_DELETE();
  62 |                 await adminPanel.validateUserVisibility(UserDetails.updateName);
  63 |                 await adminPanel.clickOnDeleteIconInAdminPanel_DELETE();
  64 |                 await adminPanel.userDeleteSuccessfullyInAdminPanel_DELETE();
  65 |             })
  66 | 
  67 |         })
  68 |     }
  69 | }
  70 | 
  71 | new AdminHRM2Test().register();
  72 | 
```