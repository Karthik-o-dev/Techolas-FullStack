import { AirQualityCard } from "../components/AirQualityCard"
import { AtmosphericIndicators } from "../components/AtmosphericIndicators"
import { BookmarkedStations } from "../components/BookmarkedStations"
import { CitySearch } from "../components/CitySearch"
import { EnvironmentalTrends } from "../components/EnvironmentalTrends"
import { ForecastSection } from "../components/ForecastSection"
import { PageHeader } from "../components/PageHeader"
import { WeatherCard } from "../components/WeatherCard"
import { useState } from "react"
import { useGeocoding } from "../hooks/useGeocoding"
import { useWeather } from "../hooks/useWeather"
import { useAirQuality } from "../hooks/useAirQuality"



export const Dashboard = () => {

    const [city, setCity] = useState("Kochi, Kerala, India");
    const [submittedCity, setSubmittedCity] = useState("Kochi, Kerala, India");

    const locationQuery = useGeocoding(submittedCity);
    const location = locationQuery.data?.[0];

    const weatherQuery = useWeather(location);
    const airQualityQuery = useAirQuality(location);

    const handleSearch = () => {
        const trimmedCity = city.trim();
        if (trimmedCity.length >= 2) {
            setSubmittedCity(trimmedCity)
        }
    }

    return <main className="min-h-screen w-full bg-gray-100">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <PageHeader />
            <CitySearch city={city} onCityChange={setCity} onSearch={handleSearch} />

            {locationQuery.isError && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4">
                    <p className="text-sm text-red-700">
                        Location search failed: {locationQuery.error.message}
                    </p>
                </div>
            )}

            {locationQuery.isSuccess && !location && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4">
                    <p className="text-sm text-red-700">
                        No matching city found. Please try another city.
                    </p>
                </div>
            )}

            {weatherQuery.isError && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4">
                    <p className="text-sm text-red-700">
                        Weather data could not be loaded. Please try again.
                    </p>
                </div>
            )}

            {airQualityQuery.isError && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4">
                    <p className="text-sm text-red-700">
                        Air quality data could not be loaded. Please try again.
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
                <div className="lg:col-span-2">
                    <WeatherCard />
                </div>
                <div className="lg:col-span-3">
                    <AirQualityCard />
                </div>
            </div>

            <AtmosphericIndicators />
            <ForecastSection />
            <EnvironmentalTrends />
            <BookmarkedStations />
        </div>
    </main>
}