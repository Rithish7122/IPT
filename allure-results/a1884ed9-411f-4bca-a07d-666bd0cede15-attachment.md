# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: alerts.spec.js >> dialog
- Location: tests\alerts.spec.js:44:1

# Error details

```
Error: dialog.accept: Protocol error (Page.handleJavaScriptDialog): No dialog is showing
```

```
Error: locator.click: Test ended.
Call log:
  - waiting for locator('#promtButton')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: /
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]: Elements
      - generic [ref=e24]: Forms
      - generic [ref=e37]:
        - generic [ref=e38] [cursor=pointer]: Alerts, Frame & Windows
        - list [ref=e50]:
          - listitem [ref=e51] [cursor=pointer]:
            - link "Browser Windows" [ref=e52]:
              - /url: /browser-windows
          - listitem [ref=e55] [cursor=pointer]:
            - link "Alerts" [ref=e56]:
              - /url: ""
          - listitem [ref=e59] [cursor=pointer]:
            - link "Frames" [ref=e60]:
              - /url: /frames
          - listitem [ref=e63] [cursor=pointer]:
            - link "Nested Frames" [ref=e64]:
              - /url: /nestedframes
          - listitem [ref=e67] [cursor=pointer]:
            - link "Modal Dialogs" [ref=e68]:
              - /url: /modal-dialogs
      - generic [ref=e71]: Widgets
      - generic [ref=e84]: Interactions
      - generic [ref=e96]: Book Store Application
    - generic [ref=e109]:
      - heading "Alerts" [level=1] [ref=e110]
      - generic [ref=e111]:
        - generic [ref=e112]: Click Button to see alert
        - button "Click me" [ref=e114] [cursor=pointer]
      - generic [ref=e115]:
        - generic [ref=e116]: On button click, alert will appear after 5 seconds
        - button "Click me" [ref=e118] [cursor=pointer]
      - generic [ref=e119]:
        - generic [ref=e120]:
          - text: On button click, confirm box will appear
          - generic [ref=e121]: You selected Cancel
        - button "Click me" [active] [ref=e123] [cursor=pointer]
      - generic [ref=e124]:
        - generic [ref=e125]: On button click, prompt box will appear
        - button "Click me" [ref=e127] [cursor=pointer]
  - contentinfo [ref=e134]:
    - generic [ref=e135]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | // import {test} from'@playwright/test';
  2  | // test('simple alert', async({page})=>{
  3  | //     page.on('dialog', async dialog=>{
  4  | //         console.log(dialog.type());
  5  | //         console.log(dialog.message());
  6  | //         await page.waitForTimeout(5000);
  7  | //         await dialog.accept();
  8  | //     });
  9  | //     await page.goto('https://demoqa.com/alerts');
  10 | //     await page.locator("#alertButton").click();
  11 | //     await page.waitForTimeout(2000);
  12 | // });
  13 | 
  14 | // import {test} from '@playwright/test';
  15 | // test('confirm alert', async({page})=>{
  16 | //     page.on('dialog', async dialog=>{
  17 | //         console.log(dialog.type());
  18 | //         console.log(dialog.message());
  19 | //         await page.waitForTimeout(3000);
  20 | //         // await dialog.accept();
  21 | //         await dialog.dismiss();
  22 | //     });
  23 | //     await page.goto('https://demoqa.com/alerts');
  24 | //     await page.locator('#confirmButton').click();
  25 | //     await page.waitForTimeout(2000);
  26 | // });
  27 | 
  28 | // import {test} from '@playwright/test';
  29 | // test('prompt alert', async({page})=>{
  30 | //     page.on('dialog', async dialog=>{
  31 | //         console.log(dialog.type());
  32 | //         console.log(dialog.message());
  33 | //         await page.waitForTimeout(2000);
  34 | //         // await dialog.accept("Rithish");
  35 | //         await dialog.dismiss();
  36 | 
  37 | //     });
  38 | //     await page.goto('https://demoqa.com/alerts');
  39 | //     await page.locator('#promtButton').click();
  40 | //     await page.waitForTimeout(3000);
  41 | // });
  42 | 
  43 | import {test} from '@playwright/test';
  44 | test('dialog', async({page})=>{
  45 |     page.on('dialog', async dialog=>{
  46 |         if(dialog.type()==="alert"){
  47 |             console.log(dialog.message());
  48 |             await page.waitForTimeout(2000);
  49 |             await dialog.accept();
  50 |         }else if(dialog.type()==="confirm"){
  51 |             console.log(dialog.message());
  52 |             await page.waitForTimeout(2000);
  53 |             await dialog.accept();
  54 |         }else if(dialog.type()==="prompt"){
  55 |             console.log(dialog.message());
  56 |             await page.waitForTimeout(2000);
  57 |             await dialog.accept("rithish");
  58 |         };
  59 |     });
  60 |     await page.goto('https://demoqa.com/alerts');
  61 |     await page.locator('#alertButton').click();
  62 |     await page.waitForTimeout(2000);
  63 |     await page.locator('#confirmButton').click();
  64 |     await page.waitForTimeout(2000);
> 65 |     await page.locator('#promtButton').click();
     |                                        ^ Error: locator.click: Test ended.
  66 | });
```