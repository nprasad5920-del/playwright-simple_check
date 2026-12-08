const { test, expect } = require('../../fixtures/baseFixture');
const { HomePage } = require('../../pages/HomePage');

test.describe('Home page', () => {
  /** @type {HomePage} */
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);

    await page.waitForLoadState('domcontentloaded');
        });

  test('banner text and images verified', async () => {
    await homePage.verifyChangingBannerSlides();
        });

  test('flight search widget is displayed', { tag: '@smoke' }, async () => {
    await expect(homePage.header).toBeVisible();
    await expect(homePage.logo).toBeVisible();
    await expect(homePage.relatedQuestions).toBeVisible();
    await expect(homePage.phoneNumber).toBeVisible();
    await expect(homePage.paymentIssues).toBeVisible();
    await expect(homePage.paymentNumber).toBeVisible();
    await expect(homePage.loginButton).toContainText('Login');
    // हवे असल्यास इथे search widget चे locators जोडा (उदा. sourceInput, destinationInput, searchButton)
        });

  test('header and logo are displayed', async () => {
    await expect(homePage.logo).toBeVisible();
    await expect(homePage.logo).toHaveScreenshot('home-logo.png', { maxDiffPixelRatio: 0.30 });

    await expect(homePage.header).toBeVisible();
    await expect(homePage.header).toHaveScreenshot('home-header.png', { maxDiffPixelRatio: 0.30 });
        });

  test('verify default journey selection', async () => { 
    await homePage.ifpoupexistCloseIfPresent();
    await homePage.verifyDefaultJourneySelection();
        });

  test.describe('Onward Journey CChecks', () => {
              test('Print list of all SOurce cities and verify count', async () => {

              await homePage.getListOfAllSourceCities();
      
              });

            test('Verify the arrow keys shows yellow board', async () => {
             await homePage.Check_ArrowKeys();
      
             });
        });
   

 test.describe('Return Journey Checks', () => {
          test('Verify Return Journey radio button is not selected by default', async () => {
            await homePage.Verify_ReturnJourneySelection();
          
            });

          




        });












});