import { Bell, Leaf, Menu, Moon, Search, User } from "lucide-react"

export const Navbar = () => {
    return <nav className="w-full border-b border-gray-200 bg-white sticky top-0">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:px-5 sm:py-4">
            <div className="flex items-center gap-2 shrink-0">
                <div className="rounded-lg bg-green-100 p-2">
                    <Leaf className="h-5 w-5 text-green-700" />
                </div>
                <div>
                    <h1 className="text-lg font-bold text-gray-900">
                        EcoPulse
                    </h1>
                    <p className="hidden text-xs text-gray-500 sm:block">
                        Understand Your Environment
                    </p>
                </div>
            </div>

            <div className="hidden items-center gap-1 md:flex">
                <a href="/" className="rounded-lg bg-green-100 px-4 py-2 text-sm font-medium text-green-800">Overview</a>
                <a href="/compare" className="rounded-lg px-4 py-2 text-sm text-gray-600 hover:bg-blue-50">Compare Cites</a>
                <a href="/favourites" className="rounded-lg px-4 py-2 text-sm text-gray-600 hover:bg-blue-50">Favourites</a>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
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