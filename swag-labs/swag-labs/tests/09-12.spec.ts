import { test, expect, Page } from '@playwright/test';

test.describe('09-12 Swag Labs', () => {
    test('Part 1 - Input actions', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
  
      // 1.1 Type a username
      await page.getByTestId('username').fill('standard_user');
  
      // 1.2 Type the password,then submit with the Enter key (no click)
      await page.getByTestId('password').fill('secret_sauce');
      await page.getByTestId('password').press('Enter');

      // 1.3 Type the username one key at a time
      await page.goto('https://www.saucedemo.com/');
      await page.getByTestId('username').pressSequentially('standard_user', { delay: 100 });

      // 1.4 Clear the username field, verify it is empty
      await page.getByTestId('username').clear();
      
      await expect(page.getByTestId('username')).toHaveValue('');

      // 1.5 Sort by "Price (high to low)"
      await page.getByTestId('username').fill('standard_user');
      await page.getByTestId('password').fill('secret_sauce');
      await page.getByTestId('password').press('Enter');
      await expect(page.getByTestId('title')).toHaveText('Products');

      await page.getByTestId('product-sort-container').selectOption('hilo');
      
      // 1.6 Tick checkbox 1, untick checkbox 2, verify both
      await page.goto('https://the-internet.herokuapp.com/checkboxes');

      await page.getByRole('checkbox').nth(0).check();
      await page.getByRole('checkbox').nth(1).uncheck();

      await expect(page.getByRole('checkbox').nth(0)).toBeChecked();
      await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked();

      // 1.7 Select "Option 2"
      await page.goto('https://the-internet.herokuapp.com/dropdown');

      await page.locator('#dropdown').selectOption('2');
      await expect(page.locator('#dropdown')).toHaveValue('2');

      // 1.8 Press the Tab key in the input, verify the result text
      await page.goto('https://the-internet.herokuapp.com/key_presses');

      await page.locator('#target').press('Tab');
      await expect(page.locator('#result')).toHaveText('You entered: TAB');

      // 1.9 Hover the 1st avatar. verify its caption shows
      await page.goto('https://the-internet.herokuapp.com/hovers');

      await page.locator('.figure').first().hover();
      await expect(page.locator('.figcaption').first()).toBeVisible();
      await expect(page.locator('.figcaption').first()).toContainText('name: user1');

      // 1.10 Drag column A onto column B, verify the headers swapped
      await page.goto('https://the-internet.herokuapp.com/drag_and_drop');

      await page.locator('#column-a').dragTo(page.locator('#column-b'));
      await expect(page.locator('#column-a header')).toHaveText('B');

    });

    test('Part 2 - Auto-waiting and actionability', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
    
      // 2.1 Click Start; text "Hello World!" is hidden, then shown after a few seconds
      await page.getByTestId('username').fill('standard_user');






    });
});