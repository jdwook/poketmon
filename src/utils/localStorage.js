const KEY = 'pokedex:favorites'


export const loadFavs = () => {
try {
const raw = localStorage.getItem(KEY)
return raw ? JSON.parse(raw) : []
} catch {
return []
}
}


export const saveFavs = (ids) => {
try {
localStorage.setItem(KEY, JSON.stringify(ids))
} catch {}
}