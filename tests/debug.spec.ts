import { test } from '@playwright/test';

test('Debug: Explore page structure', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Wait for page to load
  await page.waitForLoadState('networkidle');
  
  // Sign in with credentials
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  
  // Click the sign-in button
  await page.click('input[type="submit"]');
  
  // Wait for the products page to load
  await page.waitForLoadState('networkidle');
  
  // Log all buttons on the page
  const buttons = await page.locator('button').all();
  console.log(`Found ${buttons.length} buttons`);
  
  for (let i = 0; i < buttons.length; i++) {
    const text = await buttons[i].textContent();
    console.log(`Button ${i}: ${text}`);
  }
  
  // Log all product cards
  const cards = await page.locator('.card').all();
  console.log(`Found ${cards.length} cards`);
  
  for (let i = 0; i < cards.length; i++) {
    const title = await cards[i].locator('.card-title').textContent();
    console.log(`Card ${i}: ${title}`);
  }
  
  // Look for iPhone X
  const iphoneXElements = await page.locator('text=iPhone X').all();
  console.log(`Found ${iphoneXElements.length} iPhone X elements`);
  
  // Take a screenshot
  await page.screenshot({ path: 'debug-screenshot.png' });
  console.log('Screenshot taken: debug-screenshot.png');
});
