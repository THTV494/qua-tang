import { useState } from 'react'
import { deleteRecipient, saveRecipient } from '../lib/db'
import { genderLabel, interestLabel, relationshipLabel } from '../lib/labels'
import type { GiftRecord, Profile, Recipient } from '../lib/types'
import { ProfileFields, emptyProfile } from './ProfileFields'

interface Props {
  recipients: Recipient[]
  gifts: GiftRecord[]
  onChange: () => void
}

export function RecipientsPage({ recipients, gifts, onChange }: Props) {
  const [editing, setEditing] = useState<(Profile & { id?: string }) | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function save() {
    if (!editing) return
    if (!editing.name.trim()) {
      setError('Hãy nhập tên.')
      return
    }
    setBusy(true)
    setError('')
    try {
      await saveRecipient({ ...editing, name: editing.name.trim() })
      setEditing(null)
      onChange()
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setBusy(false)
    }
  }

  async function remove(r: Recipient) {
    if (!window.confirm(`Xóa ${r.name}? Lịch sử quà vẫn được giữ.`)) return
    await deleteRecipient(r.id)
    onChange()
  }

  if (editing) {
    return (
      <div className="page">
        <section className="card">
          <h2>{editing.id ? 'Sửa thông tin' : 'Thêm người nhận'}</h2>
          <ProfileFields value={editing} onChange={(p) => setEditing({ ...p, id: editing.id })} />
          {error && <p className="error">{error}</p>}
          <div className="row">
            <button className="btn" onClick={() => setEditing(null)}>
              Hủy
            </button>
            <button className="btn primary" onClick={save} disabled={busy}>
              {busy ? 'Đang lưu…' : 'Lưu'}
            </button>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="page">
      <button className="btn primary" onClick={() => setEditing(emptyProfile())}>
        ＋ Thêm người nhận
      </button>
      {recipients.length === 0 && <p className="empty">Chưa có ai. Thêm người thân, bạn bè để lần sau gợi ý nhanh hơn.</p>}
      {recipients.map((r) => {
        const count = gifts.filter((g) => g.recipient_id === r.id).length
        return (
          <article key={r.id} className="card person">
            <div className="person-head">
              <div>
                <h3>{r.name}</h3>
                <div className="meta">
                  {relationshipLabel(r.relationship)} · {genderLabel(r.gender)}
                  {r.age ? ` · ${r.age} tuổi` : ''}
                  {count > 0 ? ` · đã tặng ${count} món` : ''}
                </div>
              </div>
              <div className="actions">
                <button className="icon" aria-label="Sửa" onClick={() => setEditing({ ...r })}>
                  ✏️
                </button>
                <button className="icon" aria-label="Xóa" onClick={() => remove(r)}>
                  🗑️
                </button>
              </div>
            </div>
            {r.interests.length > 0 && (
              <div className="tags">
                {r.interests.map((i) => (
                  <span key={i} className="tag">
                    {interestLabel(i)}
                  </span>
                ))}
              </div>
            )}
            {r.notes && <p className="notes">{r.notes}</p>}
          </article>
        )
      })}
    </div>
  )
}
