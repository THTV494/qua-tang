import { useMemo, useState } from 'react'
import { apiAiEnabled, claudeAiUrl, suggestWithAI } from '../lib/ai'
import { addGift } from '../lib/db'
import { BUDGET_PRESETS, OCCASIONS, interestLabel, relationshipLabel } from '../lib/labels'
import { suggestFromCatalog } from '../lib/suggest'
import type { Budget, GiftRecord, Occasion, Profile, Recipient, Suggestion } from '../lib/types'
import { ProfileFields, emptyProfile } from './ProfileFields'
import { SuggestionCard } from './SuggestionCard'

interface Props {
  recipients: Recipient[]
  gifts: GiftRecord[]
  onGiftSaved: (g: GiftRecord) => void
}

function defaultOccasion(): Occasion {
  const d = new Date()
  const m = d.getMonth() + 1
  const day = d.getDate()
  if (m === 11) return 'thanksgiving'
  if (m === 12 && day <= 25) return 'christmas'
  if ((m === 12 && day > 25) || m === 1 || m === 2) return 'new_year'
  if (m === 6 || m === 7) return 'july_4'
  return 'birthday'
}

type Mode = 'catalog' | 'ai'

export function SuggestPage({ recipients, gifts, onGiftSaved }: Props) {
  const [who, setWho] = useState<string>('quick') // recipient id or 'quick'
  const [quick, setQuick] = useState<Profile>(emptyProfile())
  const [occasion, setOccasion] = useState<Occasion>(defaultOccasion())
  const [budget, setBudget] = useState<Budget>({ min: 25, max: 50 })
  const [mode, setMode] = useState<Mode>('catalog')
  const [description, setDescription] = useState('')
  const [trendingOnly, setTrendingOnly] = useState(false)
  const [results, setResults] = useState<Suggestion[]>([])
  const [shown, setShown] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState<Set<string>>(new Set())

  const recipient = recipients.find((r) => r.id === who)
  const profile: Profile = recipient ?? quick
  const pastGifts = useMemo(
    () => (recipient ? gifts.filter((g) => g.recipient_id === recipient.id).map((g) => g.gift_name) : []),
    [gifts, recipient],
  )

  async function run(more = false) {
    setError('')
    const exclude = more ? shown : []
    if (mode === 'catalog') {
      const r = suggestFromCatalog(profile, occasion, budget, pastGifts, exclude, trendingOnly)
      if (r.length === 0) setError('Không tìm thấy món phù hợp. Thử nới ngân sách, bỏ bớt điều kiện, hoặc dùng AI.')
      setResults(r)
      setShown(more ? [...shown, ...r.map((x) => x.name)] : r.map((x) => x.name))
      setSaved(new Set())
      return
    }
    if (who === 'quick' && !description.trim() && quick.interests.length === 0 && !quick.age) {
      setError('Hãy mô tả người nhận vài câu để AI hiểu họ hơn.')
      return
    }
    if (!apiAiEnabled) {
      const url = claudeAiUrl(
        {
          profile: who === 'quick' && !quick.age && quick.interests.length === 0 ? undefined : profile,
          description: description.trim() || undefined,
          occasion,
          budget,
          pastGifts,
        },
        interestLabel,
      )
      window.open(url, '_blank', 'noopener')
      return
    }
    setLoading(true)
    try {
      const r = await suggestWithAI({
        profile: who === 'quick' && !quick.age && quick.interests.length === 0 ? undefined : profile,
        description: description.trim() || undefined,
        occasion,
        budget,
        pastGifts,
        exclude,
      })
      setResults(r)
      setShown(more ? [...shown, ...r.map((x) => x.name)] : r.map((x) => x.name))
      setSaved(new Set())
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setLoading(false)
    }
  }

  async function markGiven(s: Suggestion) {
    const price = Number((s.priceEstimate.match(/\d+(\.\d+)?/) ?? [])[0])
    try {
      const g = await addGift({
        recipient_id: recipient?.id ?? null,
        recipient_name: recipient?.name ?? (quick.name || 'Không tên'),
        occasion,
        year: new Date().getFullYear(),
        gift_name: s.nameVi ? `${s.nameVi} (${s.name})` : s.name,
        price: Number.isFinite(price) ? price : null,
        link: '',
        notes: s.reason,
      })
      onGiftSaved(g)
      setSaved(new Set([...saved, s.name]))
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
  }

  const preset = BUDGET_PRESETS.find((b) => b.min === budget.min && b.max === budget.max)

  return (
    <div className="page">
      <section className="card">
        <h2>Tặng ai?</h2>
        <select value={who} onChange={(e) => setWho(e.target.value)}>
          <option value="quick">✏️ Nhập nhanh (không lưu)</option>
          {recipients.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name} · {relationshipLabel(r.relationship)}
              {r.age ? ` · ${r.age} tuổi` : ''}
            </option>
          ))}
        </select>
        {recipient ? (
          <div className="summary">
            {recipient.interests.length > 0 && <div>Sở thích: {recipient.interests.map(interestLabel).join(', ')}</div>}
            {recipient.notes && <div>Ghi chú: {recipient.notes}</div>}
            {pastGifts.length > 0 && <div>Đã tặng trước đây: {pastGifts.slice(0, 5).join(', ')} (sẽ không gợi ý lại)</div>}
          </div>
        ) : (
          <ProfileFields value={quick} onChange={setQuick} showNotes={false} />
        )}
      </section>

      <section className="card">
        <h2>Dịp nào?</h2>
        <div className="chips">
          {OCCASIONS.map((o) => (
            <button key={o.value} className={'chip' + (occasion === o.value ? ' on' : '')} onClick={() => setOccasion(o.value)}>
              {o.emoji} {o.label}
            </button>
          ))}
        </div>
        <h2>Ngân sách (USD)</h2>
        <div className="chips">
          {BUDGET_PRESETS.map((b) => (
            <button
              key={b.label}
              className={'chip' + (preset === b ? ' on' : '')}
              onClick={() => setBudget({ min: b.min, max: b.max })}
            >
              {b.label}
            </button>
          ))}
        </div>
        <div className="row budget">
          <label>
            Từ $
            <input type="number" inputMode="numeric" min={0} value={budget.min} onChange={(e) => setBudget({ ...budget, min: Number(e.target.value) || 0 })} />
          </label>
          <label>
            Đến $
            <input type="number" inputMode="numeric" min={0} value={budget.max} onChange={(e) => setBudget({ ...budget, max: Number(e.target.value) || 0 })} />
          </label>
        </div>
      </section>

      <section className="card">
        <div className="seg">
          <button className={mode === 'catalog' ? 'on' : ''} onClick={() => setMode('catalog')}>
            📋 Gợi ý nhanh
          </button>
          <button className={mode === 'ai' ? 'on' : ''} onClick={() => setMode('ai')}>
            ✨ Hỏi AI
          </button>
        </div>
        {mode === 'catalog' ? (
          <>
            <p className="hint">Chọn từ danh sách quà phổ biến ở Mỹ, theo tuổi, sở thích và ngân sách. Không tốn phí.</p>
            <label className="check">
              <input type="checkbox" checked={trendingOnly} onChange={(e) => setTrendingOnly(e.target.checked)} /> Chỉ món đang hot (trending)
            </label>
          </>
        ) : (
          <>
            <p className="hint">
              Mô tả tự do người nhận bằng tiếng Việt hoặc tiếng Anh, AI sẽ gợi ý tối đa 5 món kèm lý do.
              {!apiAiEnabled && ' Câu hỏi sẽ mở trong Claude.ai bằng tài khoản Claude của bạn, miễn phí.'}
            </p>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="VD: Mẹ chồng 62 tuổi, thích trồng rau, hay đau lưng, mới chuyển sang Texas, ít dùng công nghệ…"
            />
          </>
        )}
        <button className="btn primary" onClick={() => run(false)} disabled={loading}>
          {loading ? 'AI đang suy nghĩ…' : mode === 'ai' && !apiAiEnabled ? '✨ Hỏi Claude.ai (miễn phí)' : '🎁 Gợi ý 5 món quà'}
        </button>
        {error && <p className="error">{error}</p>}
      </section>

      {results.length > 0 && (
        <section className="results">
          <h2>Gợi ý cho {profile.name || 'người nhận'}</h2>
          <p className="hint">Bấm vào tên cửa hàng để xem giá và mua. Giá chỉ là tham khảo.</p>
          {results.map((s, i) => (
            <SuggestionCard key={s.name + i} s={s} index={i} budget={budget} onGiven={() => markGiven(s)} given={saved.has(s.name)} />
          ))}
          <button className="btn" onClick={() => run(true)} disabled={loading}>
            {loading ? 'Đang tìm…' : '🔄 Gợi ý 5 món khác'}
          </button>
        </section>
      )}
    </div>
  )
}
