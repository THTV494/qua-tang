import { supabase } from './supabase'
import type { GiftRecord, Recipient } from './types'

/**
 * Data access. Uses Supabase when configured, otherwise localStorage (demo mode).
 * Supabase Row Level Security makes sure only the signed-in owner can read/write rows.
 */

const LS = {
  get<T>(k: string): T[] {
    try {
      return JSON.parse(localStorage.getItem(k) || '[]') as T[]
    } catch {
      return []
    }
  },
  set<T>(k: string, v: T[]) {
    try {
      localStorage.setItem(k, JSON.stringify(v))
    } catch {
      /* ignore */
    }
  },
}
const R_KEY = 'qt_recipients'
const G_KEY = 'qt_gifts'
const uid = () => crypto.randomUUID()

export async function listRecipients(): Promise<Recipient[]> {
  if (!supabase) return LS.get<Recipient>(R_KEY).sort((a, b) => a.name.localeCompare(b.name))
  const { data, error } = await supabase.from('recipients').select('*').order('name')
  if (error) throw error
  return (data ?? []) as Recipient[]
}

export async function saveRecipient(r: Omit<Recipient, 'id'> & { id?: string }): Promise<Recipient> {
  if (!supabase) {
    const all = LS.get<Recipient>(R_KEY)
    const row = { ...r, id: r.id ?? uid() } as Recipient
    LS.set(R_KEY, [...all.filter((x) => x.id !== row.id), row])
    return row
  }
  const payload = {
    name: r.name,
    relationship: r.relationship,
    age: r.age,
    gender: r.gender,
    interests: r.interests,
    notes: r.notes,
  }
  const q = r.id
    ? supabase.from('recipients').update(payload).eq('id', r.id).select().single()
    : supabase.from('recipients').insert(payload).select().single()
  const { data, error } = await q
  if (error) throw error
  return data as Recipient
}

export async function deleteRecipient(id: string) {
  if (!supabase) {
    LS.set(R_KEY, LS.get<Recipient>(R_KEY).filter((x) => x.id !== id))
    return
  }
  const { error } = await supabase.from('recipients').delete().eq('id', id)
  if (error) throw error
}

export async function listGifts(): Promise<GiftRecord[]> {
  if (!supabase)
    return LS.get<GiftRecord>(G_KEY).sort((a, b) => (b.created_at ?? '').localeCompare(a.created_at ?? ''))
  const { data, error } = await supabase
    .from('gifts')
    .select('*')
    .order('year', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as GiftRecord[]
}

export async function addGift(g: Omit<GiftRecord, 'id' | 'created_at'>): Promise<GiftRecord> {
  if (!supabase) {
    const row = { ...g, id: uid(), created_at: new Date().toISOString() }
    LS.set(G_KEY, [row, ...LS.get<GiftRecord>(G_KEY)])
    return row
  }
  const { data, error } = await supabase.from('gifts').insert(g).select().single()
  if (error) throw error
  return data as GiftRecord
}

export async function deleteGift(id: string) {
  if (!supabase) {
    LS.set(G_KEY, LS.get<GiftRecord>(G_KEY).filter((x) => x.id !== id))
    return
  }
  const { error } = await supabase.from('gifts').delete().eq('id', id)
  if (error) throw error
}
