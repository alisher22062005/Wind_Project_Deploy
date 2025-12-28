"use client";
import { Menu, Wind } from "lucide-react";
import GreenButton from "./Buttons/GreenButton";
import Link from "next/link";
import { useEffect } from "react";

export default function Header() {
  function handleLogout() {
    if (localStorage.getItem("LogIn") == "Yes")
      localStorage.removeItem("LogIn");
  }

  useEffect(() => {}, [localStorage.getItem("LogIn")]);

  return (
    <>
      <div className="flex w-full  p-[3%] gap-[3%]  border-b-[2px] border-b-gray-300 lg:p-[1%] ">
        <div className="flex gap-[0.5rem] basis-[40%] lg:basis-[20%] lg:justify-center">
          <div className="flex items-center justify-center">
            <Wind className="text-green-600" size={30} />
          </div>

          <div className="flex items-center font-semibold lg:text-[1.3rem]">
            WindEnergy
          </div>
        </div>
        <div className="hidden lg:flex gap-[3%] items-center basis-[60%] justify-center">
          <Link href="/home" className=" text-[1.1rem] hover:text-green-400">
            Home
          </Link>
          <Link href="/Map" className=" text-[1.1rem] hover:text-green-400">
            Map
          </Link>
          <Link
            href="/about-us"
            className="flex items-center text-[1.1rem] hover:text-green-400"
          >
            About us
          </Link>
        </div>
        <div
          onClick={handleLogout}
          className="flex basis-[60%] justify-end lg:basis-[20%] lg:justify-center gap-[0.5rem] "
        >
          <Link
            href={`${
              localStorage?.getItem("LogIn") == "Yes" ? "/home" : "/logIn"
            }`}
          >
            {" "}
            <GreenButton
              text={`${
                localStorage.getItem("LogIn") == "Yes" ? "LogOut" : "LogIn"
              }`}
            />
          </Link>

          <div className="flex items-center lg:hidden">
            <Menu />
          </div>
        </div>
      </div>
    </>
  );
}
