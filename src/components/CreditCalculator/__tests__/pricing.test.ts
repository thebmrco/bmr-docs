import { describe, expect, it } from 'vitest'
import {
  ITEMS,
  MAX_QUANTITY,
  TIERS,
  cleanQuantity,
  estimate,
  formatCredits,
  formatEuro,
  fromQuery,
  offerEmail,
  tierFor,
  tierRange,
  toQuery,
} from '../lib/pricing'

describe('tiers', () => {
  it('follow each other without a gap or an overlap', () => {
    expect(TIERS[0].from).toBe(1)
    for (let i = 1; i < TIERS.length; i++) {
      expect(TIERS[i].from).toBe(TIERS[i - 1].to! + 1)
    }
    expect(TIERS[TIERS.length - 1].to).toBeNull()
  })

  it('get cheaper as the volume grows', () => {
    for (let i = 1; i < TIERS.length; i++) {
      expect(TIERS[i].price).toBeLessThan(TIERS[i - 1].price)
    }
  })

  it('pick the published price at every boundary', () => {
    const at = (credits: number) => tierFor(credits).price
    expect(at(1)).toBe(120)
    expect(at(49)).toBe(120)
    expect(at(50)).toBe(110)
    expect(at(249)).toBe(110)
    expect(at(250)).toBe(105)
    expect(at(999)).toBe(105)
    expect(at(1000)).toBe(100)
    expect(at(25000)).toBe(100)
  })

  it('keep 200 to 249 credits in Tier 2', () => {
    // The first draft of the pricing sheet switched to the €105 price at 200 credits; the published tier starts at 250.
    expect(tierFor(200).price).toBe(110)
    expect(tierFor(249).price).toBe(110)
  })

  it('show Tier 1 when nothing is chosen yet', () => {
    expect(tierFor(0).tier).toBe(1)
  })

  it('read as the published table', () => {
    expect(TIERS.map(tierRange)).toEqual(['1–49 credits', '50–249 credits', '250–999 credits', '1,000+ credits'])
  })
})

describe('estimate', () => {
  it('starts from four creator seats, as in the pricing sheet', () => {
    const start = Object.fromEntries(ITEMS.map((item) => [item.id, item.start ?? 0]))
    const result = estimate(start)
    expect(result.totalCredits).toBe(40)
    expect(result.tier.price).toBe(120)
    expect(result.annual).toBe(4800)
    expect(result.monthly).toBe(400)
  })

  it('charges the whole volume at one price, not only the credits above a threshold', () => {
    // 5 seats = 50 credits = Tier 2 for all of them: 50 × €110, not 49 × €120 + 1 × €110.
    const result = estimate({ 'creator-seat': 5 })
    expect(result.totalCredits).toBe(50)
    expect(result.annual).toBe(5500)
  })

  it('adds annual and one-time items into one yearly total', () => {
    const result = estimate({
      'creator-seat': 12, // 120
      'catalog-starter': 1, // 20
      'catalog-extra': 4, // 20
      'model-3d': 10, // 30
      'acoustic-design': 5, // 10
      onboarding: 8, // 16
      support: 2, // 4
      integrations: 3, // 6
    })
    expect(result.totalCredits).toBe(226)
    expect(result.tier.tier).toBe(2)
    expect(result.annual).toBe(226 * 110)
    expect(result.monthly).toBeCloseTo((226 * 110) / 12, 10)
  })

  it('moves to the next tier exactly at its first credit', () => {
    expect(estimate({ 'creator-seat': 25 }).annual).toBe(250 * 105) // 250 credits
    expect(estimate({ 'creator-seat': 24, onboarding: 5 }).annual).toBe(250 * 105) // 240 + 10 = 250
    expect(estimate({ 'creator-seat': 24, onboarding: 4 }).annual).toBe(248 * 110) // 240 + 8 = 248
    expect(estimate({ 'creator-seat': 100 }).annual).toBe(1000 * 100)
  })

  it('costs nothing for no quantities', () => {
    const result = estimate({})
    expect(result.totalCredits).toBe(0)
    expect(result.annual).toBe(0)
    expect(result.lines).toHaveLength(ITEMS.length)
  })

  it('keeps the per-line credits next to each item', () => {
    const result = estimate({ 'model-3d': 7 })
    const line = result.lines.find((l) => l.item.id === 'model-3d')!
    expect(line.quantity).toBe(7)
    expect(line.credits).toBe(21)
  })
})

describe('cleanQuantity', () => {
  it('keeps whole numbers', () => {
    expect(cleanQuantity(0)).toBe(0)
    expect(cleanQuantity(12)).toBe(12)
  })

  it('rounds down fractions and lifts negatives to 0', () => {
    expect(cleanQuantity(2.9)).toBe(2)
    expect(cleanQuantity(-4)).toBe(0)
  })

  it('turns anything that is not a number into 0', () => {
    expect(cleanQuantity(NaN)).toBe(0)
    expect(cleanQuantity(Infinity)).toBe(0)
  })

  it('stops at the limit', () => {
    expect(cleanQuantity(MAX_QUANTITY + 1)).toBe(MAX_QUANTITY)
  })
})

describe('formatting', () => {
  it('writes euros with a thousands separator and cents only when there are some', () => {
    expect(formatEuro(0)).toBe('€0')
    expect(formatEuro(400)).toBe('€400')
    expect(formatEuro(4800)).toBe('€4,800')
    expect(formatEuro(1234567)).toBe('€1,234,567')
    expect(formatEuro(1191.6666667)).toBe('€1,191.67')
    expect(formatEuro(0.5)).toBe('€0.50')
  })

  it('writes credit counts with a thousands separator', () => {
    expect(formatCredits(40)).toBe('40')
    expect(formatCredits(1000)).toBe('1,000')
  })
})

describe('saving and forwarding', () => {
  it('writes only the lines that are not 0 into the link', () => {
    expect(toQuery({ 'creator-seat': 4, 'model-3d': 10, support: 0 })).toBe('?creator-seat=4&model-3d=10')
    expect(toQuery({})).toBe('')
  })

  it('reads a saved link back into the same quantities', () => {
    const quantities = { 'creator-seat': 12, onboarding: 8 }
    const read = fromQuery(toQuery(quantities))!
    expect(read['creator-seat']).toBe(12)
    expect(read.onboarding).toBe(8)
    expect(read['model-3d']).toBe(0)
    expect(estimate(read).annual).toBe(estimate(quantities).annual)
  })

  it('leaves an ordinary visit alone and tidies odd values', () => {
    expect(fromQuery('')).toBeNull()
    expect(fromQuery('?utm_source=mail')).toBeNull()
    const read = fromQuery('?creator-seat=-3&model-3d=2.7&support=abc')!
    expect(read['creator-seat']).toBe(0)
    expect(read['model-3d']).toBe(2)
    expect(read.support).toBe(0)
  })

  it('puts every chosen line, the totals and the link into the offer email', () => {
    const result = estimate({ 'creator-seat': 5, 'model-3d': 2 })
    const { subject, body } = offerEmail(result, 'https://example.test/licensing?creator-seat=5&model-3d=2')
    expect(subject).toBe('Offer request: 56 BMR credits per year')
    expect(body).toContain('- Creator seat (Admin / Designer): 5 × 10 credits = 50 credits')
    expect(body).toContain('- 3D model creation: 2 × 3 credits = 6 credits')
    expect(body).toContain('Annual cost: €6,160')
    expect(body).toContain('Estimate: https://example.test/licensing?creator-seat=5&model-3d=2')
    expect(body).not.toContain('Support:')
  })
})
