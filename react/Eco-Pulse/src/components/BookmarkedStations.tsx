import { ArrowRight, Bookmark, CircleCheck, CloudRain, CloudSun, Star, Sun } from "lucide-react";
import { useState } from "react";

const stations = [
    {
        city: "Kochi",
        country: "IN",
        region: "Kerala Coastline",
        temperature: 28,
        aqi: 45,
        status: "Good",
        humidity: 75,
        icon: Sun,
        iconColor: "text-green-700",
        badgeColor: "bg-green-100 text-green-800",
    },
    {
        city: "Bengaluru",
        country: "IN",
        region: "Karnataka Deccan",
        temperature: 24,
        aqi: 68,
        status: "Moderate",
        humidity: 82,
        icon: CloudRain,
        iconColor: "text-slate-600",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        city: "Mumbai",
        country: "IN",
        region: "Maharashtra Coast",
        temperature: 31,
        aqi: 112,
        status: "Sensitive",
        humidity: 68,
        icon: CloudSun,
        iconColor: "text-orange-500",
        badgeColor: "bg-orange-100 text-orange-800",
    },
];

export const BookmarkedStations = () => {
    const [selectedCity, setSelectedCity] = useState("Kochi")
    return <section className="mt-8">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
                <Bookmark size={17} className="text-green-800" />
                <h2 className="text-sm font-semibold text-gray-900">
                    Bookmarked Stations
                </h2>
            </div>

            <button className="text-xs font-semibold cursor-pointer text-green-800 hover:underline">
                Manage Watchlist
            </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {stations.map((station) => {
                const WeatherIcon = station.icon;
                const isSelected = selectedCity === station.city;

                return (
                    <div key={station.city} className={`rounded-xl border bg-white p-4 shadow-sm transition ${isSelected ? "border-green-200" : "border-gray-100 hover:border-green-200"}`}>
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-900">
                                    {station.city}
                                    <span className="ml-1 text-[9px] font-normal text-gray-500">
                                        {station.country}
                                    </span>
                                </h3>

                                <p className="mt-1 text-xs text-gray-500">
                                    {station.region}
                                </p>
                            </div>

                            <Star
                                size={18}
                                className="fill-amber-500 text-amber-500"
                            />
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-2">

                            <div className="flex items-center gap-2">
                                <WeatherIcon
                                    size={21}
                                    className={station.iconColor}
                                />

                                <span className="text-2xl font-semibold text-gray-900">
                                    {station.temperature}°C
                                </span>
                            </div>

                            <div className="text-right">
                                <span
                                    className={`rounded-full px-2 py-1 text-[10px] font-semibold ${station.badgeColor}`}
                                >
                                    AQI {station.aqi} · {station.status}
                                </span>

                                <p className="mt-2 text-[10px] text-gray-500">
                                    Humidity {station.humidity}%
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 border-t border-gray-100 pt-3">
                            {isSelected ? (
                                <div className="flex items-center justify-between text-xs font-medium text-green-800">
                                    <span>Currently Selected</span>
                                    <CircleCheck size={15} />
                                </div>
                            ) : (
                                <button
                                    onClick={() => setSelectedCity(station.city)}
                                    className="flex w-full items-center justify-between text-xs text-gray-700 hover:text-green-800"
                                >
                                    <span>Switch to this station</span>
                                    <ArrowRight size={15} />
                                </button>
                            )}
                        </div>
                    </div>
                )
            })}
        </div>
    </section>
}