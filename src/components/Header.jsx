import { Link, NavLink } from 'react-router-dom'


export default function Header() {
const linkClass = ({ isActive }) =>
`px-3 py-1 rounded-lg text-sm ${
isActive ? 'bg-indigo-500 text-white' : 'text-indigo-200 hover:bg-indigo-600/20'
}`


return (
<header className="sticky top-0 z-10 bg-[#0b1020]/80 backdrop-blur border-b border-white/10">
<div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
<Link to="/main" className="text-xl font-bold text-indigo-300">
포켓몬 도감 · 관동
</Link>
<nav className="flex items-center gap-2">
<NavLink to="/main" className={linkClass}>메인</NavLink>
<NavLink to="/search" className={linkClass}>검색</NavLink>
<NavLink to="/favorites" className={linkClass}>찜</NavLink>
</nav>
</div>
</header>
)
}