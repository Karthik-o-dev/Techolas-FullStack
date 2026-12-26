import { Droplets, Eye, MapPin, Sun, Wind } from "lucide-react"

export const WeatherCard = () => {
    return <section className="rounded-2xl border border-gray-200 bg-linear-to-bl from-emerald-50 via-white to-emerald-50 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-5">
            <div>
                <p className="text-sm font-medium text-gray-500">CURRENT WEATHER</p>

                <div className="mt-1 flex items-center gap-1 text-sm text-gray-700">
                    <MapPin size={14} />
                    Kochi, Kerala
                </div>
            </div>

            <div className="rounded-xl bg-yellow-50 p-3">
                <Sun size={28} className="text-yellow-500" />
            </div>
        </div>

        <div className="mb-6">
            <h2 className="text-5xl font-bold text-gray-900">
                29°
            </h2>

            <p className="mt-2 text-sm font-medium text-gray-600">
                Partly Cloudy
            </p>

            <p className="mt-1 text-xs text-gray-400">
                Feels like 32°
            </p>
        </div>

        <div className="grid grid-cols-3 gap-3 border-t border-gray-100 pt-4">

            <div className="bg-blue-50 rounded-lg p-2">
                <Droplets size={18} className="mb-2 text-blue-500" />
                <p className="text-xs text-gray-500">Humidity</p>
                <p className="mt-1 font-semibold text-gray-800">78%</p>
            </div>

            <div className="bg-blue-50 rounded-lg p-2">
                <Wind size={18} className="mb-2 text-green-600" />
                <p className="text-xs text-gray-500">Wind</p>
                <p className="mt-1 font-semibold text-gray-800">12 km/h</p>
            </div>

            <div className="bg-blue-50 rounded-lg p-2">
                <Eye size={18} className="mb-2 text-purple-500" />
                <p className="text-xs text-gray-500">Visibility</p>
                <p className="mt-1 font-semibold text-gray-800">8 km</p>
            </div>

        </div>
    </section>
}