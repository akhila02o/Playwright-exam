import { test, expect } from '@playwright/test';



test('test', async ({ page }) => {

 
  //title verify
   await page.goto('https://keralaproperty.in/');
  await expect(page).toHaveTitle('Real Estate Website in Kerala - Buy, Sell, Rent | Kerala Property');
  //login 
  await page.getByRole('link', { name: 'Login / Signup' }).click();  
  await page.locator('#ulogin').click();
  await page.locator('#ulogin').fill('akhila7094@gmail.com');
  await page.locator('#upass').click();
  await page.locator('#upass').fill('akhila2002');
  //loginbutton click
  await page.getByRole('button', { name: 'Login' }).click();

  //Add property visiblity
  await expect(page.getByRole('link', { name: 'Add Property' })).toBeVisible();
  //Add property click
  await page.getByRole('link', { name: 'Add Property' }).click();
  //Form filled
  await page.locator('#proptype').selectOption('rent');
  await page.locator('#listtype').selectOption('featured');
  await page.locator('#proplabel').click();
  await page.locator('#proplabel').fill(' house for rental');
  await page.locator('#propcategory').selectOption('4');
  await page.locator('#propcost').click();
  await page.locator('#propcost').fill('12000');
  await page.locator('#propbeds').click();
  await page.locator('#propbaths').fill('2');
  await page.locator('#district').selectOption('7');
  await page.locator('#propbeds').click();
  await page.locator('#propbeds').fill('2');
  await page.locator('#proplocation').selectOption('628');
  await page.locator('#propaddress').click();
  await page.locator('#propaddress').fill('xxx near lemer');
  await page.locator('#introlabel').click();
  await page.locator('#introlabel').fill('house for rental near lemer school');
  await page.locator('iframe').contentFrame().locator('body').click();
  await page.locator('iframe').contentFrame().locator('body').fill('this budget friendly house located near to lemer public and 1 km to triprayar');
  await page.getByRole('button', { name: 'Submit' }).click();
  


  
});



