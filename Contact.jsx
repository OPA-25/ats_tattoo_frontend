import React, { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "./Contact.css";
import { calculateDistance } from "./distance";

// Fix leaflet marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// 🔒 Permanent Tattoo Shop Location
const SHOP = {
  name: "ATS Tattoo Studio",
  address:
    "ATS, Ground floor, Shyam Complex, Old Bus Stand Pandri, Raipur, Chhattisgarh",
  lat: 21.2473,
  lng: 81.6350,
};

// 📌 Auto-fit map to route
const FitBounds = ({ positions }) => {
  const map = useMap();
  if (positions.length > 0) {
    map.fitBounds(positions, { padding: [50, 50] });
  }
  return null;
};

// 🛒 Custom Shop Icon
const shopIcon = new L.DivIcon({
  className: "shop-marker",
  html: `
    <div class="shop-icon-wrapper">
      <img src="https://img.icons8.com/?size=100&id=114085&format=png&color=FFFFFF" alt="tattoo" />
      <span>ATS Studio</span>
    </div>
  `,
  iconSize: [140, 50],
  iconAnchor: [70, 50],
});

const Contact = () => {
  const [userAddress, setUserAddress] = useState("");
  const [distance, setDistance] = useState(null);
  const [userCoords, setUserCoords] = useState(null);

  const findDistance = async () => {
    if (!userAddress) return;

    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${userAddress}`
    );
    const data = await response.json();

    if (data.length === 0) {
      alert("Address not found");
      return;
    }

    const userLat = parseFloat(data[0].lat);
    const userLng = parseFloat(data[0].lon);

    setUserCoords([userLat, userLng]);

    const dist = calculateDistance(userLat, userLng, SHOP.lat, SHOP.lng);
    setDistance(dist.toFixed(2));
  };

  const routePositions = userCoords
    ? [
        [SHOP.lat, SHOP.lng],
        userCoords,
      ]
    : [];

  return (
    <div className="contact-page">
      <h2>Visit our Tattoo Studio</h2>
      <p className="subtitle">
        Find us and estimate how far you are from ATS Tattoo Studio.
      </p>

      <div className="contact-info">
        <p>
          <strong>Studio:</strong> {SHOP.name}
        </p>
        <p>
          <strong>Address:</strong> {SHOP.address}
        </p>
      </div>

      {/* Artist info strip */}
      <div className="artist-strip">
        <div className="artist-photo">
          <span>ATS</span>
        </div>
        <div className="artist-copy">
          <h3>Lead Artist – ....</h3>
          <p>
            ..... is a certified tattoo artist known for clean linework,
            custom lettering, and narrative‑driven designs crafted for each
            client.
          </p>
          <p>
            Every piece is planned with hygiene, skin placement, and long‑term
            healing in mind, so your tattoo looks sharp for years.
          </p>
        </div>
      </div>

      <div className="map-section">
        <MapContainer
          center={[SHOP.lat, SHOP.lng]}
          zoom={13}
          scrollWheelZoom={false}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          <Marker position={[SHOP.lat, SHOP.lng]} icon={shopIcon}>
            <Popup>
              <strong>{SHOP.name}</strong>
              <br />
              {SHOP.address}
            </Popup>
          </Marker>

          {userCoords && (
            <>
              <Marker position={userCoords}>
                <Popup>Your Location</Popup>
              </Marker>
              <Polyline
                positions={routePositions}
                color="#f72585"
                weight={4}
              />
              <FitBounds positions={routePositions} />
            </>
          )}
        </MapContainer>
      </div>

      <div className="distance-box">
        <h3>Check Distance to Studio</h3>
        <p>Enter your location to see how far you are from us.</p>

        <input
          type="text"
          placeholder="Enter your address or city"
          value={userAddress}
          onChange={(e) => setUserAddress(e.target.value)}
        />
        <button onClick={findDistance}>Calculate Distance</button>

        {distance && (
          <div className="distance-result">
            Distance: <span>{distance} KM</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;
