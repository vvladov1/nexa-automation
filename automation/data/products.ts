/**
 * Catalogue products used by the automated scenarios.
 * Source: TTD "Catalogue baseline after reset"
 * (../ai-powered-testing-course-main/docs/requirements/TRAINING-TEST-DATA.md).
 * Slugs: seen in the browser, automation/handoffs/S-01/02-discovery.md row 5.
 * Prices are kept in integer cents; display strings are in euro format as shown in TD.
 */
export interface Product {
  /** Exact product name [TTD catalogue] */
  name: string;
  /** URL slug under /products/ [02-discovery S-01 row 5] */
  slug: string;
  /** Unit price in cents [TTD catalogue] */
  priceCents: number;
  /** Stock after reset [TTD catalogue]; not asserted, precondition only */
  resetStock: number;
}

export const products = {
  // TTD "Catalogue baseline after reset": Halo Mini Smart Speaker, €59.99, stock 24
  haloMiniSmartSpeaker: {
    name: 'Halo Mini Smart Speaker',
    slug: 'halo-mini-smart-speaker',
    priceCents: 5999,
    resetStock: 24,
  },
  // TTD "Catalogue baseline after reset": Luma Smart Bulb Starter Kit, €44.99, stock 12
  lumaSmartBulbStarterKit: {
    name: 'Luma Smart Bulb Starter Kit',
    slug: 'luma-smart-bulb-starter-kit',
    priceCents: 4499,
    resetStock: 12,
  },
} as const satisfies Record<string, Product>;
