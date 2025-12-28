"use client";
import { MapPin, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { ClientInterface } from "@/app/interfaces/Client";
import { useRouter } from "next/navigation";
export default function LogInCard() {
  const [isCustomer, setIsCustomer] = useState(true);
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [allClients, setAllClients] = useState<ClientInterface[]>([]);
  const [allCustomers, setAllCustomers] = useState<ClientInterface[]>([]);
  const [email, setEmail] = useState("");
  const router = useRouter();

  function handleClick() {
    axios
      .post("http://127.0.0.1:8000/api/auth/login/", {
        email: email,
        password: password,
      })
      .then((res) => {
        console.log(res.data.user);
        localStorage.setItem("LogIn", "Yes");
        router.push("/Map");
      })
      .catch((err) => console.log(err.response.data));
  }

  return (
    <>
      {" "}
      <div className="flex items-center justify-center  ">
        <section className="flex flex-col w-full p-[5%]  gap-[2rem] rounded-[1rem] border-gray-300 border-[1px] bg-white lg:max-w-[450px] lg:p-8">
          <div className="flex flex-col items-center justify-center gap-[2rem] w-full">
            <div className="text-[1.1rem]">Welcome back</div>
            <div className="flex justify-center bg-gray-200 w-full rounded-[2rem] p-[1%] text-[0.9rem] font-semibold">
              <button
                onClick={() => setIsCustomer(true)}
                className={`flex justify-center gap-[0.5rem] basis-[49%]  rounded-[2rem] p-[1%] ${
                  isCustomer ? "bg-white" : "bg-gray-200"
                }`}
              >
                <div className="flex items-center">
                  {" "}
                  <MapPin size={17} />
                </div>
                Customer
              </button>
              <button
                onClick={() => setIsCustomer(false)}
                className={`flex justify-center gap-[0.5rem] basis-[49%]  rounded-[2rem] p-[1%] ${
                  !isCustomer ? "bg-white" : "bg-gray-200"
                }`}
              >
                <div className="flex items-center">
                  {" "}
                  <Zap size={17} />
                </div>
                Seller
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-[1rem]">
            <div className="flex flex-col">
              <div className="text-[0.9rem] font-semibold">Email</div>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email or username"
                className="bg-gray-200 p-[0.3rem] rounded-[0.5rem] focus:border-gray-300 focus:border-[2px]   outline-none  text-[15px] lg:p-[0.5rem]"
              />
            </div>
            <div className="flex flex-col">
              <div className="text-[0.9rem] font-semibold">Password</div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password "
                className="bg-gray-200 p-[0.3rem] rounded-[0.5rem] focus:border-gray-300 focus:border-[2px]   outline-none text-[15px] lg:p-[0.5rem]"
              />
            </div>
            <div>
              {" "}
              <button
                onClick={handleClick}
                className="bg-blue-600 w-full text-white font-semibold rounded-[0.5rem] p-[0.3rem] text-[0.9rem] p-[0.3rem] lg:p-[0.5rem]"
              >
                Sign in
              </button>
            </div>
          </div>
          <div className="flex justify-center text-[0.9rem] ">
            Don't have an account?{" "}
            <Link href="/LogUp">
              {" "}
              <span className="text-green-500 font-semibold">Sign up</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
