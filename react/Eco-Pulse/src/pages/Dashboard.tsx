import { AirQualityCard } from "../components/AirQualityCard"
import { AtmosphericIndicators } from "../components/AtmosphericIndicators"
import { BookmarkedStations } from "../components/BookmarkedStations"
import { CitySearch } from "../components/CitySearch"
import { EnvironmentalTrends } from "../components/EnvironmentalTrends"
import { ForecastSection } from "../components/ForecastSection"
import { PageHeader } from "../components/PageHeader"
import { WeatherCard } from "../components/WeatherCard"



export const Dashboard = () => {

    return <main className="min-h-screen w-full bg-gray-100">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <PageHeader />
            <CitySearch />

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