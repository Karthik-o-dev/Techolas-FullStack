import { Activity, CalendarDays } from "lucide-react"

export const PageHeader = () => {
    return <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-green-300 px-3 py-1 text-xs font-bold text-green-800">
                <Activity size={14} />
                MONITORING YOUR ENVIRONMENT
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
                Environmental Overview
            </h2>

            <p className="mt-1 text-sm text-gray-700">
                Monitor weather and air quality conditions around the world in real time.
            </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
            <CalendarDays size={16} />
            <span>Environmental Dashboard</span>
        </div>

    </div>
}