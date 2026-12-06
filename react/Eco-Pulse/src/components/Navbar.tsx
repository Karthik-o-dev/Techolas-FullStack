import { Bell, Leaf, Menu, Moon, Search, User } from "lucide-react"

export const Navbar = () => {
    return <nav className="w-full border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-green-100 p-2">
                    <Leaf className="h-5 w-5 text-green-700" />
                </div>
                <div>
                    <h1 className="text-lg font-bold text-gray-900">
                        EcoPulse
                    </h1>
                    <p className="text-xs text-gray-500">
                        Understand Your Environment
                    </p>
                </div>
            </div>

            <div className="flex gap-1">
                <a href="/" className="rounded-lg bg-green-100 px-4 py-2 text-sm font-medium text-green-800">Overview</a>
                <a href="/compare" className="rounded-lg px-4 py-2 text-sm text-gray-600 hover:bg-gray-100">Compare Cites</a>
                <a href="/favourites" className="rounded-lg px-4 py-2 text-sm text-gray-600 hover:bg-gray-100">Favourites</a>
            </div>

            <div className="flex items-center gap-4">
                <button aria-label="Search" className="text-gray-600 hover:text-green-700">
                    <Search size={19} />
                </button>

                <button aria-label="Notifications" className="text-gray-600 hover:text-green-700">
                    <Bell size={19} />
                </button>

                <button aria-label="Toggle theme" className="text-gray-600 hover:text-green-700">
                    <Moon size={19} />
                </button>

                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                    <User size={17} className="text-green-800" />
                </div>

                <button aria-label="Open menu" className="text-gray-600 md:hidden">
                    <Menu size={21} />
                </button>
            </div>
        </div>
    </nav>
}