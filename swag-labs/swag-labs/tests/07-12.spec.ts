import { test, expect, Page } from '@playwright/test';

test.describe('07-12 Swag Labs', () => {
  test('Level 1: 1.4 & 1.5 - Error message when username is empty and close button', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    // Login with empty fields
    await page.getByRole('button', { name: 'Login' }).click();

    // 1.4 Error message
    await expect(page.getByTestId('error')).toHaveCount(1);
    await expect(page.locator('[data-test="error"]')).toHaveCount(1);
    
    await expect(page.getByTestId('error')).toContainText('Username is required');

    // 1.5 X button that closes the error
    await expect(page.getByTestId('error-button')).toHaveCount(1);
    await expect(page.locator('[data-test="error-button"]')).toHaveCount(1);
    
    await page.getByTestId('error-button').click();
    await expect(page.getByTestId('error')).toBeHidden();
  });

  test('Level 1: 1.1 - 1.3 & 1.6 and level 2 - Valid login and Products title', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    // 1.1 Username input
    await expect(page.getByTestId('username')).toHaveCount(1);
    await expect(page.getByPlaceholder('Username')).toHaveCount(1);
    await expect(page.locator('#user-name')).toHaveCount(1);
    
    await page.getByTestId('username').fill('standard_user');

    // 1.2 Password input
    await expect(page.getByTestId('password')).toHaveCount(1);
    await expect(page.getByPlaceholder('Password')).toHaveCount(1);
    await expect(page.locator('#password')).toHaveCount(1);
    
    await page.getByTestId('password').fill('secret_sauce');

    // 1.3 Login button
    await expect(page.getByRole('button', { name: 'Login' })).toHaveCount(1);
    await expect(page.getByTestId('login-button')).toHaveCount(1);
    await expect(page.locator('#login-button')).toHaveCount(1);
    
    await page.getByRole('button', { name: 'Login' }).click();

    // 1.6 Page title after a valid login
    await expect(page.getByTestId('title')).toHaveCount(1);
    await expect(page.locator('[data-test="title"]')).toHaveCount(1);
    await expect(page.getByTestId('title')).toHaveText('Products');

    // 2.1 All 6 product cards
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
    await expect(page.locator('.inventory_item')).toHaveCount(6);

    // 2.2 All product names
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveCount(6);

    // 2.3 All product prices
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveCount(6);

    // 2.8 Every "Add to cart" button (attribute "starts with")
    await expect(page.locator('[data-test^="add-to-cart-"]')).toHaveCount(6);

    // 2.4 Sort dropdown
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    // 2.5 "Add to cart" of Sauce Labs Backpack (attribute selector)
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // 2.6 Cart icon and cart badge
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
    
    await page.locator('[data-test="shopping-cart-link"]').click();

    // 2.7 Burger menu button and Logout link
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();

  });

  test('Level 3 - filter, chaning and lists', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  
    // Precondition: Login as standard user
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('title')).toHaveText('Products');

    // 3.1 Card containing "Sauce Labs Bike Light" (use filter({ hasText }))
    const card = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' });
    
    await expect(card).toHaveCount(1);

    // 3.2 "Add to cart" button inside that card (chain from card)
    await card.getByRole('button', { name: 'Add to cart'}).click();

    // 3.3 Same, for any product name
    async function addToCart(page: Page, name: string) {
      await page
      .locator('.inventory_item')
      .filter({ hasText: name })
      .getByRole('button', { name: 'Add to cart' }).click();
    }

    // 3.4 Price inside the Fleece Jacket card, then price on its detail page
    const price = await page
    .locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Fleece Jacket' })
    .locator('.inventory_item_price')
    .textContent(); 

    await page.getByText('Sauce Labs Fleece Jacket').click();

    await expect(page.locator('.inventory_details_price')).toHaveText(price!);

    // 3.5 All prices after sorting low to high
    await page.locator('[data-test="back-to-products"]').click();

    const sortDropdown = page.locator('[data-test="product-sort-container"]');
    await sortDropdown.selectOption('lohi');

    const prices = await page.locator('.inventory_item_price').allTextContents();

    // 3.6 3rd product name (use nth())
    await expect(page
      .locator(('[data-test="inventory-item-name"]')).nth(2))
      .toHaveText('Sauce Labs Bolt T-Shirt');

  });

  test('Final challenge: end-to-end order', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
      
    // 1. Username, Paswword, Login
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('title')).toHaveText('Products');
    
    // 2. 2 products of your choice
    await page
      .locator('.inventory_item')
      .filter({ hasText: 'Sauce Labs Backpack' })
      .getByRole('button', { name: 'Add to cart' })
      .click();

    await page
      .locator('.inventory_item')
      .filter({ hasText: 'Sauce Labs Onesie' })
      .getByRole('button', { name: 'Add to cart' })
      .click();
    
    // 3. Cart badge
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');

    // 4. Cart icon, then cart item names
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(['Sauce Labs Backpack','Sauce Labs Onesie']);

    // 5. Checkout button
    await page.getByRole('button', { name: 'Checkout'}).click();

    // 6. First Name, Last Name, Postal Code, Continue
    await page.locator('[data-test="firstName"]').fill('Test');
    await page.locator('[data-test="lastName"]').fill('User');
    await page.locator('[data-test="postalCode"]').fill('70000');
    await page.getByRole('button', { name: 'Continue'}).click();

    // 7. Item total, Tax, Total labels
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText('37.98');
    await expect(page.locator('[data-test="tax-label"]')).toContainText('3.04');
    await expect(page.locator('[data-test="total-label"]')).toContainText('41.02');

    // 8. Finish button, confirmation header
    await page.getByRole('button', { name: 'Finish'}).click();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText(['Thank you for your order!']);
  });
});