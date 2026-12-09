import { test, expect } from '../../fixtures/baseFixture';
import { HomePage } from '../../pages/HomePage';

test.describe('Home page', () => {
  let homePage: HomePage;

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

  test.describe('Onward Journey Checks', () => {
    test('Print list of all source cities and verify count', async () => {
      await homePage.getListOfAllSourceCities();
    });

    test('Verify the arrow keys shows yellow board', async () => {
      await homePage.Check_ArrowKeys();
    });
  });

  test.describe('Return Journey Checks', () => {
    test('Verify return journey radio button is not selected by default', async () => {
      await homePage.Verify_ReturnJourneySelection();
    });
  });
});