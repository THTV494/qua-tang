import { GENDERS, INTERESTS, RELATIONSHIPS } from '../lib/labels'
import type { Profile } from '../lib/types'

interface Props {
  value: Profile
  onChange: (p: Profile) => void
  showName?: boolean
  showNotes?: boolean
}

export function ProfileFields({ value, onChange, showName = true, showNotes = true }: Props) {
  const set = <K extends keyof Profile>(k: K, v: Profile[K]) => onChange({ ...value, [k]: v })
  const toggleInterest = (i: string) =>
    set('interests', value.interests.includes(i) ? value.interests.filter((x) => x !== i) : [...value.interests, i])

  return (
    <div className="fields">
      {showName && (
        <label>
          Tên
          <input value={value.name} onChange={(e) => set('name', e.target.value)} placeholder="VD: Mẹ, anh Tuấn, bé Na" />
        </label>
      )}
      <div className="row">
        <label>
          Quan hệ
          <select value={value.relationship} onChange={(e) => set('relationship', e.target.value as Profile['relationship'])}>
            {RELATIONSHIPS.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </label>
        <label className="narrow">
          Tuổi
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={120}
            value={value.age ?? ''}
            onChange={(e) => set('age', e.target.value === '' ? null : Number(e.target.value))}
            placeholder="?"
          />
        </label>
      </div>
      <div className="label">Giới tính</div>
      <div className="chips">
        {GENDERS.map((g) => (
          <button
            type="button"
            key={g.value}
            className={'chip' + (value.gender === g.value ? ' on' : '')}
            onClick={() => set('gender', g.value)}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div className="label">Sở thích (chọn nhiều)</div>
      <div className="chips">
        {INTERESTS.map((i) => (
          <button
            type="button"
            key={i.value}
            className={'chip' + (value.interests.includes(i.value) ? ' on' : '')}
            onClick={() => toggleInterest(i.value)}
          >
            {i.label}
          </button>
        ))}
      </div>
      {showNotes && (
        <label>
          Ghi chú (tính cách, size, món đã có, điều không thích…)
          <textarea rows={3} value={value.notes} onChange={(e) => set('notes', e.target.value)} />
        </label>
      )}
    </div>
  )
}

export const emptyProfile = (): Profile => ({
  name: '',
  relationship: 'friend',
  age: null,
  gender: 'other',
  interests: [],
  notes: '',
})
