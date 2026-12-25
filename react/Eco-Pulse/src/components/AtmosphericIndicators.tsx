import { Droplets, Sun, Thermometer, TrendingUp, Wind } from "lucide-react"

const indicators = [
    {
        title: "Ambient Temperature",
        value: "29°C",
        status: "Normal",
        description: "Feels like 32°C",
        icon: Thermometer,
        iconStyle: "bg-green-100 text-green-700",
    },
    {
        title: "Relative Humidity",
        value: "78%",
        status: "Moderate",
        description: "Moisture in the air",
        icon: Droplets,
        iconStyle: "bg-blue-100 text-blue-700",
    },
    {
        title: "Wind Velocity",
        value: "12 km/h",
        status: "Light Breeze",
        description: "Southwest direction",
        icon: Wind,
        iconStyle: "bg-purple-100 text-purple-700",
    },
    {
        title: "UV Index",
        value: "6",
        status: "High",
        description: "Sun protection recommended",
        icon: Sun,
        iconStyle: "bg-orange-100 text-orange-700",
    },
];

export const AtmosphericIndicators = () => {
    return <section className="mt-8">
        <div className="flex flex-col justify-between gap-2 mb-4 sm:items-center sm:flex-row">
            <div>
                <h2 className="text-lg font-semibold text-gray-900">Key Atmospheric Indicators</h2>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
                <TrendingUp size={15} />
                24-hour cycle sensor telemetry
            </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {indicators.map((item) => {
                const Icon = item.icon
                return <div key={item.title} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                    <div className="flex justify-between items-center gap-2">
                        <p className="text-sm font-medium text-gray-600">{item.title}</p>
                        <div className={`rounded-lg p-2 ${item.iconStyle}`}>
                            <Icon size={18} />
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <h3 className="mt-4 text-2xl font-bold text-gray-900">
                            {item.value}
                        </h3>

                        <p className="mt-6 text-xs font-semibold text-green-700 bg-green-50 items-center p-1 rounded-md">
                            {item.status}
                        </p>
                    </div>

                    <p className="mt-1 text-xs text-gray-600 font-semibold">
                        {item.description}
                    </p>
                </div>
            })}
        </div>
    </section>
}