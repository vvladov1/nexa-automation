import { test, expect } from '@playwright/test';
import { products } from '../data/products';
import { promotions } from '../data/promotions';
import { Header } from '../pages/header';
import { CataloguePage } from '../pages/catalogue';
import { ProductPage } from '../pages/product';
import { CartPage } from '../pages/cart';

/**
 * S-04 Guest applies and removes WELCOME10.
 * Suite: Smoke | Type: Positive | Technique: State transition | Priority: High [TD S-04].
 * Guest only, fresh browser context per test (Playwright default); no sign-in, no checkout [DEC D-25].
 * Expected values: automation/handoffs/S-04/01-analysis.md section 2 (copied, never adjusted).
 * Locators and wait signals: automation/handoffs/S-04/02-discovery.md sections 2 and 3
 * (plus S-01 02-discovery for header, catalogue and product page).
 * Status messages after Apply / Remove are not asserted (no source requires them, 01-analysis);
 * the test waits on cart-total values instead.
 */

const luma = products.lumaSmartBulbStarterKit; // TTD catalogue: €44.99 (4499 cents)
const welcome10 = promotions.welcome10; // TTD "Promotion codes"; DEC D-02

// Discount amount is €4.50 (4499 x 10 / 100 = 449.9 -> half up -> 450 cents) [DEC D-02, D-03, D-27; TD S-04].
// The page shows it with a leading minus "-€4.50" (02-discovery O-S04-1). The sign is matched as
// presentation only (hyphen-minus or U+2212); the amount 4.50 is not changed.
const DISCOUNT_4_50_DISPLAYED = /^[-−]€4\.50$/;

test('S-04 Guest applies and removes WELCOME10', async ({ page }) => {
  const header = new Header(page);
  const catalogue = new CataloguePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);

  await test.step('Pre: guest, empty cart, header shows "Cart (0)"', async () => {
    await catalogue.goto();
    // TD S-04 preconditions; DEC D-13; 01-analysis row Pre
    await expect(header.cartLink).toHaveText('Cart (0)');
  });

  await test.step('TD step 1: add 1 Luma Smart Bulb Starter Kit and open the cart', async () => {
    await catalogue.openProduct(luma.name);
    await expect(product.heading(luma.name)).toBeVisible(); // navigation check, not a result assertion
    await product.addToCart();
    await expect(header.cartLink).toHaveText('Cart (1)'); // wait signal [02-discovery S-04 section 3], not an S-04 result
    await header.openCart();
    // TD S-04 exp. 1; PRD US-07 AC1, AC6; TTD catalogue; 01-analysis row 1 subtotal (4499 cents)
    await expect(cart.subtotal).toHaveText('€44.99');
    // TD S-04 exp. 1; DEC D-04; 01-analysis row 1 total (4499 - 0 = 4499 cents; total equals subtotal)
    await expect(cart.total).toHaveText('€44.99');
    // TD S-04 exp. 1 "no discount"; DEC D-04; 01-analysis row 1 + note A: Discount row absent [O-S01-2]
    await expect(cart.discountLabel).toHaveCount(0);
  });

  await test.step('TD step 2: enter WELCOME10 in "Promotion code" and select "Apply"', async () => {
    await cart.applyPromoCode(welcome10.code);
    // TD S-04 exp. 2; PRD US-08 AC2; DEC D-04; TA C-11, C-17; 01-analysis row 2 total (4499 - 450 = 4049 cents)
    // Also the update signal after Apply [02-discovery S-04 section 3].
    await expect(cart.total).toHaveText('€40.49');
    // TD S-04 exp. 2; PRD US-08 AC2; DEC D-02; TA C-17; 01-analysis row 2 applied code
    await expect(cart.appliedCodeParagraph).toHaveCount(1);
    await expect(cart.appliedCodeParagraph.getByText(welcome10.code, { exact: true })).toBeVisible();
    // TD S-04 exp. 2; PRD US-07 AC6; TA C-11; 01-analysis row 2 subtotal unchanged (4499 cents)
    await expect(cart.subtotal).toHaveText('€44.99');
    // TD S-04 exp. 2; PRD US-08 AC2; DEC D-02, D-03, D-27; TA C-17; 01-analysis row 2 discount €4.50 (450 cents)
    await expect(cart.discountLabel).toHaveCount(1);
    await expect(cart.summary.getByText(DISCOUNT_4_50_DISPLAYED)).toBeVisible();

    // TD S-04 exp. 2 "no shipping amount and no tax amount in the cart"; DEC D-04, D-26; PRD US-07 AC6; TA C-11;
    // 01-analysis row 2 + note B points 1 and 2.
    // (1) The Order summary holds exactly the three allowed amounts: subtotal €44.99, discount €4.50, total €40.49.
    await expect(cart.summaryMoneyAmounts).toHaveCount(3);
    const amounts = (await cart.summaryMoneyAmounts.allTextContents()).map((text) => text.trim());
    expect(amounts).toHaveLength(3);
    expect(amounts).toEqual(
      expect.arrayContaining(['€44.99', expect.stringMatching(DISCOUNT_4_50_DISPLAYED), '€40.49']),
    );
    // (2) No row labelled "Shipping", "Tax" or "Tax (20%)"; "Total before shipping" and the note are allowed.
    await expect(cart.forbiddenSummaryLabels()).toHaveCount(0);
    await expect(cart.summary.getByText('Shipping', { exact: true })).toHaveCount(0);
    await expect(cart.summary.getByText('Tax', { exact: true })).toHaveCount(0);
    await expect(cart.summary.getByText('Tax (20%)', { exact: true })).toHaveCount(0);
  });

  await test.step('TD step 3: select "Remove" next to the applied code', async () => {
    await cart.removePromoCode(); // scoped Remove in the "Applied:" paragraph, never the cart-line Remove
    // TD S-04 exp. 3; PRD US-08 AC4; DEC D-04; TA C-24; 01-analysis row 3 total restored (4499 cents)
    // Also the update signal after removal [02-discovery S-04 section 3].
    await expect(cart.total).toHaveText('€44.99');
    // TD S-04 exp. 3 "No applied code"; PRD US-08 AC4; TA C-24; 01-analysis row 3 no applied code
    await expect(cart.appliedCodeParagraph).toHaveCount(0);
    await expect(cart.appliedCode(welcome10.code)).toHaveCount(0);
    // TD S-04 exp. 3 "no discount"; PRD US-08 AC4; TA C-24; 01-analysis row 3 + note A: Discount row absent [O-S04-3]
    await expect(cart.discountLabel).toHaveCount(0);
  });

  await test.step('Cleanup (not asserted): remove the Luma line after the code is removed [01-analysis data table; TA B-05]', async () => {
    await cart.removeLine(luma.name);
    await expect(header.cartLink).toHaveText('Cart (0)'); // wait signal only [02-discovery S-04 section 3]
  });
});
