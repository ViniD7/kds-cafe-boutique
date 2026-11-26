import React from "react";
import { Location } from "../../types/location";
import LocationItem from "./LocationItem";

interface LocationsListProps {
  locations: Location[];
  selectedId: string;
  onSelectLocation: (id: string) => void;
}

export const LocationsList: React.FC<LocationsListProps> = ({
  locations,
  selectedId,
  onSelectLocation,
}) => {
  return (
    <div className="kds-locations-list" role="tablist" aria-label="Localizações KDS Café">
      {locations.map((loc) => (
        <LocationItem
          key={loc.id}
          location={loc}
          isSelected={loc.id === selectedId}
          onSelect={() => onSelectLocation(loc.id)}
        />
      ))}
    </div>
  );
};

export default LocationsList;
