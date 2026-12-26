import { useState } from "react";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const hourlyData = [
    { time: "00:00", aqi: 38, temperature: 26, humidity: 72 },
    { time: "04:00", aqi: 40, temperature: 27, humidity: 68 },
    { time: "08:00", aqi: 46, temperature: 29, humidity: 60 },
    { time: "12:00", aqi: 50, temperature: 31, humidity: 52 },
    { time: "16:00", aqi: 47, temperature: 32, humidity: 55 },
    { time: "20:00", aqi: 42, temperature: 27, humidity: 65 },
    { time: "Now", aqi: 48, temperature: 28, humidity: 70 },
];

const weeklyData = [
    { time: "Mon", aqi: 35, temperature: 28, humidity: 72 },
    { time: "Tue", aqi: 42, temperature: 29, humidity: 68 },
    { time: "Wed", aqi: 38, temperature: 30, humidity: 64 },
    { time: "Thu", aqi: 48, temperature: 31, humidity: 60 },
    { time: "Fri", aqi: 45, temperature: 29, humidity: 66 },
    { time: "Sat", aqi: 40, temperature: 28, humidity: 70 },
    { time: "Sun", aqi: 46, temperature: 30, humidity: 62 },
];

export const EnvironmentalTrends = () => {
    const [period, setPeriod] = useState<"24 Hours" | "7 Days">("24 Hours")

    const chartData = period === "24 Hours" ? hourlyData : weeklyData;

    return <section className="mt-8 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <h2 className="text-lg font-semibold text-gray-900">Environmental Trends & History</h2>
                <p className="mt-1 text-xs text-gray-500">High-frequency telemetry analysis for Kochi regional perimeter</p>
            </div>

            <div className="flex w-fit items-center rounded-lg bg-gray-100 p-1">
                {(["24 Hours", "7 Days"] as const).map((item) => (
                    <button key={item} onClick={() => setPeriod(item)} className={`rounded-md px-3 py-2 text-xs font-bold cursor-pointer transition ${period === item ? "bg-white text-green-700 shadow-sm" : "text-gray-500 hover:text-gray-800"}`}>
                        {item}
                    </button>
                ))}
            </div>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
            <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
                <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-green-700" />
                    <span className="text-gray-700">Air Quality (AQI Index)</span>
                </div>
                <span className="text-green-700">Safe Zone: &lt; 50 AQI</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-semibold">
                <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-600" />
                    <span className="text-gray-700">Temp (°C)</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="text-gray-700">Humidity (%)</span>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="min-w-0 bg-gray-50 rounded-lg">
                <ResponsiveContainer width="100%" height={190}>
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="aqiGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#15803d" stopOpacity={0.25} />
                                <stop offset="100%" stopColor="#15803d" stopOpacity={0.02} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            stroke="#e5e7eb"
                            strokeDasharray="3 5"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="time"
                            tick={{ fontSize: 10, fill: "#6b7280" }}
                            axisLine={false}
                            tickLine={false}
                        />

                        <YAxis hide domain={[0, 80]} />

                        <Tooltip
                            contentStyle={{
                                borderRadius: "10px",
                                border: "1px solid #e5e7eb",
                                fontSize: "12px",
                            }}
                            formatter={(value) => [`${value} AQI`, "Air Quality"]}
                        />

                        <Area
                            type="monotone"
                            dataKey="aqi"
                            stroke="#15803d"
                            strokeWidth={2.5}
                            fill="url(#aqiGradient)"
                            dot={{ r: 3, fill: "#ffffff", stroke: "#15803d", strokeWidth: 2 }}
                            activeDot={{ r: 5 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="min-w-0 bg-gray-50 rounded-lg">
                <ResponsiveContainer width="100%" height={190}>
                    <LineChart data={chartData}>
                        <CartesianGrid
                            stroke="#e5e7eb"
                            strokeDasharray="3 5"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="time"
                            tick={{ fontSize: 10, fill: "#6b7280" }}
                            axisLine={false}
                            tickLine={false}
                        />

                        <YAxis yAxisId="temperature" hide domain={[20, 36]} />
                        <YAxis yAxisId="humidity" orientation="right" hide domain={[0, 100]} />

                        <Tooltip
                            contentStyle={{
                                borderRadius: "10px",
                                border: "1px solid #e5e7eb",
                                fontSize: "12px",
                            }}
                            formatter={(value, name) => [
                                name === "temperature" ? `${value}°C` : `${value}%`,
                                name === "temperature" ? "Temperature" : "Humidity",
                            ]}
                        />

                        <Line
                            yAxisId="temperature"
                            type="monotone"
                            dataKey="temperature"
                            stroke="#d97706"
                            strokeWidth={2.5}
                            dot={false}
                            activeDot={{ r: 5 }}
                        />

                        <Line
                            yAxisId="humidity"
                            type="monotone"
                            dataKey="humidity"
                            stroke="#475569"
                            strokeWidth={2}
                            strokeDasharray="2 4"
                            dot={false}
                            activeDot={{ r: 4 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    </section>
}