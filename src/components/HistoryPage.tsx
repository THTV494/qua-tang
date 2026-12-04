import { useState } from 'react'
import { addGift, deleteGift } from '../lib/db'
import { OCCASIONS, occasionLabel } from '../lib/labels'
import type { GiftRecord, Occasion, Recipient } from '../lib/types'

interface Props {
  recipients: Recipient[]
  gifts: GiftRecord[]
  onChange: () => void
}

export function HistoryPage({ recipients, gifts, onChange }: Props) {
  const [filter, setFilter] = useState('all')
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({
    recipient_id: '',
    occasion: 'christmas' as Occasion,
    year: new Date().getFullYear(),
    gift_name: '',
    price: '',
    link: '',
    notes: '',
  })
  const [error, setError] = useState('')

  const list = filter === 'all' ? gifts : gifts.filter((g) => g.recipient_id === filter)
  const total = list.reduce((s, g) => s + (g.price ?? 0), 0)

  // group by year
  const years = [...new Set(list.map((g) => g.year))].sort((a, b) => b - a)

  async function save() {
    if (!form.gift_name.trim()) {
      setError('Hãy nhập tên món quà.')
      return
    }
    const r = recipients.find((x) => x.id === form.recipient_id)
    try {
      await addGift({
        recipient_id: r?.id ?? null,
        recipient_name: r?.name ?? '',
        occasion: form.occasion,
        year: form.year,
        gift_name: form.gift_name.trim(),
        price: form.price ? Number(form.price) : null,
        link: form.link.trim(),
        notes: form.notes.trim(),
      })
      setAdding(false)
      setForm({ ...form, gift_name: '', price: '', link: '', notes: '' })
      setError('')
      onChange()
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
  }

  async function remove(g: GiftRecord) {
    if (!window.confirm(`Xóa "${g.gift_name}" khỏi lịch sử?`)) return
    await deleteGift(g.id)
    onChange()
  }

  return (
    <div className="page">
      {adding ? (
        <section className="card">
          <h2>Ghi lại món đã tặng</h2>
          <div className="fields">
            <label>
              Người nhận
              <select value={form.recipient_id} onChange={(e) => setForm({ ...form, recipient_id: e.target.value })}>
                <option value="">— Chọn —</option>
                {recipients.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Món quà
              <input value={form.gift_name} onChange={(e) => setForm({ ...form, gift_name: e.target.value })} />
            </label>
            <div className="row">
              <label>
                Dịp
                <select value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value as Occasion })}>
                  {OCCASIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.emoji} {o.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="narrow">
                Năm
                <input type="number" inputMode="numeric" value={form.year} onChange={(e) => setForm({ ...form, year: Number(e.target.value) })} />
              </label>
            </div>
            <div className="row">
              <label className="narrow">
                Giá $
                <input type="number" inputMode="decimal" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              </label>
              <label>
                Link (nếu có)
                <input type="url" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} />
              </label>
            </div>
            <label>
              Ghi chú
              <input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="VD: rất thích, size M…" />
            </label>
          </div>
          {error && <p className="error">{error}</p>}
          <div className="row">
            <button className="btn" onClick={() => setAdding(false)}>
              Hủy
            </button>
            <button className="btn primary" onClick={save}>
              Lưu
            </button>
          </div>
        </section>
      ) : (
        <button className="btn primary" onClick={() => setAdding(true)}>
          ＋ Ghi lại món đã tặng
        </button>
      )}

      <div className="row filter">
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">Tất cả người nhận</option>
          {recipients.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
        {total > 0 && <span className="total">Tổng: ${total.toLocaleString('en-US')}</span>}
      </div>

      {list.length === 0 && <p className="empty">Chưa có món quà nào. Khi chọn một gợi ý, bấm "Chọn món này" để lưu vào đây.</p>}

      {years.map((y) => (
        <section key={y}>
          <h2 className="year">{y}</h2>
          {list
            .filter((g) => g.year === y)
            .map((g) => (
              <article key={g.id} className="card gift">
                <div className="person-head">
                  <div>
                    <h3>{g.gift_name}</h3>
                    <div className="meta">
                      {g.recipient_name || 'Không rõ'} · {occasionLabel(g.occasion)}
                      {g.price != null ? ` · $${g.price}` : ''}
                    </div>
                  </div>
                  <button className="icon" aria-label="Xóa" onClick={() => remove(g)}>
                    🗑️
                  </button>
                </div>
                {g.notes && <p className="notes">{g.notes}</p>}
                {g.link && (
                  <a href={g.link} target="_blank" rel="noopener noreferrer" className="store">
                    Mở link ↗
                  </a>
                )}
              </article>
            ))}
        </section>
      ))}
    </div>
  )
}
