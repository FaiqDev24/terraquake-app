import CardComp from "./CardComp";
import CardStationComp from "./CardStationComp";

export default function CardList({ data, type, children }) {

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {children}
                {
                    data.map((item) => type === "feature" ? (<CardComp key={item.properties.eventId} item={item} />) 
                    : 
                    (<CardStationComp key={item.stationId} item={item} />))
                }
            </div>
    );
}