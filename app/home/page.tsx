"use client";
import { useEffect, useState } from "react";
import Header from "../shared/Header";
import Intro from "./components/Intro/Intro";
import Platform from "./components/Platform/Platform";
import CircularIndeterminate from "../shared/Loading";
export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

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
      <>
        <Header />
        <Intro />
        <Platform />
      </>
    );
  }
}
