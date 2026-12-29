import { MapPin } from "lucide-react";

interface CitySearchProps {
    city:string;
    onCityChange:(city:string)=>void;
    onSearch:()=>void;
}

const popularCities = ["Kochi", "Bengaluru", "Mumbai", "London", "New York",]

export const CitySearch = ({city, onCityChange, onSearch}:CitySearchProps) => {

    return <section className="mb-6 space-y-4">
        <div className="flex w-full flex-col gap-4 rounded-2xl bg-white p-3 md:flex-row md:items-center md:justify-between">
            <form onSubmit={(e) => {e.preventDefault(); onSearch();}} className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-gray-100 bg-blue-50 p-1.5 shadow-sm">
                <MapPin className="text-gray-400 shrink-0" size={20} />

                <input type="text" value={city} onChange={(e) => onCityChange(e.target.value)} placeholder="Search for the city..." className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none" />
                <button type="submit" className="shrink-0 rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white cursor-pointer hover:bg-green-800">Search</button>
            </form>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
                <span className="text-sm text-gray-600">
                    Popular:
                </span>

                {popularCities.map((item) => (
                    <button key={item} type="button" onClick={() => onCityChange(item)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer transition ${city.startsWith(item) ? "bg-green-800 text-white" : "bg-blue-50 text-black hover:bg-green-50"}`}>
                        {item.split(",")[0]}
                    </button>
                ))}
            </div>
        </div>
    </section>
}