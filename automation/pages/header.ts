import type { Locator, Page } from '@playwright/test';

/**
 * Site header [TD section 3 "Header"].
 * Locators: automation/handoffs/S-01/02-discovery.md rows 1 and 3.
 * The header "Checkout" link (discovery row 2) is deliberately not exposed [DEC D-25].
 */
export class Header {
  /** Link "Cart (n)" inside navigation "Main navigation" [02-discovery S-01 row 1] */
  readonly cartLink: Locator;
  /** Link "Shop" to /products [02-discovery S-01 row 3] */
  readonly shopLink: Locator;

  constructor(private readonly page: Page) {
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    this.cartLink = nav.getByRole('link', { name: /^Cart \(\d+\)$/ });
    this.shopLink = page.getByRole('link', { name: 'Shop' });
  }

  /** Text shown by the header cart link for a given unit count, e.g. "Cart (2)" [DEC D-13] */
  static cartText(count: number): string {
    return `Cart (${count})`;
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async openShop(): Promise<void> {
    await this.shopLink.click();
  }
}
