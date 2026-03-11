import { TextInput } from "flowbite-react";
import { IoIosSearch } from "react-icons/io";
import { Dropdown, DropdownItem } from "flowbite-react";

export default function FilterComp({ onSearchChange, onSortChange, sortOrder }) {
  const sortLabels = {
    "terbaru": "Gempa Terbaru",
    "terlama": "Gempa Terlama",
    "terbesar": "Gempa Terbesar",
    "terkecil": "Gempa Terkecil",
  };

  return (
    <div className="flex justify-center mx-10 mt-5">
      <div className="w-4xl">
        <TextInput
          id="email4"
          type="email"
          icon={IoIosSearch}
          placeholder="Cari lokasi gempa..."
          onKeyUp={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <Dropdown label={sortOrder ? sortLabels[sortOrder] : "Urutkan Data"} color="alternative" className="ms-3 w-sm" dismissOnClick={true}>
        <DropdownItem onClick={() => onSortChange("terbaru")}>Gempa Terbaru</DropdownItem>
        <DropdownItem onClick={() => onSortChange("terlama")}>Gempa Terlama</DropdownItem>
        <DropdownItem onClick={() => onSortChange("terbesar")}>Gempa Terbesar</DropdownItem>
        <DropdownItem onClick={() => onSortChange("terkecil")}>Gempa Terkecil</DropdownItem>
      </Dropdown>
    </div>
  );
}