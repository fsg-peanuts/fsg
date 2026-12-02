/**
 * ALLERGEN INFORMATION
 *
 * Every Fauzey product is made from peanuts (groundnut), so "Contains peanuts" is true for all of them.
 * That is the only allergen statement written here. Other allergens (for example in the chilli lime mix,
 * brittle, or collection packs) have NOT been supplied, so the site tells customers to check the pack.
 *
 * TO CONFIRM WITH FAUZEY: the exact allergen wording printed on each pack. When you have it, add it to
 * PACK_ALLERGEN_WORDING below, keyed by product code (PB, CP, CLPM, RSP, PPF, GPB, FCP, FPB). It then
 * appears automatically on that product's page, labelled "As printed on the pack".
 */
export const ALLERGEN_HEADLINE = 'Contains peanuts (groundnut).';
export const ALLERGEN_SHORT = 'Contains peanuts';
export const ALLERGEN_ADVICE = 'Check the pack for the full ingredient and allergen information before you eat.';

export const PACK_ALLERGEN_WORDING: Record<string, string> = {
  // PB: 'Exact wording from the Peanut Butter pack',
};

export interface AllergenInfo { headline: string; short: string; advice: string; packWording?: string }

export function allergenInfo(productCode: string): AllergenInfo {
  return { headline: ALLERGEN_HEADLINE, short: ALLERGEN_SHORT, advice: ALLERGEN_ADVICE, packWording: PACK_ALLERGEN_WORDING[productCode] };
}
