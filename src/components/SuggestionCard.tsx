import { storesFor } from '../lib/stores'
import type { Budget, Suggestion } from '../lib/types'

interface Props {
  s: Suggestion
  index: number
  budget: Budget
  onGiven?: () => void
  given?: boolean
}

export function SuggestionCard({ s, index, budget, onGiven, given }: Props) {
  const stores = storesFor(s.stores)
  return (
    <article className="card suggestion">
      <div className="sugg-head">
        <span className="num">{index + 1}</span>
        <div>
          <h3>{s.nameVi || s.name}</h3>
          {s.nameVi && s.nameVi !== s.name && <div className="en">{s.name}</div>}
        </div>
        <span className="price">{s.priceEstimate}</span>
      </div>
      <p className="reason">{s.reason}</p>
      <div className="links">
        {stores.map((st) => (
          <a key={st.key} href={st.url(s.searchQuery, budget)} target="_blank" rel="noopener noreferrer" className="store">
            {st.name} ↗
          </a>
        ))}
      </div>
      {onGiven && (
        <button className="btn small ghost" onClick={onGiven} disabled={given}>
          {given ? '✓ Đã lưu vào lịch sử' : '🎁 Chọn món này (lưu lịch sử)'}
        </button>
      )}
    </article>
  )
}
