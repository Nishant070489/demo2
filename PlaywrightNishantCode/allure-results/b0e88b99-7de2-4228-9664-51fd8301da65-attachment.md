# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Demo\AdminHRM2Test.spec.ts >> AdminHRM_222 >> TC-01 | ADD USER
- Location: tests\Demo\AdminHRM2Test.spec.ts:17:17

# Error details

```
TimeoutError: locator.waitFor: Timeout 60000ms exceeded.
Call log:
  - waiting for locator('//span[text()=\'Admin\']') to be visible

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Connexion" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Nom d'utilisateur
            - textbox "Nom d'utilisateur" [active] [ref=e23]
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Mot de passe
            - textbox "Mot de passe" [ref=e30]
          - button "Connexion" [ref=e32] [cursor=pointer]
          - paragraph [ref=e34] [cursor=pointer]: Vous avez oublié votre mot de passe?
      - generic [ref=e35]:
        - generic [ref=e36]:
          - link [ref=e37] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e40] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e43] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e46] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e49]:
          - paragraph [ref=e50]: OrangeHRM OS 5.9
          - paragraph [ref=e51]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e52] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e54]
```

# Test source

```ts
  1  | import {Page,Locator} from '@playwright/test';
  2  | 
  3  | const DEFAULT_TIMEOUT = 60_000;
  4  | 
  5  | export class SafeAction2{
  6  |     constructor(protected page:Page){}
  7  | 
  8  |     async safeClick(locator:Locator ,timeout = DEFAULT_TIMEOUT ){
  9  |         console.log(`[safeClick] Waiting for element to be visible and clicking | locator: ${locator}`);
> 10 |         await locator.waitFor({state:'visible', timeout});
     |                       ^ TimeoutError: locator.waitFor: Timeout 60000ms exceeded.
  11 |         await locator.click();
  12 |         console.log(`[safeClick] click successfully | locator : ${locator}`);
  13 |     }
  14 | 
  15 |     async safeFill(locator:Locator , value:string , timeout = DEFAULT_TIMEOUT){
  16 |         console.log(`[safeFill] waiting for element to be visible and fill value : ${value} | locator : ${locator}`);
  17 |         await locator.waitFor({state:'visible',timeout});
  18 |         await locator.fill(value);
  19 |         console.log(`[safeFill] value is filled : ${value} | locator : ${locator}`);
  20 | 
  21 |     }
  22 | 
  23 |     async safeCheck(locator: Locator, timeout = DEFAULT_TIMEOUT): Promise<void> {
  24 |         console.log(`[safeCheck] Waiting for element to be visible and checking | locator: ${locator}`);
  25 |         await locator.waitFor({ state: "visible", timeout });
  26 |         await locator.check();
  27 |         console.log(`[safeCheck] Checkbox checked successfully | locator: ${locator}`);
  28 |       }
  29 | 
  30 | }
```