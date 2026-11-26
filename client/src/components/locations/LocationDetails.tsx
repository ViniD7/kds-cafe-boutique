import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Location } from "../../types/location";

interface LocationDetailsProps {
  location: Location;
}

export const LocationDetails: React.FC<LocationDetailsProps> = ({ location }) => {
  return (
    <div className="kds-location-details" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.div
          key={location.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          <div>
            <span className="kds-location-details-badge">
              {location.category}
            </span>
          </div>

          <h4 className="kds-location-details-title">{location.name}</h4>

          <p className="kds-location-details-address">
            {location.address && (
              <>
                {location.address}
                <br />
                {location.neighborhood && `${location.neighborhood} • `}
              </>
            )}
            {location.city} — {location.state}
            {location.coordinatesLabel && (
              <>
                <br />
                <span style={{ fontFamily: "monospace", fontSize: "0.75rem", opacity: 0.75 }}>
                  COORD: {location.coordinatesLabel}
                  {location.altitude ? ` // ${location.altitude}` : ""}
                </span>
              </>
            )}
          </p>

          {location.features && location.features.length > 0 && (
            <ul className="kds-location-details-features">
              {location.features.map((feature, idx) => (
                <li key={idx} className="kds-location-details-feature">
                  <span className="kds-location-details-feature-bullet">◆</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          {location.googleMapsUrl && (
            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kds-location-details-cta"
            >
              <span>Abrir no Google Maps</span>
              <span>↗</span>
            </a>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default LocationDetails;
