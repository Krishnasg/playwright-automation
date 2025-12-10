
import { test, expect } from '@playwright/test';

test("https://stackoverflow.com/questions/77746853", async ({ page,  }) => {
    await page.goto("https://www.google.com/recaptcha/api2/demo");
    const frame = page.frameLocator("iframe[title='reCAPTCHA']");
    const label = frame.locator("#recaptcha-anchor-label");
    await expect(label).toHaveText("I'm not a robot");
});
