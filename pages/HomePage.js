const { BasePage } = require('./BasePage');
const { expect } = require('@playwright/test');

// ALL locators and actions of the Home (Flights) page live here, nowhere else.
class HomePage extends BasePage {
  constructor(page) {
    super(page);

    // ---------- Locators ----------
    this.header = page.locator('.topheader');
    this.logo = this.header.locator('.sitelogo');
    this.relatedQuestions = page.locator('(//*[text()="Route Related Inquiry"])[1]');
    this.phoneNumber = page.locator('(//*[text()="9373899995"])[1]');
    this.paymentIssues = page.locator('(//*[text()="Payment & Cancellation Issue"])[1]');
    this.paymentNumber = page.locator('(//*[text()="0281 3505333,9228009590"])[1]');
    this.loginButton = page.locator('//div[@id="myDropdown"]');
    this.popUpbanner = page.locator('.carousel-inner');
    this.changingElement = page.locator('#popupCarousel .carousel-item.active img');
    this.OnwardJourney = page.getByRole('radio', { name: 'Onward Journey' });
    this.returnJourney = page.getByRole('radio', { name: 'Return Journey' });
    this.quickdates = page.locator('.quickdate');
    this.returnDate = page.locator('#txtToDate');
    this.sourceandDestinations = this.page.locator('.bokinginputwrap .inputdata');
    this.searchbutton = page.locator('.searchbtn');
    this.fromCityInput = page.locator('#FromCity');
     this.listbox = page.locator('#FromCity-listbox');
    this.options = this.listbox.getByRole('option');
    this.arrowKeys = page.locator('.cityswapicon');
    this.yellowBoard = page.getByText('Please Select City', { exact: true });
    this.destionation = page.locator('#ToCity');
    this.destinationListbox = page.locator('#ToCity-listbox');
    this.destinationOptions = this.destinationListbox.getByRole('option');
  }

async ifpoupexistCloseIfPresent() {
    if (await this.changingElement.isVisible({ timeout: 2000 }).catch(() => false)) {
      await this.page.keyboard.press('Escape');
    } 
  }

  async verifyChangingBannerSlides() {
    
const slide = await this.changingElement;

  // 1. पहिला बॅनर
  await expect(slide).toHaveAttribute('alt', 'humsafar_jodhpur_route');
  await expect(slide).toHaveScreenshot('humsafar_jodhpur_route.png');

  // 2. दुसरा बॅनर येईपर्यंत वाट पाहा (alt आणि src बदलल्याची खात्री करा)
  await expect(slide).toHaveAttribute('alt', '10discount');
  await expect(slide).toHaveAttribute('src', /10discount/i); // src मध्ये वेगळं नाव असेल तर तसं द्या
  await expect(slide).toHaveScreenshot('10discount.png');

  // 3. तिसरा बॅनर येईपर्यंत वाट पाहा
  await expect(slide).toHaveAttribute('alt', 'humsafarbuss');
  await expect(slide).toHaveAttribute('src', /humsafarbuss/i);
  await expect(slide).toHaveScreenshot('humsafarbuss.png');
  await this.page.keyboard.press('Escape');
  }

  async verifyDefaultJourneySelection() {
   await expect(this.OnwardJourney).toBeChecked();
   await expect(this.returnJourney).not.toBeChecked();
   await  expect(this.quickdates).toBeVisible();
   await expect(this.returnDate).not.toBeVisible();
  }

  async getListOfAllSourceCities(){
    
    const sourceCities =  this.sourceandDestinations.nth(0);
    await expect(sourceCities).toHaveText('From CityPlease Select From City');
    await expect(this.searchbutton).toBeEnabled();
   await this.fromCityInput.click();
   await expect(this.listbox).toBeVisible();
   const rawCities = await this.options.allTextContents();
   console.log('List of all source cities:' + rawCities.length);
   expect(rawCities).toHaveLength(226);
   rawCities.forEach((city) => {
    console.log(city);
   });
  }
  
  async Check_ArrowKeys(){
    await expect(this.arrowKeys).toBeVisible();
    await this.arrowKeys.click();
    await expect(this.yellowBoard).toHaveScreenshot('yellowboard.png', { maxDiffPixelRatio: 0.30 });
    await expect(this.yellowBoard).toHaveText('Please Select City');
  }

  async Verify_ReturnJourneySelection() {
    await this.returnJourney.click();
    await expect(this.OnwardJourney).not.toBeChecked();
    await expect(this.quickdates).not.toBeVisible();
    await expect(this.returnDate).toBeVisible();
    const destinationOptions = await this.destinationOptions.allTextContents();
    console.log('List of all destination cities:' + destinationOptions.length);
    console.log(destinationOptions);
    
  }
}

module.exports = { HomePage };
