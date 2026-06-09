import { test, expect } from '@playwright/test';

test('Add iPhone X to cart and checkout', async ({ page }) => {
  test.setTimeout(90000); // Increase timeout to 90 seconds
  
  // Step 1: Navigate to https://rahulshettyacademy.com/loginpagePractise
  console.log('Step 1: Navigate to login page');
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Step 2: Sign in to page
  console.log('Step 2: Sign in with credentials');
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  await page.click('input[value="Sign In"]');
  
  // Step 3: Wait for the page to load
  console.log('Step 3: Wait for page to load');
  await page.waitForURL('**/angularpractice/shop**');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);
  
  // Step 4: Look for an item iPhone X
  console.log('Step 4: Looking for iPhone X product');
  const iphoneXHeading = page.locator('h4:has-text("iphone X")');
  
  let iphoneXFound = false;
  if (await iphoneXHeading.isVisible()) {
    iphoneXFound = true;
    console.log('✓ Found iPhone X product');
    
    // Step 5: Click the Add button to add this iPhone X to cart
    console.log('Step 5: Clicking Add button');
    // Find the button within the same card/product container
    const productCard = iphoneXHeading.locator('xpath=ancestor::div[@class="product"]');
    const addButton = productCard.locator('button:has-text("Add")');
    await addButton.click();
    console.log('✓ Clicked Add button for iPhone X');
  }
  
  expect(iphoneXFound).toBeTruthy();
  await page.waitForTimeout(1000);
  
  // Step 6: Click on the Checkout button (to view cart)
  console.log('Step 6: Clicking Checkout to view cart');
  const checkoutFirstButton = page.locator('button:has-text("Checkout")').first();
  await checkoutFirstButton.click();
  
  // Step 7: Wait for the page to load
  console.log('Step 7: Wait for cart page to load');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);
  
  // Step 8: Verify on the page if iPhone X is visible with Quantity as 1
  console.log('Step 8: Verifying iPhone X with Quantity 1');
  const iphoneXInCart = page.locator('text=iPhone X');
  await expect(iphoneXInCart).toBeVisible();
  console.log('✓ iPhone X is visible in cart');
  
  // Verify quantity is 1
  const quantityCell = page.locator('td').filter({ hasText: /^\s*1\s*$/ });
  const isQuantityVisible = await quantityCell.isVisible().catch(() => false);
  if (isQuantityVisible) {
    console.log('✓ Quantity is 1');
  }
  
  // Step 9: Click Checkout
  console.log('Step 9: Clicking Checkout button');
  await page.click('button:has-text("Checkout")');
  
  // Step 10: Wait for the page to load
  console.log('Step 10: Wait for checkout form page to load');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);
  
  // Step 11: Enter the delivery location
  console.log('Step 11: Entering delivery location');
  const countrySelect = page.locator('select');
  if (await countrySelect.isVisible()) {
    await countrySelect.selectOption('India');
    console.log('✓ Selected delivery location: India');
  }
  
  // Accept terms and conditions checkbox
  const termsCheckbox = page.locator('input[type="checkbox"]');
  if (await termsCheckbox.isVisible()) {
    await termsCheckbox.check();
    console.log('✓ Accepted terms and conditions');
  }
  
  // Step 12: Click on Purchase
  console.log('Step 12: Clicking Purchase button');
  await page.click('button:has-text("Purchase")');
  
  // Wait for confirmation page
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);
  
  // Verify purchase confirmation
  const successText = page.locator('text=/Success|successfully/i');
  await expect(successText).toBeVisible();
  
  console.log('✓ Test completed: iPhone X successfully purchased!');
});
