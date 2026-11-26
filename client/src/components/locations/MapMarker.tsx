import React from "react";
import { Location } from "../../types/location";

interface MapMarkerProps {
  location: Location;
  isSelected: boolean;
  onClick: () => void;
}

export const MapMarker: React.FC<MapMarkerProps> = ({
  location,
  isSelected,
  onClick,
}) => {
  const isOrigin = location.id === "origin";

  return (
    <button
      type="button"
      className={`kds-custom-marker ${isSelected ? "is-active" : ""}`}
      onClick={onClick}
      aria-label={`Ver ${location.name}`}
      title={location.name}
    >
      <span className="kds-marker-pulse" />
      <span className="kds-marker-disc">
        {isOrigin ? (
          <svg
            className="kds-marker-icon-svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 20L9 10L14 17L17 12L21 20H3Z" />
            <path d="M12 3V6" />
          </svg>
        ) : (
          <svg
            className="kds-marker-icon-svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9V17C6 19 8 20 10 20H14C16 20 18 19 18 17V9H6Z" />
            <path d="M18 11H20C21 11 22 12 22 13V14C22 15 21 16 20 16H18" />
            <path d="M8 5C8 5 9 3 10 3M12 5C12 5 13 3 14 3" />
          </svg>
        )}
      </span>
      <span className="kds-marker-tooltip">
        {isOrigin ? "Origem // Iúna" : "Cafeteria // Vila Velha"}
      </span>
    </button>
  );
};

export default MapMarker;
