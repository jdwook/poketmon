import { Routes, Route, Navigate } from 'react-router-dom'
import Header from "./components/Header";
import Main from './pages/Main'
import Detail from './pages/Detail'
import Search from './pages/Search'
import Favorites from './pages/Favorites'


export default function App() {
return (
<div className="min-h-screen">
<Header />
<main className="mx-auto max-w-6xl p-4">
<Routes>
<Route path="/" element={<Navigate to="/main" replace />} />
<Route path="/main" element={<Main />} />
<Route path="/pokemon/:id" element={<Detail />} />
<Route path="/search" element={<Search />} />
<Route path="/favorites" element={<Favorites />} />
<Route path="*" element={<div className="p-8">Not Found</div>} />
</Routes>
</main>
</div>
)
}