export type Relationship =
  | 'spouse'
  | 'parent'
  | 'child'
  | 'sibling'
  | 'family'
  | 'friend'
  | 'coworker'

export type Gender = 'female' | 'male' | 'other'

export type Occasion =
  | 'christmas'
  | 'thanksgiving'
  | 'new_year'
  | 'birthday'
  | 'july_4'
  | 'other'

export interface Recipient {
  id: string
  name: string
  relationship: Relationship
  age: number | null
  gender: Gender
  interests: string[]
  notes: string
  created_at?: string
}

export interface GiftRecord {
  id: string
  recipient_id: string | null
  recipient_name: string
  occasion: Occasion
  year: number
  gift_name: string
  price: number | null
  link: string
  notes: string
  created_at?: string
}

export interface Budget {
  min: number
  max: number
}

/** One suggestion shown to the user (from catalog or from AI). */
export interface Suggestion {
  name: string
  nameVi?: string
  reason: string
  priceEstimate: string
  searchQuery: string
  stores: string[]
  source: 'catalog' | 'ai'
}

/** Profile used to ask for suggestions; may be a saved recipient or a quick one-off. */
export interface Profile {
  name: string
  relationship: Relationship
  age: number | null
  gender: Gender
  interests: string[]
  notes: string
}
