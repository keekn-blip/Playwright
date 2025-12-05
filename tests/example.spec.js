// @ts-check
import { test, expect } from '@playwright/test';

test('Test Scenario 1:', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground',{waitUntil:'domcontentloaded',timeout:60000});
//await  page.wait_for_load_state("load");
await page.getByText('Simple Form Demo').click({force:true});
  const currentUrl = page.url();

    // Validate the URL exactly
    await expect(page).toHaveURL('https://www.lambdatest.com/selenium-playground/simple-form-demo');
    const testValue="Welcome to LambdaTest";
     await page.fill('#user-message', testValue,{force:true});
await page.locator('#showInput').click({force:true});
const actualValue= await page.locator("#message");
//await page.pause();
await expect(actualValue).toHaveText(testValue);
});

test('Test Scenario 2:', async ({ page }) => {
   await page.goto('https://www.lambdatest.com/selenium-playground',{waitUntil:'domcontentloaded',timeout:60000});
  await page.getByText("Drag & Drop Sliders").click({force:true}, {waitUntil:'domcontentloaded',timeout:60000});
 await page.locator('#slider3').getByRole('slider').fill('95',{force:true});
//  await page.getByText('95').click();
//    const actualValue= await page.locator("#rangeSuccess");
////    await page.pause()
//    const testValue="95";
//
//
//    await expect(actualValue).toHaveText(testValue);

});


test('Test Scenario 3:', async ({ page }) => {
   await page.goto('https://www.lambdatest.com/selenium-playground');
  await page.getByText("Input Form Submit").click();
 await page.getByText("Submit").click();
 page.on('dialog', async dialog => {
     expect(dialog.message()).toContain('Please fill in the field');
     });
await page.locator('#name').fill('Keerthi K N', {force:true});
await page.locator('#inputEmail4').fill('keekn@deloitte',{force:true});
await page.locator('#inputPassword4').fill('717040 ',{force:true});
await page.locator('#company').fill('Deloitte',{force:true});
await page.locator('#websitename').fill('www.lambdatest.com/selenium-playground',{force:true});
 await page.getByRole('combobox').selectOption('United States',{force:true});
await page.locator('#inputCity').fill('Malvern',{force:true});
await page.locator('#inputAddress1').fill('56',{force:true});
await page.locator('#inputAddress2').fill('second road',{force:true});
await page.locator('#inputState').fill('PA',{force:true});
    await page.locator('#inputZip').fill('19355',{force:true});
  await page.getByText("Submit").click({force:true});
  const actualValue= await page.locator(".success-msg");
      const testValue="Thanks for contacting us, we will get back to you shortly.";


      await expect(actualValue).toHaveText(testValue);

});
