
import { useEffect, useRef, useState, useCallback } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

function JourneyMap({onLocationChange,  onRegisterJourneyControls})  {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const watchIdRef = useRef(null);
  const coordinatesRef = useRef([]);
  const mapLoadedRef = useRef(false);

  const [tracking, setTracking] = useState(false);
  const [error, setError] = useState("");
  const [safePlaces, setSafePlaces] = useState([]);
const [searchingPlaces, setSearchingPlaces] = useState(false);
const [placesError, setPlacesError] = useState("");

const safePlaceMarkersRef = useRef([]);

  // 1. Create Mapbox map
  useEffect(() => {
    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [77.2090, 28.6139],
      zoom: 13
    });

    mapRef.current = map;

    map.addControl(new mapboxgl.NavigationControl());

    map.on("load", () => {
      mapLoadedRef.current = true;

      map.addSource("journey-route", {
        type: "geojson",
        data: {
          type: "Feature",
          geometry: {
            type: "LineString",
            coordinates: []
          },
          properties: {}
        }
      });

      map.addLayer({
        id: "journey-route-line",
        type: "line",
        source: "journey-route",
        paint: {
          "line-color": "#2563eb",
          "line-width": 5
        }
      });
    });

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }

      map.remove();
      mapRef.current = null;
    };
  }, []);

  // 2. Update user's location on the map
  function updateLocation(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    onLocationChange?.({
      latitude,
      longitude
    });
    const newCoordinates = [longitude, latitude];
    coordinatesRef.current.push(newCoordinates);

    const map = mapRef.current;

    if (!map || !mapLoadedRef.current) return;

    // Create or move marker
    if (!markerRef.current) {
      markerRef.current = new mapboxgl.Marker({
        color: "#e63946"
      })
        .setLngLat(newCoordinates)
        .addTo(map);
    } else {
      markerRef.current.setLngLat(newCoordinates);
    }

    // Draw travelled path
    if (coordinatesRef.current.length >= 2) {
      map.getSource("journey-route").setData({
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: coordinatesRef.current
        },
        properties: {}
      });
    }

    // Keep map centred on the user
    map.easeTo({
      center: newCoordinates,
      duration: 500
    });

    console.log("Current location:", latitude, longitude);
  }
 
const searchSafePlaces = async () => {
    setSearchingPlaces(true);
    setPlacesError("");
    setSafePlaces([]);

    const token = import.meta.env.VITE_MAPBOX_TOKEN;
    const map = mapRef.current;

    if (!token) {
        setPlacesError("Mapbox token is missing.");
        setSearchingPlaces(false);
        return;
    }

    if (!map || !mapLoadedRef.current) {
        setPlacesError("Map is not ready yet.");
        setSearchingPlaces(false);
        return;
    }

    // Get the location at the centre of the map.
    const center = map.getCenter();
    const latitude = center.lat;
    const longitude = center.lng;

    try {
        const categories = [
            { query: "police station", label: "Police Station" },
            { query: "hospital", label: "Hospital" },
            { query: "pharmacy", label: "Pharmacy" },
            { query: "petrol pump", label: "Petrol Pump" }
        ];

        const results = await Promise.all(
            categories.map(async (category) => {
                const params = new URLSearchParams({
                    q: category.query,
                    proximity: `${longitude},${latitude}`,
                    country: "IN",
                    types: "poi",
                    limit: "5",
                    access_token: token
                });

                const response = await fetch(
                    `https://api.mapbox.com/search/searchbox/v1/forward?${params}`
                );

                const responseText = await response.text();

                console.log("Mapbox status:", response.status);
                console.log("Mapbox response:", responseText);

                if (!response.ok) {
                    throw new Error(
                        `Mapbox API error ${response.status}: ${responseText}`
                    );
                }

                const data = JSON.parse(responseText);

                return (data.features || []).map((feature) => ({
                    id: feature.properties.mapbox_id,
                    name: feature.properties.name ||
                          feature.properties.name_preferred ||
                          category.label,
                    address: feature.properties.full_address ||
                             feature.properties.place_formatted ||
                             "Address unavailable",
                    category: category.label,
                    coordinates: feature.geometry?.coordinates
                }));
            })
        );

        const places = results.flat().filter(place =>
            Array.isArray(place.coordinates) &&
            place.coordinates.length === 2
        );

        // Remove previous markers.
        safePlaceMarkersRef.current.forEach((item) => {
            item.marker.remove();
        });

        safePlaceMarkersRef.current = [];
        setSafePlaces(places);

        places.forEach((place) => {
            const markerElement = document.createElement("div");
            markerElement.className = "safe-place-marker";

            const marker = new mapboxgl.Marker({
                element: markerElement
            })
                .setLngLat(place.coordinates)
                .addTo(map);

            safePlaceMarkersRef.current.push({
                id: place.id,
                marker,
                element: markerElement
            });
        });

        if (places.length === 0) {
            setPlacesError("No nearby places found around this location.");
        }

          } catch (error) {
            console.error("Safe places search error:", error);
            setPlacesError(error.message);
        } finally {
            setSearchingPlaces(false);
        }
};


const stopTracking = useCallback(() => {
  if (watchIdRef.current !== null) {
    navigator.geolocation.clearWatch(watchIdRef.current);
    watchIdRef.current = null;
  }

  setTracking(false);
}, []);

const startTracking = useCallback(() => {
  if (!navigator.geolocation) {
    setError("Geolocation is not supported.");
    return;
  }

  if (watchIdRef.current !== null) return;

  setError("");
  coordinatesRef.current = [];

  watchIdRef.current = navigator.geolocation.watchPosition(
    updateLocation,
    (err) => {
      setError(err.message);
      stopTracking();
    },
    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 15000
    }
  );

  setTracking(true);
}, [stopTracking]);

   useEffect(() => {
  onRegisterJourneyControls?.({
    startTracking,
    stopTracking
  });
}, [onRegisterJourneyControls, startTracking, stopTracking]);

 
return (
  <div className="w-full  mx-auto p-4 md:p-6 bg-white rounded-2xl shadow-lg border border-gray-100 p-5">

    {/* Header */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Journey Guardian
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Your safety companion, every step of the way.
        </p>
      </div>

      <div className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium w-fit ${
        tracking
          ? "bg-green-50 text-green-700"
          : "bg-gray-100 text-gray-600"
      }`}>
        <span className={`w-2 h-2 rounded-full ${
          tracking ? "bg-green-500 animate-pulse" : "bg-gray-400"
        }`} />
        {tracking ? "Tracking Active" : "Not Tracking"}
      </div>
    </div>

    {/* Map */}
    <div className="relative overflow-hidden rounded-xl border border-gray-200">
      <div
        ref={mapContainer}
        className="w-full h-[350px] md:h-[450px]"
      />

      {tracking && (
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-md">
          <p className="text-xs font-semibold text-green-700">
            ● LIVE LOCATION
          </p>
        </div>
      )}
    </div>

    {/* Controls */}
    <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4">

      <div>
        <p className="text-sm font-semibold text-gray-800">
          {tracking ? "Your journey is in progress" : "Ready to travel?"}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {tracking
            ? "Aanchal is monitoring your current location."
            : "Start tracking when you're ready to travel."}
        </p>
      </div>

      {!tracking ? (
        <button
          onClick={startTracking}
          className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2"
        >
          <span>▶</span>
          Start Journey
        </button>
      ) : (
        <button
          onClick={stopTracking}
          className="w-full sm:w-auto px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2"
        >
          <span>■</span>
          End Journey
        </button>
      )}
      <div className="mt-4">
    <button
        type="button"
        onClick={searchSafePlaces}
        disabled={searchingPlaces}
        className="w-full sm:w-auto px-5 py-3 rounded-xl
                   bg-green-600 text-white font-semibold
                   hover:bg-green-700 disabled:opacity-60"
    >
        {searchingPlaces
            ? "Finding Nearby Places..."
            : "Find Nearby Safe Places"}
    </button>

    {placesError && (
        <p className="mt-3 text-sm text-red-600">
            {placesError}
        </p>
    )}
</div>
    </div>
{safePlaces.length > 0 && (
    <div className="mt-5">
        <h3 className="text-lg font-bold text-gray-900 mb-3">
            Nearby Places
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {safePlaces.map((place, index) => (
                <div
                    key={place.id || `${place.name}-${index}`}
                    className="p-4 border border-gray-200 rounded-xl"
                >
                    <p className="text-xs text-green-700 font-semibold">
                        {place.category}
                    </p>

                    <h4 className="font-semibold text-gray-900 mt-1">
                        {place.name}
                    </h4>

                    <p className="text-sm text-gray-500 mt-1">
                        {place.address}
                    </p>

                    <button
                        type="button"
                        onClick={() => {
                            safePlaceMarkersRef.current.forEach((item) => {
                                item.element.classList.toggle(
                                    "selected-safe-marker",
                                    item.id === place.id
                                );
                            });

                            mapRef.current?.flyTo({
                                center: place.coordinates,
                                zoom: 17,
                                speed: 1.2,
                                curve: 1.4,
                                essential: true
                            });
                        }}
                        className="text-sm text-blue-600 font-medium mt-3"
                    >
                        Show on Map →
                    </button>
                </div>
            ))}
        </div>
    </div>
)}
    {/* Error */}
    {error && (
      <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
        {error}
      </div>
    )}

    {/* Tracking message */}
    {tracking && (
      <div className="mt-4 p-3 bg-green-50 border border-green-100 rounded-lg flex items-center gap-2">
        <span className="text-green-600">✓</span>
        <p className="text-sm text-green-700">
          Your location is being tracked. Stay safe!
        </p>
      </div>
    )}

  </div>
);

}

export default JourneyMap;