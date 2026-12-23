import { Activity, Info, Wind } from "lucide-react";

const pollutants = [
    { name: "PM2.5", value: "12 µg/m³" },
    { name: "PM10", value: "24 µg/m³" },
    { name: "NO₂", value: "8 µg/m³" },
    { name: "CO", value: "0.3 mg/m³" },
];

export const AirQualityCard = () => {
    return <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">AIR QUALITY INDEX</p>
                <p className="mt-1 text-sm text-gray-600">Current air conditions</p>
            </div>

            <div className="rounded-xl bg-green-50 p-3"><Wind size={26} className="text-green-600" /></div>
        </div>

        <div className="mb-7">
            <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                <Activity size={13} />
                Good
            </div>
            <p className="text-sm font-medium text-gray-800">Air quality is satisfactory.</p>
            <p className="mt-1 text-sm text-gray-500">Generally suitable for outdoor activities.</p>
        </div>

        <div className="border-t border-gray-100 pt-4">
            <div className="mb-5 flex items-center gap-2">
                <Info size={15} className="text-gray-400" />

                <p className="text-sm font-semibold text-gray-700">
                    Pollutant Details
                </p>
            </div>

            <div className="grid grid-cols-4 gap-4">
                {pollutants.map((item) => (
                    <div key={item.name} className="bg-gray-200 rounded-lg p-3">
                        <p className="text-xs text-gray-500">{item.name}</p>
                        <p className="mt-1 text-sm font-semibold text-gray-800">{item.value}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
}