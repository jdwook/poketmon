import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import { selectAll, selectStatus } from '../RTK/pokemonSlice'
import PokemonCard from '../components/PokemonCard'


export default function Search() {
const status = useSelector(selectStatus)
const list = useSelector(selectAll)
const [q, setQ] = useState('')


useEffect(() => { window.scrollTo(0, 0) }, [])


const filtered = useMemo(() => {
const query = q.trim().toLowerCase()
if (!query) return list
return list.filter(p =>
p.name.toLowerCase().includes(query) || String(p.id).includes(query)
)
}, [q, list])


if (status === 'loading') return <div className="p-8">포켓몬 불러오는 중…</div>


return (
<div>
<div className="mb-4 flex items-center gap-2">
<input
value={q}
onChange={(e) => setQ(e.target.value)}
placeholder="이름 또는 번호로 검색…"
className="w-full max-w-md rounded-lg bg-white/10 border border-white/20 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
/>
</div>
<section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
{filtered.map((p) => (
<PokemonCard key={p.id} p={p} />
))}
{filtered.length === 0 && (
<div className="text-white/60">검색 결과가 없습니다.</div>
)}
</section>
</div>
)
}