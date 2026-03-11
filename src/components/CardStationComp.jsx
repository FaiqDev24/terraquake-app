import { Card } from "flowbite-react";

export default function StationCard({ item }) {
    const { Elevation, Site, $ } = item;
    const code = $.code;
    const status = $.restrictedStatus;
    const name = Site.Name;
    const startDate = $.startDate ? new Date($.startDate).toLocaleDateString("id-ID") : "-";

    const getStatusBadge = (status) => {
        const base = "text-xs font-medium px-2.5 py-0.5 rounded-full";
        if (status === 'open') return `${base} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300`;
        return `${base} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300`;
    };

    return (
        <Card className="max-w-sm hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-between">
                <span className="text-4xl font-extrabold text-blue-600 dark:text-blue-500">
                    {code}
                </span>
                <span className={getStatusBadge(status)}>
                    {status}
                </span>
            </div>
            <h5 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white line-clamp-1">
                {name}
            </h5>
            <div className="space-y-1 font-normal text-gray-700 dark:text-gray-400 text-sm">
                {/* pakai ini jika error => typeof Elevation === 'object' ? Elevation._ || Elevation.$ || "N/A" : Elevation */} 
                <p>⛰️ Elevasi: {Elevation} m</p>
                <p>📅 Mulai: {startDate}</p>
            </div>
        </Card>
    );
}
