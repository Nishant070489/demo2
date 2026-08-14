# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Demo\AdminHRM2Test.spec.ts >> AdminHRM_222 >> TC-01 | ADD USER
- Location: tests\Demo\AdminHRM2Test.spec.ts:17:17

# Error details

```
"beforeAll" hook timeout of 120000ms exceeded.
```

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for getByPlaceholder('username')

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
  1  | import {Page , Locator, Expect} from '@playwright/test';
  2  | 
  3  | export class LoginPage{
  4  | 
  5  |     page:Page;
  6  | 
  7  |     constructor(page:Page)
  8  |     {
  9  |         this.page=page;
  10 |     }
  11 | 
  12 |     async enterUserName(nameValue : string)
  13 |     {
  14 |         const userLogin = this.page.getByPlaceholder("username");
> 15 |         await userLogin.fill(nameValue);
     |                         ^ Error: locator.fill: Target page, context or browser has been closed
  16 |     }
  17 |     
  18 |     async enterUserPassword(passValue : string)
  19 |     {
  20 |         const userPassword = this.page.getByPlaceholder("password");
  21 |         await userPassword.fill(passValue);
  22 |     }
  23 |     
  24 |     async clickOnLoginButton()
  25 |     {
  26 |         const userLogin = this.page.getByRole('button', { name: 'Login' });
  27 |         await userLogin.click();
  28 |     }
  29 | }
```