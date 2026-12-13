import { test, expect } from '@playwright/test';
import { products } from '../data/products';
import { Header } from '../pages/header';
import { CataloguePage } from '../pages/catalogue';
import { ProductPage } from '../pages/product';
import { CartPage } from '../pages/cart';

/**
 * S-01 Cart item count and subtotal follow adds, quantity changes and removals.
 * Suite: Smoke | Type: Positive | Priority: High [TD S-01].
 * Guest only, fresh browser context per test (Playwright default); no sign-in, no checkout.
 * Expected values: automation/handoffs/S-01/01-analysis.md section 2 (copied, never adjusted).
 * Locators and wait signals: automation/handoffs/S-01/02-discovery.md sections 2 and 3.
 */

const halo = products.haloMiniSmartSpeaker; // TTD catalogue: €59.99
const luma = products.lumaSmartBulbStarterKit; // TTD catalogue: €44.99

test('S-01 Cart item count and subtotal follow adds, quantity changes and removals', async ({ page }) => {
  const header = new Header(page);
  const catalogue = new CataloguePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);

  await test.step('Pre: guest, header shows "Cart (0)"', async () => {
    await catalogue.goto();
    // TD S-01 preconditions; DEC D-13; 01-analysis row Pre
    await expect(header.cartLink).toHaveText('Cart (0)');
  });

  await test.step('TD step 1: add 1 Halo Mini Smart Speaker from its product page', async () => {
    await catalogue.openProduct(halo.name);
    await expect(product.heading(halo.name)).toBeVisible();
    await product.addToCart();
    // TD S-01 expected 1; PRD US-07 AC1; DEC D-13; 01-analysis row 1
    await expect(header.cartLink).toHaveText('Cart (1)');
  });

  await test.step('TD step 2: add 1 Luma Smart Bulb Starter Kit from its product page', async () => {
    await header.openShop();
    await catalogue.openProduct(luma.name);
    await expect(product.heading(luma.name)).toBeVisible();
    await product.addToCart();
    // TD S-01 expected 2; PRD US-07 AC1; DEC D-13; 01-analysis row 2 (count)
    await expect(header.cartLink).toHaveText('Cart (2)');
    await header.openCart();
    // TD S-01 expected 2; PRD US-07 AC1; TTD catalogue; TA C-01; 01-analysis row 2 (subtotal: 5999 + 4499 = 10498 cents)
    await expect(cart.subtotal).toHaveText('€104.98');
  });

  await test.step('TD step 3: in the cart, set Halo Mini Smart Speaker quantity to 2 and leave the field', async () => {
    // fill then Tab, as TD section 3 describes; discovery O-S01-1 notes the update may already show after fill
    await cart.setLineQuantity(halo.name, 2);
    // TD S-01 expected 3; PRD US-07 AC2; DEC D-13; TA C-02; 01-analysis row 3 (count: units, not lines)
    await expect(header.cartLink).toHaveText('Cart (3)');
    // TD S-01 expected 3; PRD US-07 AC2; TTD catalogue; TA C-02; 01-analysis row 3 (subtotal: 2 x 5999 + 4499 = 16497 cents)
    await expect(cart.subtotal).toHaveText('€164.97');
  });

  await test.step('TD step 4: select "Remove" on the Luma Smart Bulb Starter Kit line', async () => {
    await cart.removeLine(luma.name);
    // TD S-01 expected 4; PRD US-07 AC2; 01-analysis row 4 (line absent)
    await expect(cart.lineHeading(luma.name)).toHaveCount(0);
    // TD S-01 expected 4; DEC D-13; 01-analysis row 4 (count)
    await expect(header.cartLink).toHaveText('Cart (2)');
    // TD S-01 expected 4; PRD US-07 AC2; TTD catalogue; 01-analysis row 4 (subtotal: 2 x 5999 = 11998 cents)
    await expect(cart.subtotal).toHaveText('€119.98');
  });
});
