import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, Link } from 'react-router-dom'
import { fetchPokemonById, selectById, toggleFavorite, selectFavorites } from '../RTK/pokemonSlice'


export default function Detail() {
const { id } = useParams()
const pid = Number(id)
const dispatch = useDispatch()
const data = useSelector(selectById(pid))
const favs = useSelector(selectFavorites)
const isFav = favs.includes(pid)


useEffect(() => {
if (!data) dispatch(fetchPokemonById(pid))
}, [dispatch, pid, data])


if (!data) return <div className="p-8">불러오는 중…</div>


return (
<article className="max-w-3xl mx-auto">
<Link to="/main" className="text-sm text-indigo-300">← 뒤로</Link>
<div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-6">
<div className="flex flex-col md:flex-row gap-6">
<img src={data.imageFront} alt={data.name} className="h-40 object-contain" />
<img src={data.imageBack} alt={`${data.name} 등`} className="h-40 object-contain" />
<div className="flex-1">
<div className="flex items-center gap-3">
<h1 className="text-2xl font-bold">{data.name}</h1>
<button
onClick={() => dispatch(toggleFavorite(pid))}
className={`text-xs px-2 py-1 rounded-md border ${
isFav ? 'border-amber-400 text-amber-300' : 'border-white/20 text-white/60'
}`}
>{isFav ? '★ 찜' : '☆ 찜'}</button>
</div>
<p className="mt-2 text-white/70">{data.description}</p>
<ul className="mt-4 text-sm grid grid-cols-2 gap-2">
<li className="bg-white/5 rounded p-2">키: {data.height}</li>
<li className="bg-white/5 rounded p-2">몸무게: {data.weight}</li>
<li className="bg-white/5 rounded p-2 col-span-2">타입: {data.types.join(', ')}</li>
</ul>
</div>
</div>
</div>
</article>
)
}