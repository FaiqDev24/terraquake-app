import { Card } from "flowbite-react";

export default function CardComp({ item }) {
    const { mag, place, time } = item.properties;
    const depth = item.geometry.coordinates[2];

    const getMagnitudeColor = (mag) => {
        if (mag >= 7) return "text-red-600";
        if (mag >= 5) return "text-orange-500";
        if (mag >= 3) return "text-yellow-500";
        return "text-green-500";
    };

    const getMagnitudeBadge = (mag) => {
        const base = "text-xs font-medium px-2.5 py-0.5 rounded-full";
        if (mag >= 5) return `${base} bg-red-100 text-red-800`;
        if (mag >= 3) return `${base} bg-orange-100 text-orange-800`;
        return `${base} bg-blue-100 text-blue-800`;
    };

    const getMagnitudeLabel = (mag) => {
        if (mag >= 5) return "Kuat";
        if (mag >= 3) return "Sedang";
        return "Lemah";
    };

    const formatTime = (isoString) => {
        return new Date(isoString).toLocaleString("id-ID", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    return (
        <Card className="max-w-sm hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-between">
                <span className={`text-4xl font-extrabold ${getMagnitudeColor(mag)}`}>
                    M {mag}
                </span>
                <span className={getMagnitudeBadge(mag)}>
                    {getMagnitudeLabel(mag)}
                </span>
            </div>
            <h5 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                {place}
            </h5>
            <div className="space-y-1 font-normal text-gray-700 dark:text-gray-400 text-sm">
                <p>🌊 Kedalaman: {depth} km</p>
                <p>🕐 {formatTime(time)}</p>
            </div>
        </Card>
    );
}