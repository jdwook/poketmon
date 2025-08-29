import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite, selectFavorites } from '../RTK/pokemonSlice'


export default function PokemonCard({ p }) {
const dispatch = useDispatch()
const favs = useSelector(selectFavorites)
const isFav = favs.includes(p.id)


return (
<div className="group rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition">
<div className="flex items-center justify-between">
<span className="text-xs text-white/60">#{String(p.id).padStart(3, '0')}</span>
<button
onClick={() => dispatch(toggleFavorite(p.id))}
title={isFav ? '찜 해제' : '찜 추가'}
className={`text-xs px-2 py-1 rounded-md border ${
isFav ? 'border-amber-400 text-amber-300' : 'border-white/20 text-white/60'
}`}
>
{isFav ? '★ 찜' : '☆ 찜'}
</button>
</div>


<Link to={`/pokemon/${p.id}`} className="block mt-2">
<img
src={p.imageFront}
alt={p.name}
className="mx-auto h-28 object-contain drop-shadow"
/>
<h3 className="mt-3 text-lg font-semibold">{p.name}</h3>
<p className="text-xs text-white/60 line-clamp-2">{p.description}</p>
<div className="mt-2 flex gap-2">
{p.types.map((t) => (
<span key={t} className="text-[10px] px-2 py-0.5 rounded bg-white/10 border border-white/10">
{t}
</span>
))}
</div>
</Link>
</div>
)
}