import { test, expect } from '@playwright/test';
import { products } from '../data/products';
import { promotions } from '../data/promotions';
import { Header } from '../pages/header';
import { CataloguePage } from '../pages/catalogue';
import { ProductPage } from '../pages/product';
import { CartPage } from '../pages/cart';

/**
 * S-10 WELCOME10 discount with half a cent is rounded up.
 * Suite: Regression | Type: Boundary | Technique: Boundary value analysis | Priority: High [TD S-10]; TA C-32.
 * Guest only, fresh browser context per test (Playwright default); no sign-in, no checkout [DEC D-25].
 * Expected values: automation/handoffs/S-10/01-analysis.md section 2 (copied, never adjusted).
 * Locators and wait signals: automation/handoffs/S-10/02-discovery.md sections 2 and 3
 * (plus S-01 / S-04 02-discovery for header, catalogue, product page and cart).
 *
 * Stock is not checked: it is a precondition only (TA B-06) and the page currently shows TTD + 100 (O-S10-1).
 * After Apply the test waits on the status text, not on the total, so a wrong total is reported with its
 * displayed value instead of a timeout (02-discovery S-10 section 3; O-S10-2). Discount and total are soft
 * assertions so both are reported and the cleanup still runs.
 */

const luma = products.lumaSmartBulbStarterKit; // TTD catalogue: €44.99 (4499 cents)
const welcome10 = promotions.welcome10; // TTD "Promotion codes"; DEC D-02
const QUANTITY = 5; // TD S-10 step 1 and data: "5 Luma Smart Bulb Starter Kit"

// Status texts: wait signals only, never asserted as results [02-discovery S-10 section 2.3 and 3; O-S04-2]
const APPLIED_STATUS = 'WELCOME10 applied: 10% off your order.';
const REMOVED_STATUS = 'WELCOME10 removed. Your undiscounted total has been restored.';

// Discount €22.50: 22495 x 10 / 100 = 2249.5 -> half up -> 2250 cents (not €22.49) [DEC D-02, D-03, D-27; TD S-10].
// Shown with a leading minus "-€22.50" (O-S04-1); the sign is matched as presentation only
// (hyphen-minus or U+2212). The amount 22.50 is not changed.
const DISCOUNT_22_50_DISPLAYED = /^[-−]€22\.50$/;

test('S-10 WELCOME10 discount with half a cent is rounded up', async ({ page }) => {
  const header = new Header(page);
  const catalogue = new CataloguePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);

  await test.step('Pre: guest, empty cart, header shows "Cart (0)"', async () => {
    await catalogue.goto();
    // TD S-10 preconditions; DEC D-13; 01-analysis row Pre
    await expect(header.cartLink).toHaveText('Cart (0)');
  });

  await test.step('TD step 1: add 5 Luma Smart Bulb Starter Kit and open the cart', async () => {
    await catalogue.openProduct(luma.name);
    await expect(product.heading(luma.name)).toBeVisible(); // navigation check, not a result assertion
    await product.setQuantity(QUANTITY);
    await expect(product.quantity).toHaveValue(String(QUANTITY)); // input check [02-discovery S-10 row 5a]
    await product.addToCart();
    // wait signal only [02-discovery S-10 row 6 and section 3; O-S10-4], not an S-10 result
    await expect(header.cartLink).toHaveText(Header.cartText(QUANTITY));
    await header.openCart();
    // TD S-10 exp. 1; PRD US-07 AC1, AC6; TTD catalogue; TA C-32; 01-analysis row 1 (5 x 4499 = 22495 cents)
    await expect(cart.subtotal).toHaveText('€224.95');
  });

  await test.step('TD step 2: enter WELCOME10 in "Promotion code" and select "Apply"', async () => {
    await cart.applyPromoCode(welcome10.code);
    // Update signal after Apply, not a result [02-discovery S-10 section 3]
    await expect(cart.promoStatus).toHaveText(APPLIED_STATUS);

    // TD S-10 exp. 2; PRD US-08 AC2; DEC D-02, D-03, D-27; TA C-32; 01-analysis row 2 discount
    // €22.50 (2250 cents, not €22.49). Located by its minus sign, so a failure shows the displayed amount.
    await expect.soft(cart.discountAmount).toHaveText(DISCOUNT_22_50_DISPLAYED);

    // TD S-10 exp. 2; PRD US-08 AC2; DEC D-04, D-27; TA C-32; 01-analysis row 2 total
    // €202.45 (22495 - 2250 = 20245 cents). Kept as expected even though discovery saw €202.46 (O-S10-2).
    await expect.soft(cart.total).toHaveText('€202.45');
  });

  await test.step('Cleanup (not asserted): remove the code with its own Remove, then the Luma line [01-analysis data table; TA B-05]', async () => {
    await cart.removePromoCode(); // scoped Remove in the "Applied:" paragraph, never the cart-line Remove
    await expect(cart.promoStatus).toHaveText(REMOVED_STATUS); // wait signal only [02-discovery S-10 section 3]
    await expect(cart.appliedCodeParagraph).toHaveCount(0); // wait signal only
    await cart.removeLine(luma.name);
    await expect(header.cartLink).toHaveText('Cart (0)'); // wait signal only [02-discovery S-10 section 3]
  });
});
