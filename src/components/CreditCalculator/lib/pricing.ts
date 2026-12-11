/**
 * BMR credit prices — the one place the BMR Licensing page reads them from.
 *
 * docs/licensing/index.mdx shows the tier table (<CreditTiers />), the fact grid (<CreditFacts />) and
 * the calculator (<CreditCalculator />). All three are built from the data below, so a price changed
 * here changes everywhere on the page, and the table can never disagree with the calculator.
 *
 * One price applies to the whole year: the total number of credits picks the tier, and every credit
 * is charged at that tier's price — not only the credits above the threshold.
 */

export type Tier = {
  tier: number
  /** The lowest credit total in this tier. */
  from: number
  /** The highest credit total in this tier. null for the top tier, which has no upper limit. */
  to: number | null
  /** Euro per credit. */
  price: number
}

/** Ordered from the smallest volume to the largest. `from` must follow the previous tier's `to`. */
export const TIERS: readonly Tier[] = [
  { tier: 1, from: 1, to: 49, price: 120 },
  { tier: 2, from: 50, to: 249, price: 110 },
  { tier: 3, from: 250, to: 999, price: 105 },
  { tier: 4, from: 1000, to: null, price: 100 },
]

export type Billing = 'annual' | 'one-time'

export type Item = {
  id: string
  label: string
  /** Credits for one unit. */
  credits: number
  /** What one unit is, as the page says it: 'per seat, per year'. */
  per: string
  billing: Billing
  /** The quantity the calculator starts with. 0 when left out. */
  start?: number
}

export const ITEMS: readonly Item[] = [
  { id: 'creator-seat', label: 'Creator seat (Admin / Designer)', credits: 10, per: 'per seat, per year', billing: 'annual', start: 4 },
  { id: 'catalog-starter', label: 'Catalog Module Starter (5 catalogs)', credits: 20, per: 'per year', billing: 'annual' },
  { id: 'catalog-extra', label: 'Additional catalog', credits: 5, per: 'per catalog, per year', billing: 'annual' },
  { id: 'model-3d', label: '3D model creation', credits: 3, per: 'per model', billing: 'one-time' },
  { id: 'acoustic-design', label: 'Acoustic product design', credits: 2, per: 'per hour', billing: 'one-time' },
  { id: 'onboarding', label: 'Onboarding', credits: 2, per: 'per hour', billing: 'one-time' },
  { id: 'support', label: 'Support', credits: 2, per: 'per hour', billing: 'one-time' },
  { id: 'integrations', label: 'Integrations', credits: 2, per: 'per hour', billing: 'one-time' },
]

/** The two parts of BMR licensing, in the order the calculator lists them. */
export const GROUPS: readonly { billing: Billing; title: string; note: string }[] = [
  { billing: 'annual', title: 'Annual', note: 'Platform access and your custom catalogs' },
  { billing: 'one-time', title: 'One-time', note: 'Optional expert services, pay as you go' },
]

/** The largest quantity the calculator accepts on one line. */
export const MAX_QUANTITY = 9999

/** A quantity the calculator can use: a whole number from 0 to MAX_QUANTITY. Anything else becomes 0 or the nearest limit. */
export function cleanQuantity(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.min(MAX_QUANTITY, Math.max(0, Math.floor(value)))
}

/** The tier that a yearly credit total falls into. A total of 0 shows Tier 1, where the price is highest. */
export function tierFor(totalCredits: number): Tier {
  for (let i = TIERS.length - 1; i >= 0; i--) {
    if (totalCredits >= TIERS[i].from) return TIERS[i]
  }
  return TIERS[0]
}

export type Line = { item: Item; quantity: number; credits: number }

export type Estimate = {
  lines: Line[]
  totalCredits: number
  tier: Tier
  /** What the year costs: every credit at the price of the tier the total falls into. */
  annual: number
  /** The annual cost spread over 12 months. Not rounded; formatEuro rounds it for display. */
  monthly: number
}

/** Quantities by item id. An item that is missing counts as 0. */
export function estimate(quantities: Record<string, number>): Estimate {
  const lines = ITEMS.map((item) => {
    const quantity = cleanQuantity(quantities[item.id] ?? 0)
    return { item, quantity, credits: item.credits * quantity }
  })
  const totalCredits = lines.reduce((sum, line) => sum + line.credits, 0)
  const tier = tierFor(totalCredits)
  const annual = totalCredits * tier.price
  return { lines, totalCredits, tier, annual, monthly: annual / 12 }
}

/** 1234567 → '1,234,567'. Written out so the server and the browser always agree. */
export function formatCredits(count: number): string {
  return String(count).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/** 4800 → '€4,800'; 1191.6667 → '€1,191.67'. Cents appear only when there are some. */
export function formatEuro(amount: number): string {
  const cents = Math.round(amount * 100)
  const whole = Math.floor(cents / 100)
  const rest = cents % 100
  return `€${formatCredits(whole)}${rest ? `.${String(rest).padStart(2, '0')}` : ''}`
}

/** '1–49 credits', '1,000+ credits'. */
export function tierRange(tier: Tier): string {
  return tier.to === null
    ? `${formatCredits(tier.from)}+ credits`
    : `${formatCredits(tier.from)}–${formatCredits(tier.to)} credits`
}
