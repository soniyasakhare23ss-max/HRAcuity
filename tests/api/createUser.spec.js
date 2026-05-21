const { test, expect } = require('@playwright/test');
const { CreateUserRequestBuilder } = require('../../src/requestBuilders/users/CreateUserRequestBuilder');

/**
 * HYBRID TESTS: Why They're Faster Than UI-Only Tests
 * 
 * Hybrid tests combine API calls with UI verification. They are faster because:
 * 1. Data Setup via API: Instead of manually filling out forms through the UI (slow),
 *    we use APIs to seed test data in milliseconds.
 * 2. Focused UI Testing: We only test the critical UI flows that matter, not repetitive
 *    form-filling that slows down test execution.
 * 3. Reduced Test Data Cleanup: API calls are lightweight and efficient compared to
 *    navigating multiple screens to create test scenarios.
 * 4. Parallel Execution: Fewer UI interactions mean tests can run faster and more
 *    reliably without timing issues or element visibility problems.
 * 
 * Example: Creating a user via UI (filling forms, clicking buttons) takes 15+ seconds.
 * Creating via API and verifying key UI elements takes 2-3 seconds.
 */

test('@api @goldenpath - creates a new user via API', async ({ request, page }) => {
    // ARRANGE: Create user via API
    const builder = new CreateUserRequestBuilder(request);
    const response = await builder
        .withName('Saif')
        .withJob('Workshop Lead')
        .execute();

    // ASSERT: Verify API response
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect.soft(body.id).toBeTruthy();

    // CAPTURE: Extract data from API response
    const userId = body.id;
    const userName = body.name;
    console.log(`[CAPTURED] User ID: ${userId}, User Name: ${userName}`);

    // ACT: Open the application in browser
    await page.goto('https://reqres.in/');

    // ASSERT: Verify page is reachable and loaded
    await expect(page).toHaveTitle(/ReqRes|API/i);
    console.log(`[UI VERIFIED] Page loaded successfully at ${page.url()}`);
});
