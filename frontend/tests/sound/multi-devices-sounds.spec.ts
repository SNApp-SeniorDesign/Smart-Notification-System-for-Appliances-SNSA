import { test, expect } from "@playwright/test"

import {
    MakeUser,
    Delete,
    signUp,
    addDevice,
    addSound,
} from "../helper/auths"

test ("multiple devices can each have multiple sounds", async ({ page }) => {

    await page.goto("/")

    const user = MakeUser()

    try {
        await signUp(page, user)

        //Device 1
        await addDevice(page, "Kitchen SNSA", "SNSA-001")

        await addSound(page, "Microwave Beep")
        await page.pause()        
        await addSound(page, "Oven Timer")

        await expect(
            page.getByText("Microwave Beep")
        ).toBeVisible()

        await expect(
            page.getByText("Oven Timer")
        ).toBeVisible()


        //Device 2
        await addDevice(page, "Laundry SNSA", "SNSA-002")

        await addSound(page, "Washer Done")
        
        await addSound(page, "Dryer Done")
        
        
        await expect(
            page.getByText("Washer Done")
        ).toBeVisible()

        await expect(
            page.getByText("Dryer Done")
        ).toBeVisible()

        //Kitche sounds should not appeart while Laundry is selected
        await expect(
            page.getByText("Microwave Beep")
        ).not.toBeVisible()

        await expect(
            page.getByText("Oven Timer")
        ).not.toBeVisible()

    } finally {
        await Delete(page, user)
    }
})