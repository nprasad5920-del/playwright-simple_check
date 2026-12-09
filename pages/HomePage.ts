import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly header;
  readonly logo;
  readonly relatedQuestions;
  readonly phoneNumber;
  readonly paymentIssues;
  readonly paymentNumber;
  readonly loginButton;
  readonly popUpbanner;
  readonly changingElement;
  readonly OnwardJourney;
  readonly returnJourney;
  readonly quickdates;
  readonly returnDate;
  readonly sourceandDestinations;
  readonly searchbutton;
  readonly fromCityInput;
  readonly listbox;
  readonly options;
  readonly arrowKeys;
  readonly yellowBoard;
  readonly destionation;
  readonly destinationListbox;
  readonly destinationOptions;

  constructor(page: Page) {
    super(page);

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
    this.sourceandDestinations = page.locator('.bokinginputwrap .inputdata');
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

  async ifpoupexistCloseIfPresent(): Promise<void> {
    if (await this.changingElement.isVisible({ timeout: 2000 }).catch(() => false)) {
      await this.page.keyboard.press('Escape');
    }
  }

  async verifyChangingBannerSlides(): Promise<void> {
    const slide = this.changingElement;

    await expect(slide).toHaveAttribute('alt', 'humsafar_jodhpur_route');
    await expect(slide).toHaveScreenshot('humsafar_jodhpur_route.png');

    await expect(slide).toHaveAttribute('alt', '10discount');
    await expect(slide).toHaveAttribute('src', /10discount/i);
    await expect(slide).toHaveScreenshot('10discount.png');

    await expect(slide).toHaveAttribute('alt', 'humsafarbuss');
    await expect(slide).toHaveAttribute('src', /humsafarbuss/i);
    await expect(slide).toHaveScreenshot('humsafarbuss.png');
    await this.page.keyboard.press('Escape');
  }

  async verifyDefaultJourneySelection(): Promise<void> {
    await expect(this.OnwardJourney).toBeChecked();
    await expect(this.returnJourney).not.toBeChecked();
    await expect(this.quickdates).toBeVisible();
    await expect(this.returnDate).not.toBeVisible();
  }

  async getListOfAllSourceCities(): Promise<void> {
    const sourceCities = this.sourceandDestinations.nth(0);
    await expect(sourceCities).toHaveText('From CityPlease Select From City');
    await expect(this.searchbutton).toBeEnabled();
    await this.fromCityInput.click();
    await expect(this.listbox).toBeVisible();

    const rawCities = await this.options.allTextContents();
    console.log(`List of all source cities:${rawCities.length}`);
    expect(rawCities).toHaveLength(226);
    rawCities.forEach((city) => console.log(city));
  }

  async Check_ArrowKeys(): Promise<void> {
    await expect(this.arrowKeys).toBeVisible();
    await this.arrowKeys.click();
    await expect(this.yellowBoard).toHaveScreenshot('yellowboard.png', { maxDiffPixelRatio: 0.30 });
    await expect(this.yellowBoard).toHaveText('Please Select City');
  }

  async Verify_ReturnJourneySelection(): Promise<void> {
    await this.returnJourney.click();
    await expect(this.OnwardJourney).not.toBeChecked();
    await expect(this.quickdates).not.toBeVisible();
    await expect(this.returnDate).toBeVisible();

    const destinationOptions = await this.destinationOptions.allTextContents();
    console.log(`List of all destination cities:${destinationOptions.length}`);
    destinationOptions.forEach((city) => console.log(city));
  }
}
