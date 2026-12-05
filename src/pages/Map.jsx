// MEMBER 4 - Interactive map using React Leaflet and OpenStreetMap.
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { getAllPlaces, getAllCategories } from "../services/placeService";
import "../styles/favorites-map.css";

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const EGYPT_CENTER = [26.8206, 30.8025];

function isValidCoordinates(place) {
  if (
    place.latitude === null ||
    place.latitude === undefined ||
    place.longitude === null ||
    place.longitude === undefined ||
    String(place.latitude).trim() === "" ||
    String(place.longitude).trim() === ""
  ) {
    return false;
  }

  const lat = Number(place.latitude);
  const lng = Number(place.longitude);

  return Number.isFinite(lat) && Number.isFinite(lng) &&
    lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

function FitMapToPlaces({ places }) {
  const map = useMap();

  useEffect(() => {
    if (!places.length) return;
    const bounds = L.latLngBounds(
      places.map((place) => [Number(place.latitude), Number(place.longitude)])
    );
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 11 });
  }, [map, places]);

  return null;
}

function PinIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0-5z" />
    </svg>
  );
}

export default function Map() {
  const [places, setPlaces] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMapData() {
      setLoading(true);
      setError("");
      try {
        const [placesData, categoriesData] = await Promise.all([
          getAllPlaces(),
          getAllCategories(),
        ]);

        if (active) {
          setPlaces(placesData.filter((place) =>
            (!place.status || place.status.toLowerCase() === "approved") &&
            isValidCoordinates(place)
          ));
          setCategories(categoriesData);
        }
      } catch (requestError) {
        console.error("Error loading map:", requestError);
        if (active) setError("We couldn't load the map. Please make sure the API server is running.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMapData();
    return () => {
      active = false;
    };
  }, []);

  const filteredPlaces = useMemo(() => (
    places.filter((place) =>
      !categoryFilter || String(place.categoryId) === String(categoryFilter)
    )
  ), [places, categoryFilter]);

  if (loading) {
    return <main className="map-page"><div className="map-state">Loading map...</div></main>;
  }

  if (error) {
    return (
      <main className="map-page">
        <div className="map-state map-error">
          <h2>Map unavailable</h2>
          <p>{error}</p>
          <button className="favorites-action" onClick={() => window.location.reload()}>Try again</button>
        </div>
      </main>
    );
  }

  return (
    <main className="map-page">
      <div className="map-container">
        <header className="map-heading">
          <div>
            <span className="map-eyebrow">DISCOVER EGYPT</span>
            <h1>Explore the map</h1>
            <p>Find hidden places, local favorites and unique destinations across Egypt.</p>
          </div>

          <label className="map-filter">
            <span>Filter by category</span>
            <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </label>
        </header>

        <div className="map-toolbar">
          <span><PinIcon /> {filteredPlaces.length} {filteredPlaces.length === 1 ? "place" : "places"} on the map</span>
          <span>Select a marker to preview a place</span>
        </div>

        {filteredPlaces.length === 0 ? (
          <section className="favorites-empty map-empty">
            <h2>No places found</h2>
            <p>There are no approved places with map coordinates in this category.</p>
          </section>
        ) : (
          <div className="interactive-map">
            <MapContainer center={EGYPT_CENTER} zoom={6} scrollWheelZoom className="leaflet-map">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <FitMapToPlaces places={filteredPlaces} />

              {filteredPlaces.map((place) => {
                const category = categories.find((item) =>
                  String(item.id) === String(place.categoryId)
                );

                return (
                  <Marker
                    key={place.id}
                    position={[Number(place.latitude), Number(place.longitude)]}
                  >
                    <Popup>
                      <div className="map-popup">
                        {place.images?.[0] && (
                          <img src={place.images[0]} alt={place.name} />
                        )}
                        {category && <span className="map-popup-category">{category.name}</span>}
                        <strong>{place.name}</strong>
                        <span className="map-popup-city"><PinIcon /> {place.city || place.address || "Egypt"}</span>
                        {place.rating != null && (
                          <span className="map-popup-rating">★ {Number(place.rating).toFixed(1)} / 5</span>
                        )}
                        {place.description && <p>{place.description}</p>}
                        <Link to={`/placeDetails/${place.id}`} className="map-popup-link">
                          View details →
                        </Link>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          </div>
        )}

        <p className="map-footnote">Map locations are based on the coordinates provided for each place.</p>
      </div>
    </main>
  );
}
