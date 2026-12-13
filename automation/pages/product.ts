import type { Locator, Page } from '@playwright/test';

/**
 * Product page /products/<slug> [TD section 3 "Product page"].
 * Locators: automation/handoffs/S-01/02-discovery.md rows 6 to 9.
 */
export class ProductPage {
  /** spinbutton "Quantity", default "1" [02-discovery S-01 row 7] */
  readonly quantity: Locator;
  /** button "Add to cart" [02-discovery S-01 row 8] */
  readonly addToCartButton: Locator;
  /** status "<name> was added to your cart." [02-discovery S-01 row 9]; wait signal only, not asserted in S-01 */
  readonly addedStatus: Locator;

  constructor(private readonly page: Page) {
    this.quantity = page.getByRole('spinbutton', { name: 'Quantity' });
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.addedStatus = page.getByRole('status').filter({ hasText: 'was added to your cart' });
  }

  /** heading level 1 "<product name>" [02-discovery S-01 row 6] */
  heading(productName: string): Locator {
    return this.page.getByRole('heading', { level: 1, name: productName });
  }

  /**
   * Sets the "Quantity" field with fill; no Tab or Enter needed, the value is read on "Add to cart"
   * [02-discovery S-10 row 5a and section 3]. Callers check `toHaveValue` before adding.
   */
  async setQuantity(quantity: number): Promise<void> {
    await this.quantity.fill(String(quantity));
  }

  /** Clicks "Add to cart" with the quantity field left at its default [TD S-01 steps 1-2] */
  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
}
