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

/*
 * Saving and forwarding an estimate. The site has no server, so an estimate lives in its link: every
 * quantity that is not 0 becomes a query parameter named after the item id (?creator-seat=4&model-3d=10).
 * The link reopens the calculator with the same quantities, and the offer email carries both the lines
 * and the link, so BMR sees exactly what the reader worked out.
 */

/** Where "Request an offer" sends the estimate. */
export const OFFER_EMAIL = 'office@bettermeetingrooms.com'

/** Quantities → '?creator-seat=4&model-3d=10'. Lines at 0 are left out; no lines gives ''. */
export function toQuery(quantities: Record<string, number>): string {
  const params = new URLSearchParams()
  for (const item of ITEMS) {
    const quantity = cleanQuantity(quantities[item.id] ?? 0)
    if (quantity > 0) params.set(item.id, String(quantity))
  }
  const query = params.toString()
  return query ? `?${query}` : ''
}

/**
 * A link's query → quantities for every item, or null when the link names no item (an ordinary visit,
 * which keeps the calculator's example quantities). Unknown parameters are ignored; an item missing from
 * a saved link counts as 0.
 */
export function fromQuery(search: string): Record<string, number> | null {
  const params = new URLSearchParams(search)
  if (!ITEMS.some((item) => params.has(item.id))) return null
  return Object.fromEntries(ITEMS.map((item) => [item.id, cleanQuantity(Number(params.get(item.id) ?? 0))]))
}

/** The subject and plain-text body of the offer request, ready for a mailto: link. */
export function offerEmail(result: Estimate, link: string): { subject: string; body: string } {
  const lines = result.lines
    .filter((line) => line.quantity > 0)
    .map((line) => `- ${line.item.label}: ${line.quantity} × ${line.item.credits} credits = ${formatCredits(line.credits)} credits`)
  const body = [
    'Hello BMR,',
    '',
    'Please send us an offer for the following:',
    '',
    ...(lines.length ? lines : ['- (no items chosen yet)']),
    '',
    `Total credits per year: ${formatCredits(result.totalCredits)}`,
    `Cost per credit: ${formatEuro(result.tier.price)} (Tier ${result.tier.tier})`,
    `Annual cost: ${formatEuro(result.annual)}`,
    `Monthly equivalent: ${formatEuro(result.monthly)}`,
    '',
    `Estimate: ${link}`,
    '',
    'Company:',
    'Contact person:',
    '',
  ].join('\n')
  return { subject: `Offer request: ${formatCredits(result.totalCredits)} BMR credits per year`, body }
}
