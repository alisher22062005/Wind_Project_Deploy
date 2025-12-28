"use client";
import BlueButton from "@/app/shared/Buttons/BlueButton";
import GreenButton from "@/app/shared/Buttons/GreenButton";
import WhiteButton from "@/app/shared/Buttons/WhiteButton";
import Image from "next/image";
import windM from "../../../../public/WindM.jpeg";
import { useEffect, useState } from "react";
import axios from "axios";
import { HeroInterface } from "@/app/interfaces/Hero";
import { useRouter } from "next/navigation";

export default function Intro() {
  const [heroData, setHeroData] = useState<HeroInterface>();
  const router = useRouter();
  useEffect(() => {
    axios
      .get<HeroInterface>("http://localhost:4000/hero")
      .then((res) => setHeroData(res.data))
      .catch(() => console.log("Error"));
  }, []);

  useEffect(() => {
    console.log("HeroData:", heroData);
  }, [heroData]);
  return (
    <>
      <div className="flex flex-col pt-[10%] bg-gradient-to-br from-blue-50 via-green-50 to-white  py-20 overflow-hidden  justify-center items-center gap-[2rem] lg:flex-row lg:gap-[5%]">
        <div className="flex w-[95%] flex-col gap-[1.5rem] justify-center items-center lg:w-[40%] lg:items-start">
          <div className="flex justify-center bg-green-100 text-green-700 p-[2%] rounded-[2rem] w-[200px] text-[0.9rem]">
            Powered by Regional Data
          </div>
          <div className=" text-[2.5rem] font-bold text-center lg:text-[3.5rem] lg:text-left leading-tight">
            Optimize Wind Energy Generation by Region
          </div>
          <div className="text-center text-gray-500 text-[1.2rem] lg:text-left">
            Use advanced regional data and interactive maps to find the best
            locations for wind turbine installation. Maximize energy efficiency
            and profitability with data-driven insights.
          </div>
          <div className="flex flex-col gap-[1rem] w-full lg:flex-row lg:justify-start lg:gap-[3%] ">
            <div onClick={() => router.push("/Map")}>
              <BlueButton text="Analyze your Site" />
            </div>
            <div onClick={() => router.push("/Map")}>
              {" "}
              <GreenButton text="Explore Regions" />
            </div>
          </div>
        </div>
        <div className="w-[95%] relative h-[50vh]  lg:w-[30%] lg:h-[400px] ">
          <Image
            className="rounded-[1rem] object-cover "
            src={windM}
            alt="Image"
            fill
          />
        </div>
      </div>
    </>
  );
}
