# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: notifications/test-notification.spec.ts >> user can enable notifications
- Location: tests/notifications/test-notification.spec.ts:4:0

# Error details

```
Error: click: Test ended.
Call log:
  - waiting for getByRole('link', { name: 'Settings' })

```

# Test source

```ts
  1   | import {Page, expect } from "@playwright/test"
  2   | 
  3   | import {
  4   |   IS_PAIRED_UUID,
  5   |   RECORD_COMMAND_UUID,
  6   |   RECORDING_RESULT_UUID,
  7   |   RECORDING_STATUS_UUID,
  8   |   SERIAL_NUMBER_UUID,
  9   |   SNSA_SERVICE_UUID,
  10  | } from "@/lib/bluetooth"
  11  | 
  12  | export function MakeUser(){
  13  |     const id = Date.now() + Math.floor(Math.random() * 10000);
  14  |     return {
  15  |         email: `user-${id}@example.com`,
  16  |         username: `tester-${id}`,
  17  |         password: "12345678"
  18  |     }
  19  | }
  20  | 
  21  | 
  22  | export async function signUp(page: Page, user: ReturnType<typeof MakeUser>){
  23  | 
  24  |     await page.getByRole("button", { name: "Sign Up"}).first().click()
  25  |     
  26  |     await expect(
  27  |       page.getByRole("heading", { name: "Create your SNSA Account" })
  28  |     ).toBeVisible();
  29  | 
  30  |     await page.getByLabel("Email").fill(user.email)
  31  |     await page.getByLabel("Username").fill(user.username)
  32  |     await page.getByLabel("Password", { exact: true }).fill(user.password)
  33  |     await page.getByLabel("Confirm Password").fill(user.password)
  34  | 
  35  |     await page.getByRole("button", {name: "Sign Up"}).click()
  36  | 
  37  |     await expect(page.getByText("Account created - welcome")).toBeVisible()
  38  | 
  39  |     await expect(page.getByRole("dialog")).not.toBeVisible()
  40  | 
  41  |     await expect(page).toHaveURL(/\/dashboard/)
  42  | }
  43  | 
  44  | export async function Login(page: Page, user: ReturnType<typeof MakeUser>){
  45  |     
  46  |     await expect(page).toHaveURL(/\/$/)
  47  | 
  48  |     await expect(page.getByRole("button", {name:"Log In"})).toBeVisible()
  49  |     
  50  | 
  51  |     await page.getByRole("button", { name: "Log In"}).click()
  52  | 
  53  |     await expect(page.getByRole("dialog")).toBeVisible()
  54  |     
  55  |     await expect(
  56  |       page.getByRole("heading", { name: "Log in to your Account" })
  57  |     ).toBeVisible()
  58  | 
  59  |     await page.getByLabel("Email").fill(user.email)
  60  |     await page.getByLabel("Password").fill(user.password)
  61  |     await page.getByRole("button", { name: "Log In" }).click()
  62  | 
  63  |     await expect(page).toHaveURL(/dashboard/)
  64  |     const token = await page.evaluate(() =>
  65  |         localStorage.getItem("access_token"))
  66  |     expect(token).not.toBeNull()
  67  | 
  68  | }
  69  | 
  70  | export async function Delete(page: Page, user: ReturnType<typeof MakeUser>){
  71  |     
  72  |     const currentPath = new URL(page.url()).pathname;
  73  | 
  74  |     if (!currentPath.startsWith("/setting")) {
> 75  |       await page.getByRole("link", { name: "Settings" }).click();
      |                                                         ^ Error: click: Test ended.
  76  | 
  77  |       await expect(page).toHaveURL(/\/setting/);
  78  |     }
  79  | 
  80  |   page.once("dialog", async dialog => {
  81  |     expect(dialog.message()).toContain(
  82  |       "Are you sure you want to delete your account?"
  83  |     )
  84  | 
  85  |     await dialog.accept()
  86  |   })
  87  | 
  88  |   const [deleteResponse] = await Promise.all([
  89  |     page.waitForResponse(response => {
  90  |       const url = new URL(response.url())
  91  | 
  92  |       return (
  93  |         response.request().method() === "DELETE" &&
  94  |         url.pathname === "/users/me"
  95  |       )
  96  |     }),
  97  | 
  98  |     page
  99  |       .getByRole("button", { name: "Delete Account" })
  100 |       .click(),
  101 |   ])
  102 | 
  103 |   expect(
  104 |     deleteResponse.status(),
  105 |     "Delete endpoint should return 204"
  106 |   ).toBe(204)
  107 | 
  108 |   await expect(page).toHaveURL(/\/$/)
  109 | 
  110 |   await expect
  111 |     .poll(() =>
  112 |       page.evaluate(() =>
  113 |         localStorage.getItem("access_token")
  114 |       )
  115 |     )
  116 |     .toBeNull()
  117 | }
  118 | 
  119 | export async function LogOut(page: Page, user: ReturnType<typeof MakeUser>){
  120 |     
  121 |     await expect(page).toHaveURL(/dashboard/)
  122 |     await page.getByRole("button", { name: "Log-Out"}).first().click()
  123 |     
  124 |     await expect(page).toHaveURL(/\/$/)
  125 |     await expect.poll(async () => {
  126 |         return await page.evaluate(() => localStorage.getItem("access_token")) 
  127 |     }).toBeNull()
  128 | 
  129 |     await expect(page.getByRole("button", {name: "Log-Out"})).not.toBeVisible()
  130 |     await expect(page.getByRole("button", { name: "Log In"})).toBeVisible()
  131 | }
  132 | 
  133 | export async function mockBluetooth(
  134 |   page: Page,
  135 |   serialNumbers: string[] = ["SNSA-TEST-001"],
  136 |   isPaired = false
  137 | ): Promise<void> {
  138 |   await page.addInitScript(
  139 |     ({
  140 |       serviceUUID,
  141 |       pairedUUID,
  142 |       serialUUID,
  143 |       recordCommandUUID,
  144 |       recordingStatusUUID,
  145 |       recordingResultUUID,
  146 |       serials,
  147 |       paired,
  148 |     }) => {
  149 |       const normalize = (uuid: string) => uuid.toLowerCase()
  150 | 
  151 |       const createWavBytes = (): Uint8Array => {
  152 |         const buffer = new ArrayBuffer(44)
  153 |         const view = new DataView(buffer)
  154 |         const encoder = new TextEncoder()
  155 | 
  156 |         const writeString = (
  157 |           offset: number,
  158 |           value: string
  159 |         ): void => {
  160 |           const bytes = encoder.encode(value)
  161 | 
  162 |           for (
  163 |             let index = 0;
  164 |             index < bytes.length;
  165 |             index++
  166 |           ) {
  167 |             view.setUint8(
  168 |               offset + index,
  169 |               bytes[index]
  170 |             )
  171 |           }
  172 |         }
  173 | 
  174 |         writeString(0, "RIFF")
  175 |         view.setUint32(4, 36, true)
```