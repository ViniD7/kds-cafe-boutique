import React, { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Location } from "../../types/location";

interface InteractiveMapProps {
  locations: Location[];
  selectedId: string;
  onSelectLocation: (id: string) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  locations,
  selectedId,
  onSelectLocation,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<string, { marker: maplibregl.Marker; element: HTMLElement }>>(
    new Map()
  );

  const activeLocation = locations.find((l) => l.id === selectedId) || locations[0];

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (typeof window === "undefined") return;

    const initialLocation = locations.find((l) => l.id === "origin") || locations[0];

    const cartoApiKey = import.meta.env.VITE_CARTO_API_KEY;

    // Use CARTO if an API key is configured, or ESRI Dark Canvas (100% free, dark, without watermark)
    const mapStyle: maplibregl.StyleSpecification = cartoApiKey
      ? {
          version: 8,
          sources: {
            "carto-dark": {
              type: "raster",
              tiles: [
                `https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png?api_key=${cartoApiKey}`,
                `https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png?api_key=${cartoApiKey}`,
                `https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png?api_key=${cartoApiKey}`,
              ],
              tileSize: 256,
              attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> &copy; <a href="https://carto.com/" target="_blank" rel="noopener">CARTO</a>',
            },
          },
          layers: [
            {
              id: "carto-dark-layer",
              type: "raster",
              source: "carto-dark",
              minzoom: 0,
              maxzoom: 20,
            },
          ],
        }
      : {
          version: 8,
          sources: {
            "esri-dark-base": {
              type: "raster",
              tiles: [
                "https://services.arcgisonline.com/arcgis/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
              ],
              tileSize: 256,
              attribution:
                '&copy; <a href="https://www.esri.com/" target="_blank" rel="noopener">Esri</a> &copy; OpenStreetMap contributors',
            },
            "esri-dark-reference": {
              type: "raster",
              tiles: [
                "https://services.arcgisonline.com/arcgis/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
              ],
              tileSize: 256,
            },
          },
          layers: [
            {
              id: "esri-dark-base-layer",
              type: "raster",
              source: "esri-dark-base",
              minzoom: 0,
              maxzoom: 18,
            },
            {
              id: "esri-dark-reference-layer",
              type: "raster",
              source: "esri-dark-reference",
              minzoom: 0,
              maxzoom: 18,
            },
          ],
        };

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: mapStyle,
      center: [initialLocation.longitude, initialLocation.latitude],
      zoom: initialLocation.zoom,
      attributionControl: false,
      scrollZoom: true,
      dragPan: true,
      dragRotate: false,
    });

    mapRef.current = map;

    // Create markers for each location
    locations.forEach((loc) => {
      const isOrigin = loc.id === "origin";
      const markerEl = document.createElement("button");
      markerEl.type = "button";
      markerEl.className = `kds-custom-marker ${loc.id === initialLocation.id ? "is-active" : ""}`;
      markerEl.setAttribute("aria-label", loc.name);

      const pulseEl = document.createElement("span");
      pulseEl.className = "kds-marker-pulse";

      const discEl = document.createElement("span");
      discEl.className = "kds-marker-disc";

      // SVG icon
      const svgIcon = isOrigin
        ? `<svg class="kds-marker-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20L9 10L14 17L17 12L21 20H3Z"/><path d="M12 3V6"/></svg>`
        : `<svg class="kds-marker-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V17C6 19 8 20 10 20H14C16 20 18 19 18 17V9H6Z"/><path d="M18 11H20C21 11 22 12 22 13V14C22 15 21 16 20 16H18"/><path d="M8 5C8 5 9 3 10 3M12 5C12 5 13 3 14 3"/></svg>`;

      discEl.innerHTML = svgIcon;

      const tooltipEl = document.createElement("span");
      tooltipEl.className = "kds-marker-tooltip";
      tooltipEl.innerText = isOrigin ? "Origem // Iúna" : "Cafeteria // Vila Velha";

      markerEl.appendChild(pulseEl);
      markerEl.appendChild(discEl);
      markerEl.appendChild(tooltipEl);

      markerEl.addEventListener("click", (e) => {
        e.stopPropagation();
        onSelectLocation(loc.id);
      });

      const marker = new maplibregl.Marker({ element: markerEl })
        .setLngLat([loc.longitude, loc.latitude])
        .addTo(map);

      markersRef.current.set(loc.id, { marker, element: markerEl });
    });

    return () => {
      markersRef.current.clear();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Handle flyTo and marker highlights on selectedId change
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Update marker active styles
    markersRef.current.forEach(({ element }, id) => {
      if (id === selectedId) {
        element.classList.add("is-active");
      } else {
        element.classList.remove("is-active");
      }
    });

    const target = locations.find((l) => l.id === selectedId);
    if (!target) return;

    map.flyTo({
      center: [target.longitude, target.latitude],
      zoom: target.zoom,
      duration: 2200,
      speed: 0.8,
      curve: 1.42,
      essential: true,
    });
  }, [selectedId, locations]);

  const handleZoomIn = () => {
    mapRef.current?.zoomIn({ duration: 300 });
  };

  const handleZoomOut = () => {
    mapRef.current?.zoomOut({ duration: 300 });
  };

  return (
    <div className="kds-map-wrapper">
      {/* Top Floating Badge */}
      <div className="kds-map-badge">
        <span className="kds-map-badge-label">Localização em Foco</span>
        <span className="kds-map-badge-value">
          {activeLocation.city} — {activeLocation.state}
        </span>
      </div>

      {/* Map Canvas */}
      <div ref={mapContainerRef} className="kds-map-canvas" />

      {/* Custom Minimalist Zoom Controls */}
      <div className="kds-map-zoom-controls">
        <button
          type="button"
          onClick={handleZoomIn}
          className="kds-map-zoom-btn"
          aria-label="Aproximar mapa"
        >
          +
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          className="kds-map-zoom-btn"
          aria-label="Afastar mapa"
        >
          −
        </button>
      </div>
    </div>
  );
};

export default InteractiveMap;
