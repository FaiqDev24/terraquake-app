import { useState, useEffect } from "react";
import { Spinner, Table } from "flowbite-react";
import CardList from "../components/CardList";

export default function Station() {
    const [stationData, setStationData] = useState([]);
    const [loading, setLoading] = useState(true);

    async function getDataStation() {
        const url = "https://api.terraquakeapi.com/v1/stations";
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            const result = await response.json();
            setStationData(result.payload);
            setLoading(false);
        } catch (error) {
            console.error(error.message);
            setLoading(false);
        }
    }

    useEffect(() => {
        getDataStation();
    }, []);

    if (loading == true) {
        return (
            <div className="block mx-auto mt-80 w-60">
                <Spinner /> Sedang memuat data...
            </div>
        );
    }

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Daftar Stasiun Gempa
            </h2>
            <CardList data={stationData} type={"station"} />
        </div>
    );
}