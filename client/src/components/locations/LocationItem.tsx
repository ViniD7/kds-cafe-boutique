import React from "react";
import { Location } from "../../types/location";

interface LocationItemProps {
  location: Location;
  isSelected: boolean;
  onSelect: () => void;
}

export const LocationItem: React.FC<LocationItemProps> = ({
  location,
  isSelected,
  onSelect,
}) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <div
      role="tab"
      tabIndex={0}
      aria-selected={isSelected}
      className={`kds-location-item ${isSelected ? "is-selected" : ""}`}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
    >
      <div className="kds-location-item-top">
        <span className="kds-location-item-category">{location.type}</span>
        <span className="kds-location-item-indicator" />
      </div>

      <h3 className="kds-location-item-name">{location.name}</h3>

      <p className="kds-location-item-desc">
        {location.address || location.description}
      </p>

      {location.coordinatesLabel && (
        <span className="kds-location-item-coords">
          {location.coordinatesLabel}
          {location.altitude ? ` • ${location.altitude}` : ""}
        </span>
      )}
    </div>
  );
};

export default LocationItem;
