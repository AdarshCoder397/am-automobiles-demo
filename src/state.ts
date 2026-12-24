import { products, services } from './data'
import { useSyncExternalStore } from 'react'

type Key = 'compare' | 'quote'

function saved(key: Key): string[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem('am-' + key) || '[]')
    if (Array.isArray(raw) && raw.every((v) => typeof v === 'string')) {
      return [...new Set(raw)]
        .filter(
          (id) => (key === 'quote' && services.includes(id)) || products.some((p) => p.slug === id),
        )
        .slice(0, key === 'compare' ? 3 : 100)
    }
  } catch {
    // Ignore storage read errors in restricted modes
  }
  return []
}

const lists = { quote: saved('quote'), compare: saved('compare') }
const listeners = new Set<() => void>()

function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

export function useList(key: Key): [string[], (next: string[]) => void] {
  const current = useSyncExternalStore(subscribe, () => lists[key])
  return [
    current,
    (next) => {
      lists[key] = [...new Set(next)].slice(0, key === 'compare' ? 3 : 100)
      try {
        localStorage.setItem('am-' + key, JSON.stringify(lists[key]))
      } catch {
        // Ignore storage write errors
      }
      listeners.forEach((fn) => fn())
    },
  ]
}
