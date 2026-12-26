import { Activity } from "lucide-react"

export const DashboardFooter = () => {
    return <footer className="w-full border-t border-gray-200 bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="space-y-2">

                <div className="flex items-center gap-2 text-xs font-medium text-gray-800">
                    <span className="h-2 w-2 rounded-full bg-green-600" />
                    <span>Systems Operational</span>
                    <span className="text-gray-300">·</span>
                    <span>Live Atmospheric Telemetry</span>
                </div>

                <p className="text-xs text-gray-500">
                    Environmental data curated via official public monitoring
                    stations and satellites.
                </p>

            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-gray-500">

                <a href="#" className="hover:text-green-700">
                    Attribution
                </a>

                <a href="#" className="hover:text-green-700">
                    Privacy Policy
                </a>

                <a href="#" className="hover:text-green-700">
                    Terms of Service
                </a>

                <div className="flex items-center gap-1">
                    <Activity size={13} />
                    <span>Status</span>
                </div>

            </div>
        </div>
    </footer>
}