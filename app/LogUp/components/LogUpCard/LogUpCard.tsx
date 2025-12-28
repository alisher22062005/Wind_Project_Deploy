"use client";
import { MapPin, Zap } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
export default function LogUpCard() {
  const [isCustomer, setIsCustomer] = useState(true);
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  function handleClick() {
    axios
      .post("http://127.0.0.1:8000/api/auth/register/", {
        username: userName,
        email: email,
        password: password,
        is_company: false,
      })
      .then(() => router.push("/logIn"))
      .then((res) => console.log(res))
      .catch(() => alert("Check your email or password!"));
    // .catch((err) => console.log("ERROR", err.response.data));
  }

  return (
    <>
      {" "}
      <div className="flex items-center justify-center  ">
        <div className="flex flex-col w-full p-[5%]  gap-[2rem] rounded-[1rem] border-gray-300 border-[1px] bg-white lg:max-w-[450px] lg:p-8">
          <div className="flex flex-col items-center justify-center gap-[2rem] w-full">
            <div className="text-[1.1rem]">Sign up</div>
            <div className="flex justify-center bg-gray-200 w-full rounded-[2rem] p-[1%] text-[0.9rem] font-semibold ">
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
                placeholder="Enter your email"
                className="bg-gray-200 p-[0.3rem] rounded-[0.5rem] focus:border-gray-300 focus:border-[2px]   outline-none  text-[15px] lg:p-[0.5rem]"
              />
            </div>
            <div className="flex flex-col">
              <div className="text-[0.9rem] font-semibold">User name</div>
              <input
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your user name "
                className="bg-gray-200 p-[0.3rem] rounded-[0.5rem] focus:border-gray-300 focus:border-[2px]   outline-none text-[15px] lg:p-[0.5rem]"
              />
            </div>
            <div className="flex flex-col">
              <div className="text-[0.9rem] font-semibold">Password</div>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password "
                className="bg-gray-200 p-[0.3rem] rounded-[0.5rem] focus:border-gray-300 focus:border-[2px]   outline-none text-[15px] lg:p-[0.5rem]"
              />
            </div>
            <div>
              <button
                onClick={handleClick}
                className="bg-blue-600 w-full text-white font-semibold rounded-[0.5rem] p-[0.3rem] text-[0.9rem] p-[0.3rem] lg:p-[0.5rem]"
              >
                Sign up
              </button>
            </div>
          </div>
          <div className="flex justify-center text-[0.9rem] ">
            Already have an account?
            <Link href={"logIn"}>
              <span className="text-green-500 font-semibold">Sign in</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
