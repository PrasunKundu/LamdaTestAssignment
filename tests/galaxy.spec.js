const { test } = require('@playwright/test');

test.use({
  storageState: 'auth.json'
});

test('Test Case 2: Search for Galaxy S26, add to cart, and print device price', async ({ page }) => {
  console.log('Test Case 2: Starting - Navigating to Amazon.in');

  await page.goto('https://www.amazon.in/');
  await page.waitForLoadState('networkidle');

  // Search for Samsung Galaxy S26 256GB
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('Samsung Galaxy S26 256GB');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).press('Enter');
  await page.waitForLoadState('networkidle');

  console.log('Search results loaded, clicking first product...');

  // Click first product
  const firstProduct = page.locator('div[data-component-type="s-search-result"] h2 a').first();
  await firstProduct.click();
  await page.waitForLoadState('networkidle');

  console.log('Product page loaded...');

  // Select first available color variant
  try {
    const colorOption = page.locator('#variation_color_name li').first();
    await colorOption.click({ timeout: 5000 });
    console.log('Color variant selected');
  } catch {
    console.log('No color variant found, continuing...');
  }

  // Select first available storage variant
  try {
    const sizeOption = page.locator('#variation_size_name li').first();
    await sizeOption.click({ timeout: 5000 });
    console.log('Size variant selected');
  } catch {
    console.log('No size variant found, continuing...');
  }

  await page.waitForTimeout(2000);

  // Print the price
  try {
    const price = await page.locator('.a-price .a-offscreen').first().textContent();
    console.log('✅ Samsung Galaxy S26 256GB Price:', price);
  } catch {
    console.log('Price element not found, continuing...');
  }

  // Wait for Add to Cart button
  await page.waitForSelector('#add-to-cart-button', { state: 'visible', timeout: 10000 });

  console.log('Adding Samsung Galaxy S26 to cart...');
  await page.locator('#add-to-cart-button').click();
  await page.waitForTimeout(2000);

  // Handle exit panel if it appears
  try {
    await page.getByRole('link', { name: 'Exit this panel and return to' }).click({ timeout: 5000 });
  } catch {
    console.log('No exit panel found, continuing...');
  }

  console.log('✅ Samsung Galaxy S26 256GB added to cart successfully!');
  console.log('Test Case 2: Completed\n');
});