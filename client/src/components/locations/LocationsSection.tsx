import React, { useState } from "react";
import { motion } from "framer-motion";
import { locations } from "../../data/locations";
import LocationsList from "./LocationsList";
import LocationDetails from "./LocationDetails";
import InteractiveMap from "./InteractiveMap";
import "./Locations.css";

export const LocationsSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>("origin");

  const selectedLocation =
    locations.find((l) => l.id === selectedId) || locations[0];

  return (
    <section id="localizacoes" className="kds-locations-section">
      <div className="kds-locations-wrapper">
        {/* Section Header with Editorial Storytelling */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="kds-locations-header"
        >
          <div>
            <div className="kds-locations-eyebrow">
              <span className="kds-locations-eyebrow-dot" />
              <span className="kds-locations-eyebrow-text">
                Geografia Sagrada &amp; Ateliê
              </span>
            </div>
            <h2 className="kds-locations-title">
              Nossas <span className="kds-locations-title-italic">Localizações</span>
            </h2>
            <div className="kds-locations-journey">
              <span>ORIGEM // CAPARAÓ</span>
              <span className="kds-locations-journey-arrow">➔</span>
              <span>EXPERIÊNCIA // VILA VELHA</span>
            </div>
          </div>

          <p className="kds-locations-header-desc">
            Do solo mineral e noites frias de montanha a mais de 1.400m de altitude até a nossa
            cafeteria à beira-mar. Explore a rota da nossa safra de cafés especiais.
          </p>
        </motion.div>

        {/* Main Interactive Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.2, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="kds-locations-grid"
        >
          {/* Left Column: Navigation Tabs & Selected Details */}
          <div className="kds-locations-sidebar">
            <LocationsList
              locations={locations}
              selectedId={selectedId}
              onSelectLocation={setSelectedId}
            />

            <LocationDetails location={selectedLocation} />
          </div>

          {/* Right Column: High-Performance MapLibre Map */}
          <InteractiveMap
            locations={locations}
            selectedId={selectedId}
            onSelectLocation={setSelectedId}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default LocationsSection;
