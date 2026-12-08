export type Language = 'my' | 'en'

export type EntityId = string

/** Canonical whole-MMK integer amount serialized as a decimal string over JSON. */
export type MoneyString = string

export interface ApiEnvelope<T> {
  data: T
}
