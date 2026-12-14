/**
 * The pieces of the BMR Licensing page (docs/licensing/index.mdx) that show prices:
 *
 *   <CreditFacts />      the "at a glance" fact grid
 *   <CreditTiers />      the table of price per credit by annual volume
 *   <CreditCalculator /> pick quantities, see the yearly total, the tier and the cost, then copy a
 *                        link to the estimate or send it to BMR as an offer request
 *
 * They all read lib/pricing.ts, so the page has one set of prices.
 *
 * Usage in MDX:
 *   import CreditCalculator, {CreditFacts, CreditTiers} from '@site/src/components/CreditCalculator'
 */
import { useEffect, useId, useRef, useState } from 'react'
import FactGrid from '../FactGrid'
import {
  GROUPS,
  ITEMS,
  MAX_QUANTITY,
  OFFER_EMAIL,
  TIERS,
  cleanQuantity,
  estimate,
  formatCredits,
  formatEuro,
  fromQuery,
  offerEmail,
  tierRange,
  toQuery,
} from './lib/pricing'
import styles from './styles.module.css'

const item = (id: string) => {
  const found = ITEMS.find((i) => i.id === id)
  if (!found) throw new Error(`CreditCalculator: no item "${id}" in lib/pricing.ts`)
  return found
}

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/** The handful of numbers a reader came for, above the detail. */
export function CreditFacts() {
  const seat = item('creator-seat')
  const model = item('model-3d')
  const hourly = ITEMS.filter((i) => i.per === 'per hour').map((i) => i.credits)
  const cheapest = Math.min(...hourly)
  const dearest = Math.max(...hourly)

  return (
    <FactGrid
      facts={[
        {
          label: 'Price per credit',
          value: `${formatEuro(TIERS[0].price)} to ${formatEuro(TIERS[TIERS.length - 1].price)}`,
          note: 'Falls as your annual volume grows',
        },
        { label: 'Creator seat', value: `${seat.credits} credits`, note: capitalise(seat.per) },
        { label: '3D model creation', value: `${model.credits} credits`, note: `${capitalise(model.per)}, one-time` },
        {
          label: 'Expert hours',
          value: cheapest === dearest ? `${cheapest} credits` : `${cheapest}–${dearest} credits`,
          note: 'Per hour, one-time',
        },
        {
          label: 'Included',
          value: 'No credits needed',
          note: 'Scanning with BMR Mobile and the BMR Standard Catalogs',
        },
      ]}
    />
  )
}

/** Price per credit by annual credit volume. */
export function CreditTiers() {
  return (
    <table>
      <thead>
        <tr>
          <th>Pricing tier</th>
          <th>Annual credit volume</th>
          <th>Cost per credit</th>
        </tr>
      </thead>
      <tbody>
        {TIERS.map((tier) => (
          <tr key={tier.tier}>
            <td>
              <strong>Tier {tier.tier}</strong>
            </td>
            <td>{tierRange(tier)}</td>
            <td>{formatEuro(tier.price)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/**
 * What the reader typed, as text, so a field can be empty while they type. It becomes a number
 * only when the total is worked out, and is tidied when they leave the field.
 */
type Typed = Record<string, string>

const toNumber = (text: string) => (text.trim() === '' ? 0 : Number(text))

export default function CreditCalculator() {
  const uid = useId()
  const [typed, setTyped] = useState<Typed>(() =>
    Object.fromEntries(ITEMS.map((i) => [i.id, String(i.start ?? 0)])),
  )

  const [copied, setCopied] = useState(false)
  const loaded = useRef(false)

  const quantities = Object.fromEntries(Object.entries(typed).map(([id, text]) => [id, toNumber(text)]))
  const result = estimate(quantities)
  const query = toQuery(quantities)

  // A saved link opens with its own quantities. Read after the first render, so the page the server
  // built (with the example quantities) and the page in the browser start out the same.
  useEffect(() => {
    const saved = fromQuery(window.location.search)
    if (saved) setTyped(Object.fromEntries(Object.entries(saved).map(([id, n]) => [id, String(n)])))
    loaded.current = true
  }, [])

  // Keep the address bar in step with the quantities, so a bookmark or a copied address saves the estimate.
  useEffect(() => {
    if (!loaded.current) return
    const { pathname, hash } = window.location
    window.history.replaceState(window.history.state, '', `${pathname}${query}${hash}`)
    setCopied(false)
  }, [query])

  /** The address of this estimate, opening at the calculator. */
  const link = () => `${window.location.origin}${window.location.pathname}${query}#calculator`

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link())
      setCopied(true)
    } catch {
      // No clipboard (an older browser or an insecure page): the address bar holds the same link.
      window.prompt('Copy this link to your estimate:', link())
    }
  }

  const requestOffer = () => {
    const { subject, body } = offerEmail(result, link())
    window.location.href = `mailto:${OFFER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className={styles.root}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col" className={styles.num}>
              Quantity
            </th>
            <th scope="col" className={styles.num}>
              Credits
            </th>
          </tr>
        </thead>
        {GROUPS.map((group) => (
          <tbody key={group.billing}>
            <tr className={styles.group}>
              <th scope="colgroup" colSpan={3}>
                {group.title}
                <span className={styles.groupNote}>{group.note}</span>
              </th>
            </tr>
            {result.lines
              .filter((line) => line.item.billing === group.billing)
              .map(({ item: row, credits }) => (
                <tr key={row.id}>
                  <th scope="row" id={`${uid}-${row.id}`} className={styles.item}>
                    {row.label}
                    <span className={styles.unit}>
                      {row.credits} credits {row.per}
                    </span>
                  </th>
                  <td className={styles.num}>
                    <input
                      className={styles.input}
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={MAX_QUANTITY}
                      step={1}
                      value={typed[row.id]}
                      aria-labelledby={`${uid}-${row.id}`}
                      onChange={(event) => setTyped({ ...typed, [row.id]: event.target.value })}
                      onBlur={() =>
                        setTyped({ ...typed, [row.id]: String(cleanQuantity(toNumber(typed[row.id]))) })
                      }
                    />
                  </td>
                  <td className={styles.num}>{formatCredits(credits)}</td>
                </tr>
              ))}
          </tbody>
        ))}
      </table>

      <dl className={styles.results} aria-live="polite">
        <div>
          <dt>Total credits</dt>
          <dd>{formatCredits(result.totalCredits)}</dd>
          <dd className={styles.note}>Per year</dd>
        </div>
        <div>
          <dt>Cost per credit</dt>
          <dd>{formatEuro(result.tier.price)}</dd>
          <dd className={styles.note}>Tier {result.tier.tier}</dd>
        </div>
        <div className={styles.strong}>
          <dt>Annual cost</dt>
          <dd>{formatEuro(result.annual)}</dd>
          <dd className={styles.note}>Total credits × cost per credit</dd>
        </div>
        <div>
          <dt>Monthly equivalent</dt>
          <dd>{formatEuro(result.monthly)}</dd>
          <dd className={styles.note}>Annual cost ÷ 12</dd>
        </div>
      </dl>

      <div className={styles.actions}>
        <p className={styles.actionsNote}>
          Save this estimate as a link, or send it to BMR and we will reply with an offer.
        </p>
        <div className={styles.buttons}>
          <button type="button" className="button button--secondary" onClick={copyLink}>
            {copied ? 'Link copied' : 'Copy link'}
          </button>
          <button type="button" className="button button--primary" onClick={requestOffer}>
            Request an offer
          </button>
        </div>
        <span className={styles.srOnly} aria-live="polite">
          {copied ? 'Link to this estimate copied' : ''}
        </span>
      </div>
    </div>
  )
}
