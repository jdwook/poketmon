import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectFavoriteList, selectFavorites, setFavorites } from '../RTK/pokemonSlice'
import PokemonCard from '../components/PokemonCard'
import { loadFavs, saveFavs } from '../utils/localStorage'


export default function Favorites() {
const dispatch = useDispatch()
const favIds = useSelector(selectFavorites)
const favList = useSelector(selectFavoriteList)


useEffect(() => { dispatch(setFavorites(loadFavs())) }, [dispatch])
useEffect(() => { saveFavs(favIds) }, [favIds])
useEffect(() => { window.scrollTo(0, 0) }, [])


return (
<section>
<h2 className="text-xl font-semibold mb-4">내 찜 목록</h2>
{favList.length === 0 ? (
<div className="text-white/60">아직 찜한 포켓몬이 없어요.</div>
) : (
<div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
{favList.map((p) => (
<PokemonCard key={p.id} p={p} />
))}
</div>
)}
</section>
)
}