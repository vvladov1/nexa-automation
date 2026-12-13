import type { Locator, Page } from '@playwright/test';

/**
 * Catalogue page /products [TD section 3 "Catalogue"].
 * Locators: automation/handoffs/S-01/02-discovery.md rows 4 and 5.
 */
export class CataloguePage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/products'); // URL from 02-discovery S-01 row 3
  }

  /** Product card: article with a heading of the product name [02-discovery S-01 row 4] */
  card(productName: string): Locator {
    return this.page
      .getByRole('article')
      .filter({ has: this.page.getByRole('heading', { name: productName }) });
  }

  /**
   * Opens a product page through the card's heading link.
   * exact: true because the image link "View <name>" also matches otherwise [02-discovery S-01 row 5].
   */
  async openProduct(productName: string): Promise<void> {
    await this.page.getByRole('link', { name: productName, exact: true }).click();
  }
}
