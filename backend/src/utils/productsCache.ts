const TTL_MS = 30 * 1000
const MAX_ENTRIES = 100

const cache = new Map<string, { value: Promise<unknown>; expires: number }>()

export const clearProductsCache = () => cache.clear()

// Хранится промис, поэтому одновременные запросы делают одно обращение к базе
export const getCachedProducts = <T>(key: string, load: () => Promise<T>) => {
    const saved = cache.get(key)
    if (saved && saved.expires > Date.now()) return saved.value as Promise<T>

    if (cache.size >= MAX_ENTRIES) cache.clear()

    const value = load()
    cache.set(key, { value, expires: Date.now() + TTL_MS })
    value.catch(() => cache.delete(key))
    return value
}
