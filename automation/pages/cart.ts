import type { Locator, Page } from '@playwright/test';

/**
 * Cart page /cart [TD section 3 "Cart"].
 * Locators: automation/handoffs/S-01/02-discovery.md rows 11 to 16;
 * promotion code and Order summary locators: automation/handoffs/S-04/02-discovery.md section 2.
 * "Proceed to checkout" is deliberately not exposed by this page object [DEC D-25].
 */
export class CartPage {
  /** region "Cart items" [02-discovery S-01 row 11] */
  readonly items: Locator;
  /**
   * Subtotal value in the order summary [02-discovery S-01 row 16].
   * The value has no accessible label, so discovery proposes the test id.
   */
  readonly subtotal: Locator;
  /** "Total before shipping" value [02-discovery S-04 row R7; S-01 row 17] */
  readonly total: Locator;
  /**
   * Order summary: the single complementary with heading "Order summary" [02-discovery S-04 row 9].
   * Cart lines live in region "Cart items", outside this region.
   */
  readonly summary: Locator;
  /** textbox "Promotion code" [02-discovery S-04 row 10] */
  readonly promoCodeInput: Locator;
  /** button "Apply", data-testid apply-promo [02-discovery S-04 row 11] */
  readonly applyPromoButton: Locator;
  /** paragraph "Applied: <CODE> Remove" inside the Order summary [02-discovery S-04 row 12] */
  readonly appliedCodeParagraph: Locator;
  /** "Remove" button of the applied code, scoped to the "Applied:" paragraph [02-discovery S-04 row 13] */
  readonly removePromoButton: Locator;
  /** "Discount" row label in the Order summary, present only while a code is applied [02-discovery S-04 row 14a] */
  readonly discountLabel: Locator;
  /**
   * Every money amount in the Order summary, optional leading minus (hyphen-minus or U+2212)
   * [02-discovery S-04 row 15 and O-S04-1]. Anchored, so only the value elements match.
   */
  readonly summaryMoneyAmounts: Locator;
  /** status live region in the Order summary [02-discovery S-04 rows 16-17]; wait signal only, never asserted */
  readonly promoStatus: Locator;
  /**
   * Discount value in the Order summary: the only amount with a leading minus (hyphen-minus or U+2212)
   * [02-discovery S-10 row R11 (codegen `getByText('-€')`); S-04 row 14b, O-S04-1].
   * Matches any amount, so a failed value assertion reports the displayed discount.
   */
  readonly discountAmount: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByRole('region', { name: 'Cart items' });
    this.subtotal = page.getByTestId('cart-subtotal');
    this.total = page.getByTestId('cart-total');
    this.summary = page
      .getByRole('complementary')
      .filter({ has: page.getByRole('heading', { name: 'Order summary' }) });
    this.promoCodeInput = page.getByRole('textbox', { name: 'Promotion code' });
    this.applyPromoButton = page.getByTestId('apply-promo');
    this.appliedCodeParagraph = this.summary.getByRole('paragraph').filter({ hasText: 'Applied:' });
    this.removePromoButton = this.appliedCodeParagraph.getByRole('button', { name: 'Remove' });
    this.discountLabel = this.summary.getByText('Discount', { exact: true });
    this.summaryMoneyAmounts = this.summary.getByText(/^[-−]?€\d+\.\d{2}$/);
    this.promoStatus = this.summary.getByRole('status');
    this.discountAmount = this.summary.getByText(/^[-−]€\d+\.\d{2}$/);
  }

  /** Applied code text (strong) inside the Order summary [02-discovery S-04 row 12] */
  appliedCode(code: string): Locator {
    return this.summary.getByText(code, { exact: true });
  }

  /**
   * Row labels that D-26 forbids in the cart ("Shipping", "Tax", "Tax (20%)", with or without a colon).
   * Anchored, so "Total before shipping" and the note "Shipping and tax are calculated at checkout."
   * do not match [01-analysis note B point 2; 02-discovery S-04 section 2.3].
   */
  forbiddenSummaryLabels(): Locator {
    return this.summary.getByText(/^\s*(shipping|tax)(\s*\(\s*\d+\s*%\s*\))?\s*:?\s*$/i);
  }

  /** Types a code into "Promotion code" and selects "Apply" [TD S-04 step 2; 02-discovery S-04 section 3] */
  async applyPromoCode(code: string): Promise<void> {
    await this.promoCodeInput.fill(code);
    await this.applyPromoButton.click();
  }

  /** Selects "Remove" next to the applied code (never the cart-line Remove) [TD S-04 step 3; 02-discovery S-04 row 13] */
  async removePromoCode(): Promise<void> {
    await this.removePromoButton.click();
  }

  async goto(): Promise<void> {
    await this.page.goto('/cart'); // URL from 02-discovery S-01 section 3
  }

  /** Cart line scoped by product name: article with heading <name> [02-discovery S-01 row 12] */
  line(productName: string): Locator {
    return this.items
      .getByRole('article')
      .filter({ has: this.page.getByRole('heading', { name: productName, exact: true }) });
  }

  /** Product name heading inside the cart items region [02-discovery S-01 row 13] */
  lineHeading(productName: string): Locator {
    return this.items.getByRole('heading', { name: productName, exact: true });
  }

  /** spinbutton "Quantity" on one line [02-discovery S-01 row 14] */
  lineQuantity(productName: string): Locator {
    return this.line(productName).getByRole('spinbutton', { name: 'Quantity' });
  }

  /** button "Remove" on one line [02-discovery S-01 row 15] */
  lineRemoveButton(productName: string): Locator {
    return this.line(productName).getByRole('button', { name: 'Remove' });
  }

  /**
   * Sets a line quantity and leaves the field, as TD section 3 describes
   * ("a change is applied when you leave the field"). Tab is pressed even though
   * discovery O-S01-1 saw the update already after fill; callers wait on visible signals.
   */
  async setLineQuantity(productName: string, quantity: number): Promise<void> {
    const field = this.lineQuantity(productName);
    await field.fill(String(quantity));
    await field.press('Tab');
  }

  async removeLine(productName: string): Promise<void> {
    await this.lineRemoveButton(productName).click();
  }
}
