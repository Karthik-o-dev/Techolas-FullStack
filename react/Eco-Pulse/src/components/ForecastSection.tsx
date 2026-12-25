import { Cloud, CloudRain, CloudSun, Droplets, Sun } from "lucide-react";

const forecastData = [
    {
        day: "Today",
        date: "26 Dec",
        condition: "Partly Cloudy",
        maxTemp: 29,
        minTemp: 23,
        rain: 10,
        icon: CloudSun,
        iconStyle: "text-yellow-500",
    },
    {
        day: "Saturday",
        date: "27 Dec",
        condition: "Sunny",
        maxTemp: 30,
        minTemp: 24,
        rain: 0,
        icon: Sun,
        iconStyle: "text-orange-500",
    },
    {
        day: "Sunday",
        date: "28 Dec",
        condition: "Cloudy",
        maxTemp: 28,
        minTemp: 23,
        rain: 20,
        icon: Cloud,
        iconStyle: "text-gray-500",
    },
    {
        day: "Monday",
        date: "29 Dec",
        condition: "Light Rain",
        maxTemp: 27,
        minTemp: 22,
        rain: 65,
        icon: CloudRain,
        iconStyle: "text-blue-500",
    },
    {
        day: "Tuesday",
        date: "30 Dec",
        condition: "Partly Cloudy",
        maxTemp: 29,
        minTemp: 23,
        rain: 15,
        icon: CloudSun,
        iconStyle: "text-yellow-500",
    },
];

export const ForecastSection = () => {
    return <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm ">
        <div className="mb-3">
            <h2 className="text-lg font-semibold text-gray-900">5-Day Environmental Outlook</h2>
            <p className="text-xs text-gray-500">Atmospheric models predicting regional maritime precipitation</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {forecastData.map((item) => {
                const WeatherIcon = item.icon;
                return (
                    <div key={item.day} className="rounded-xl border border-gray-200 p-4 shadow-sm bg-blue-50 transition hover:-translate-y-1 hover:shadow-md hover:bg-blue-100">
                        <div className="text-center">
                            <h3 className="text-sm font-semibold text-gray-800">
                                {item.day}
                            </h3>

                            <p className="mt-1 text-xs text-gray-400">
                                {item.date}
                            </p>
                        </div>

                        <div className="my-2 flex justify-center"><WeatherIcon size={36} className={item.iconStyle} /></div>
                        <p className="text-center text-xs font-medium text-gray-600">{item.condition}</p>

                        <div className="mt-2 flex items-center justify-center gap-3">
                            <span className="text-lg font-bold text-gray-900">
                                {item.maxTemp}°
                            </span>

                            <span className="text-sm font-bold text-gray-400">
                                / {item.minTemp}°
                            </span>
                        </div>

                        <div className="mt-2 flex items-center justify-center gap-1 border-t border-gray-100 pt-2">
                            <Droplets size={14} className="text-blue-500" />

                            <span className="text-xs text-gray-500">
                                {item.rain}% rain
                            </span>
                        </div>
                    </div>
                )
            })}
        </div>

    </section>
}