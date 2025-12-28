"use client";
import {
  MapContainer,
  TileLayer,
  useMapEvents,
  Marker,
  Polygon,
} from "react-leaflet";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import * as turf from "@turf/turf";
import axios from "axios";
import { useRouter } from "next/navigation";
import CircularIndeterminate from "../shared/Loading";

function ClickHandler({
  addPoint,
}: {
  addPoint: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(e) {
      addPoint(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function Map() {
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  const [randomPoints, setRandomPoints] = useState<{ x: number; y: number }[]>(
    []
  );
  const [numPoints, setNumPoints] = useState<number>(3);
  const P: [number, number][] = points.map((p) => [p.x, p.y]);
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    localStorage.getItem("LogIn") != "Yes" ? router.push("logIn") : "";
  });

  // Function to order points to form a proper rectangle/square
  const orderPointsAsRectangle = (pts: { x: number; y: number }[]) => {
    if (pts.length !== 4) return pts;

    // Find centroid
    const centerX = pts.reduce((sum, p) => sum + p.x, 0) / 4;
    const centerY = pts.reduce((sum, p) => sum + p.y, 0) / 4;

    // Sort by angle from centroid
    const sorted = [...pts].sort((a, b) => {
      const angleA = Math.atan2(a.y - centerY, a.x - centerX);
      const angleB = Math.atan2(b.y - centerY, b.x - centerX);
      return angleA - angleB;
    });

    return sorted;
  };

  const addPoint = (lat: number, lng: number) => {
    if (points.length < 4) {
      setPoints((prev) => [...prev, { x: lat, y: lng }]);
    }
  };

  // Get ordered points for display
  const orderedPoints =
    points.length === 4 ? orderPointsAsRectangle(points) : points;
  const orderedP: [number, number][] = orderedPoints.map((p) => [p.x, p.y]);

  const generateRandomPointsInPolygon = () => {
    if (points.length !== 4) {
      alert("Please click 4 points to form a square first!");
      return;
    }

    if (numPoints < 1 || numPoints > 100) {
      alert("Please enter a number between 1 and 100!");
      return;
    }

    // Use ordered points for polygon creation
    const orderedPts = orderPointsAsRectangle(points);
    const polygonCoords: [number, number][] = [
      ...orderedPts.map((p) => [p.x, p.y] as [number, number]),
      [orderedPts[0].x, orderedPts[0].y],
    ];

    const polygon = turf.polygon([polygonCoords]);
    const bbox = turf.bbox(polygon);
    const generatedPoints: { x: number; y: number }[] = [];

    // Generate random points within the bounding box and check if they're inside the polygon
    let attempts = 0;
    const maxAttempts = numPoints * 100; // Prevent infinite loops

    while (generatedPoints.length < numPoints && attempts < maxAttempts) {
      attempts++;

      // Generate random point within bounding box
      const randomLat = bbox[0] + Math.random() * (bbox[2] - bbox[0]);
      const randomLng = bbox[1] + Math.random() * (bbox[3] - bbox[1]);
      const point = turf.point([randomLat, randomLng]);

      // Check if point is inside polygon
      if (turf.booleanPointInPolygon(point, polygon)) {
        generatedPoints.push({ x: randomLat, y: randomLng });
      }
    }

    setRandomPoints(generatedPoints);
  };

  const resetMap = () => {
    setPoints([]);
    setRandomPoints([]);
  };

  const goToHomePage = () => {
    window.location.href = "/";
  };

  const blueIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });

  const windmillIcon = new L.Icon({
    iconUrl: "/windmil.png",
    iconSize: [70, 70],
    iconAnchor: [35, 70],
    popupAnchor: [0, -70],
  });

  if (loading) {
    return (
      <>
        <div className="h-[100vh] w-full flex items-center justify-center">
          <CircularIndeterminate />
        </div>
        ;
      </>
    );
  } else {
    return (
      <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Header */}
        <div className="bg-white shadow-md border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg shadow-sm">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">
                  Wind Farm Planner
                </h1>
                <p className="text-sm text-slate-500">Global Coverage</p>
              </div>
            </div>
            <button
              onClick={goToHomePage}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              Home
            </button>
          </div>
        </div>

        {/* Map Container */}
        <div className="flex-1 p-4">
          <div className="h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <MapContainer
              zoom={4}
              center={[48.0, 67.0]}
              style={{ height: "100%", width: "100%" }}
              scrollWheelZoom={true}
              dragging={true}
              touchZoom={true}
              doubleClickZoom={true}
              boxZoom={true}
              keyboard={true}
              zoomControl={true}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <ClickHandler addPoint={addPoint} />

              {points.length === 4 && (
                <Polygon
                  positions={orderedP}
                  pathOptions={{
                    color: "#3b82f6",
                    fillColor: "#60a5fa",
                    fillOpacity: 0.25,
                    weight: 3,
                  }}
                />
              )}

              {points.map((p, i) => (
                <Marker icon={blueIcon} key={i} position={[p.x, p.y]} />
              ))}

              {randomPoints.map((p, i) => (
                <Marker key={i} position={[p.x, p.y]} icon={windmillIcon} />
              ))}
            </MapContainer>
          </div>
        </div>

        {/* Control Panel */}
        <div className="bg-white shadow-lg border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-6 py-5">
            <div className="flex flex-wrap items-center justify-center gap-4">
              {/* Status Cards */}
              <div className="flex gap-3">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 px-4 py-2 rounded-lg border border-blue-200 shadow-sm">
                  <div className="text-xs font-medium text-blue-600 mb-0.5">
                    Selected Points
                  </div>
                  <div className="text-2xl font-bold text-blue-700">
                    {points.length}
                    <span className="text-sm font-normal text-blue-500">
                      /4
                    </span>
                  </div>
                </div>

                {randomPoints.length > 0 && (
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 px-4 py-2 rounded-lg border border-green-200 shadow-sm animate-fadeIn">
                    <div className="text-xs font-medium text-green-600 mb-0.5">
                      Wind Turbines
                    </div>
                    <div className="text-2xl font-bold text-green-700">
                      {randomPoints.length}
                    </div>
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className="h-12 w-px bg-slate-200 hidden sm:block"></div>

              {/* Number Input */}
              <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-lg border border-slate-200 shadow-sm">
                <label
                  htmlFor="numPoints"
                  className="text-sm font-medium text-slate-700 whitespace-nowrap"
                >
                  Number of Turbines:
                </label>
                <input
                  id="numPoints"
                  type="number"
                  min="1"
                  max="100"
                  value={numPoints}
                  onChange={(e) =>
                    setNumPoints(
                      Math.max(1, Math.min(100, parseInt(e.target.value) || 1))
                    )
                  }
                  className="w-20 px-3 py-1.5 border-2 border-slate-300 rounded-lg text-center font-semibold text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => generateRandomPointsInPolygon()}
                  disabled={points.length !== 4}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-slate-300 disabled:to-slate-400 text-white rounded-lg font-semibold shadow-md hover:shadow-lg disabled:shadow-none disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:transform-none"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  Generate
                </button>

                <button
                  onClick={resetMap}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  Reset
                </button>
              </div>
            </div>

            {/* Instructions */}
            {points.length < 4 && (
              <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div>
                  <p className="text-sm font-medium text-blue-900">
                    Navigate anywhere on the map and click to select 4 points
                    for your wind farm area
                  </p>
                  <p className="text-xs text-blue-700 mt-1">
                    Use mouse wheel to zoom, drag to pan, or use the zoom
                    controls. After selecting 4 points, you can generate wind
                    turbine locations.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <style jsx global>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out;
          }
        `}</style>
      </div>
    );
  }
}
