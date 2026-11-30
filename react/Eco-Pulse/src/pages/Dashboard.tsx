import { InfoCard } from "../components/InfoCard"

export const Dashboard = () => {
    return <div className="min-h-screen bg-green-50 p-8">
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
                Environmental Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
                Monitor weather and air quality around your city.
            </p>
        </div>

        <div className="bg-white rounded-xl p-6 mb-8 border border-gray-200">
            <p className="text-gray-500 text-sm">Selected City</p>

            <h2 className="text-2xl font-bold mt-2">
                Kochi, Kerala
            </h2>

            <p className="text-gray-500 mt-1">
                Thursday, November 30
            </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            <InfoCard
                title="Temperature"
                value="28°C"
                description="Current temperature"
                icon="🌡️"
            />

            <InfoCard
                title="Humidity"
                value="75%"
                description="Relative humidity"
                icon="💧"
            />

            <InfoCard
                title="Wind Speed"
                value="12 km/h"
                description="Current wind speed"
                icon="🌬️"
            />

            <InfoCard
                title="Air Quality"
                value="45 AQI"
                description="Illustrative US AQI value"
                icon="🌱"
            />

        </div>
    </div>
}