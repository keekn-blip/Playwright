const { test, expect } = require('@playwright/test');
const { connectToBrowser } = require('../utils/setup');
const { teardown } = require('../utils/teardown');

test('Scenario-1', async ({ browserName }) =>
{
  const capabilities = require('../config/capabilities');
  const capability = capabilities.find(cap => cap.browserName === browserName);

  if (!capability) {
    throw new Error(`No capability found for browser: ${browserName}`);
  }

  const browser = await connectToBrowser(capability);
  const page = await browser.newPage();

  try {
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
    await page.evaluate(() => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'passed', remark: 'Title matched' } })}`);
  } catch (e) {
    await page.evaluate(() => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'failed', remark: e.stack } })}`);
    throw e;
  } finally {
    await teardown(page, browser);
  }
});
test('Scenario-2', async ({ browserName }) =>
{
  const capabilities = require('../config/capabilities');
  const capability = capabilities.find(cap => cap.browserName === browserName);

  if (!capability) {
    throw new Error(`No capability found for browser: ${browserName}`);
  }

  const browser = await connectToBrowser(capability);
  const page = await browser.newPage();

  try {
    await page.goto('https://www.lambdatest.com/selenium-playground',{waitUntil:'domcontentloaded',timeout:60000});
      await page.getByText("Drag & Drop Sliders").click({force:true}, {waitUntil:'domcontentloaded',timeout:60000});
     await page.locator('#slider3').getByRole('slider').fill('95',{force:true});
    await page.evaluate(() => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'passed', remark: 'Title matched' } })}`);
  } catch (e) {
    await page.evaluate(() => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'failed', remark: e.stack } })}`);
    throw e;
  } finally {
    await teardown(page, browser);
  }
});


test('Scenario-3', async ({ browserName }) =>
{
  const capabilities = require('../config/capabilities');
  const capability = capabilities.find(cap => cap.browserName === browserName);

  if (!capability) {
    throw new Error(`No capability found for browser: ${browserName}`);
  }

  const browser = await connectToBrowser(capability);
  const page = await browser.newPage();

  try {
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
    await page.evaluate(() => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'passed', remark: 'Title matched' } })}`);
  } catch (e) {
    await page.evaluate(() => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'failed', remark: e.stack } })}`);
    throw e;
  } finally {
    await teardown(page, browser);
  }
});