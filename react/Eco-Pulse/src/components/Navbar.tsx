export const Navbar = () => {
    return <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-200 bg-white">
        <h1 className="text-2xl font-bold text-green-700">EcoPulse</h1>

        <div className="flex items-center gap-6">
            <a href="#" className="text-green-700 font-semibold">Dashboard</a>
            <a href="#" className="text-green-700 font-semibold">Compare</a>
            <a href="#" className="text-green-700 font-semibold">Favourites</a>
        </div>
    </nav>
}