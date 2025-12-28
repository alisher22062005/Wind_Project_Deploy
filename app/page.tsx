"use client";
import dynamic from "next/dynamic";
import Home from "./home/page";
import { Marker, useMapEvents } from "react-leaflet";
import { useState, useEffect } from "react";
// import { point } from "@turf/turf";

const Map = dynamic(() => import("@/app/Map/page"), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

export default function App() {
  // const [points, setPoints] = useState<{ x: number; y: number }[]>([]);

  return (
    <>
      <Home />
    </>
  );
}
