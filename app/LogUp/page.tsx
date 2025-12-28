"use client";
import LogInHead from "../logIn/shared/LogInHead/LogInHead";
import Header from "../shared/Header";
import LogUpCard from "./components/LogUpCard/LogUpCard";
import { useState, useEffect } from "react";
import CircularIndeterminate from "../shared/Loading";
export default function LogUp() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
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
        <div className="flex flex-col gap-[1.5rem] bg-gradient-to-br from-blue-50 via-green-50 to-white min-h-screen">
          <LogInHead
            text={"Create your account"}
            des={"Start optimizing wind energy today"}
          />
          <LogUpCard />;
        </div>
      </>
    );
  }
}
