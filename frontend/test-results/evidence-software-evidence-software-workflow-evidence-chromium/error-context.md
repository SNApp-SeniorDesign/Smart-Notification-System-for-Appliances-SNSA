# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: evidence/software-evidence.spec.ts >> software workflow evidence
- Location: tests/evidence/software-evidence.spec.ts:35:0

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('dialog').getByRole('button', { name: 'Save Sound' })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "to.be.visible" with timeout 10000ms
  - waiting for getByRole('dialog').getByRole('button', { name: 'Save Sound' })

```

```yaml
- region "Notifications alt+T"
- dialog "Record and Save your Sound":
  - heading "Record and Save your Sound" [level=2]
  - paragraph: Click the button below to start recording your sound. Once the recording is complete, you can name and save it to your device.
  - group:
    - button "Try Again"
    - text: Or upload a sound file
    - button "Or upload a sound file"
  - button "Close"
```

# Test source

```ts
  87  |     await signUpDialog
  88  |       .getByRole("button", { name: "Sign Up" })
  89  |       .click()
  90  | 
  91  |     await expect(
  92  |       page.getByText("Account created - welcome")
  93  |     ).toBeVisible()
  94  | 
  95  |     await expect(page).toHaveURL(/dashboard/)
  96  | 
  97  |     await hidePlaywrightIndicators(page)
  98  | 
  99  |     await waitForEvidence(
  100 |       page,
  101 |       "Take a screenshot of the dashboard and the new user record in Neon."
  102 |     )
  103 | 
  104 | 
  105 |     // ----------------------------------------
  106 |     // Device Registration
  107 |     // ----------------------------------------
  108 | 
  109 |     const serialNumber = "SNSA-001"
  110 | 
  111 |     await page
  112 |       .getByRole("button", { name: "Toggle details" })
  113 |       .click()
  114 | 
  115 |     await page
  116 |       .getByRole("button", { name: "Add New Device" })
  117 |       .click()
  118 | 
  119 |     const deviceDialog = page.getByRole("dialog")
  120 | 
  121 |     await waitForEvidence(
  122 |       page,
  123 |       "Take a screenshot of the empty device menu."
  124 |     )
  125 | 
  126 |     await expect(
  127 |       page.getByText("Adding your SNSA device")
  128 |     ).toBeVisible()
  129 | 
  130 |     await deviceDialog
  131 |       .getByLabel("Device Name")
  132 |       .fill(deviceName)
  133 | 
  134 |     await deviceDialog
  135 |       .getByLabel("Serial Number")
  136 |       .fill(serialNumber)
  137 | 
  138 |     await hidePlaywrightIndicators(page)
  139 | 
  140 |     await waitForEvidence(
  141 |       page,
  142 |       "Take a screenshot of the device registration form."
  143 |     )
  144 | 
  145 |     await deviceDialog
  146 |       .getByRole("button", { name: "Add Device" })
  147 |       .click()
  148 | 
  149 |     await expect(
  150 |       page.getByText("Device Add Successful")
  151 |     ).toBeVisible()
  152 | 
  153 |     await expect(
  154 |       page.getByTestId("selected-device")
  155 |     ).toHaveText(deviceName)
  156 | 
  157 |     await hidePlaywrightIndicators(page)
  158 | 
  159 |     await waitForEvidence(
  160 |       page,
  161 |       "Take a screenshot of the registered device and device record in Neon."
  162 |     )
  163 | 
  164 | 
  165 |     // ----------------------------------------
  166 |     // Sound Registration
  167 |     // ----------------------------------------
  168 | 
  169 |     await page
  170 |       .getByRole("button", { name: "Add Sound" })
  171 |       .click()
  172 | 
  173 |     const soundDialog = page.getByRole("dialog")
  174 | 
  175 |     await expect(
  176 |       soundDialog.getByRole("heading", {
  177 |         name: "Record and Save your Sound",
  178 |       })
  179 |     ).toBeVisible()
  180 | 
  181 |     await soundDialog
  182 |       .getByRole("button", { name: "Start Recording" })
  183 |       .click()
  184 | 
  185 |     await expect(
  186 |       soundDialog.getByRole("button", { name: "Save Sound" })
> 187 |     ).toBeVisible()
      |      ^ Error: expect(locator).toBeVisible() failed
  188 | 
  189 |     await soundDialog
  190 |       .getByLabel("Sound Name")
  191 |       .fill(soundName)
  192 | 
  193 |     await hidePlaywrightIndicators(page)
  194 | 
  195 |     await waitForEvidence(
  196 |       page,
  197 |       "Take a screenshot of the completed sound-recording form."
  198 |     )
  199 | 
  200 |     const createResponsePromise =
  201 |       page.waitForResponse((response) => {
  202 |         const url = new URL(response.url())
  203 | 
  204 |         return (
  205 |           response.request().method() === "POST" &&
  206 |           url.pathname.includes("/sound/")
  207 |         )
  208 |       })
  209 | 
  210 |     await soundDialog
  211 |       .getByRole("button", { name: "Save Sound" })
  212 |       .click()
  213 | 
  214 |     const createResponse = await createResponsePromise
  215 | 
  216 |     expect(createResponse.ok()).toBeTruthy()
  217 | 
  218 |     await expect(
  219 |       page.getByText("Sound Added Successfully")
  220 |     ).toBeVisible()
  221 | 
  222 |     await expect(
  223 |       page.getByText(soundName)
  224 |     ).toBeVisible()
  225 | 
  226 |     await hidePlaywrightIndicators(page)
  227 | 
  228 |     await waitForEvidence(
  229 |       page,
  230 |       "Take a screenshot of the registered sound and the Cloudflare R2 object."
  231 |     )
  232 |   } finally {
  233 |     await Delete(page, user)
  234 |   }
  235 | })
```