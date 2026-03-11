import BannerComp from "./components/BannerComp";
import CardList from "./components/CardList";
import FilterComp from "./components/FilterComp";
import { Spinner } from "flowbite-react";
import { useEffect, useState } from "react";

export default function App() {
  const [earthQuakeData, setEarthQuakeData] = useState([]);
  const [stationData, setStationData] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [loading, setLoading] = useState(true);

  async function getDataEarthQuake() {
    const url = "https://api.terraquakeapi.com/v1/earthquakes/recent";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      setEarthQuakeData(result.payload);
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }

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
    }
  }

  useEffect(() => {
    getDataEarthQuake();
    getDataStation();
  }, []);

  if (loading == true) {
    return (
      <div className="block mx-auto mt-80 w-60">
        <Spinner /> Sedang memuat data...
      </div>
    );
  }

  function filteredData() {
    return earthQuakeData
      .filter((item) =>
        item.properties.place.toLowerCase().includes(searchValue.toLowerCase())
      )
      .sort((a, b) => {
        if (sortOrder === "terbesar") return b.properties.mag - a.properties.mag;
        if (sortOrder === "terkecil") return a.properties.mag - b.properties.mag;
        if (sortOrder === "terbaru")
          return new Date(b.properties.time) - new Date(a.properties.time);
        if (sortOrder === "terlama")
          return new Date(a.properties.time) - new Date(b.properties.time);
        return 0;
      });
  }

  return (
    <>
      <BannerComp />
      <FilterComp 
        onSearchChange={setSearchValue} 
        onSortChange={setSortOrder} 
        sortOrder={sortOrder}
      />
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Daftar Gempa Terkini
        </h2>
        <CardList data={filteredData()} type="feature" />
      </div>
    </>
  );
}
