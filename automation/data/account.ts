/**
 * Signed-in account data. Not used by S-01 (guest scenario); provided so that
 * signed-in specs read the password in one place.
 * Account: trainee03 only [DEC D-28; TTD accounts; CLAUDE.md 3.7].
 * The password is never written in code: it is read from NEXACART_TRAINEE_PASSWORD.
 */
export const TRAINEE_EMAIL = 'trainee03@nexacart.test'; // DEC D-28

export function traineePassword(): string {
  const value = process.env.NEXACART_TRAINEE_PASSWORD;
  if (!value) {
    throw new Error(
      'NEXACART_TRAINEE_PASSWORD is not set. Set it in the environment before running signed-in tests [CLAUDE.md 3.7].',
    );
  }
  return value;
}
