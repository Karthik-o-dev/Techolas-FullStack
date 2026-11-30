type InfoCardProps = {
    title: string
    value: string
    description: string
    icon: string
}

export const InfoCard = ({ title, value, description, icon }: InfoCardProps) => {
    return <div className="bg-white p-5 border shadow-sm rounded-xl border-gray-200">
        <div className="flex justify-center items-center">
            <p className="text-gray-500 text-sm">{title}</p>
            <span className="text-2xl">{icon}</span>
        </div>

        <h2 className="text-3xl font-bold text-gray-800 mt-4">{value}</h2>

        <p className="text-sm text-gray-500 mt-2">{description}</p>
    </div>
}