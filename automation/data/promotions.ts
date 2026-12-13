/**
 * Promotion codes used by the automated scenarios.
 * Source: TTD "Promotion codes"
 * (../ai-powered-testing-course-main/docs/requirements/TRAINING-TEST-DATA.md).
 * Rules: requirements/DECISIONS.md (authoritative over TTD wording, see TA B-13).
 */
export const promotions = {
  // TTD "Promotion codes": WELCOME10, 10% discount; DEC D-02 (every product, no minimum, guests allowed),
  // DEC D-03 / D-27 (10% of the item subtotal, once, half up to the cent)
  welcome10: {
    code: 'WELCOME10',
    percent: 10,
  },
} as const;
