"use client";
import axios from "axios";
import LogInHead from "./shared/LogInHead/LogInHead";
import { useEffect, useState } from "react";
import Header from "../shared/Header";
import LogInCard from "./components/LogInCard/LogInCard";
import CircularIndeterminate from "../shared/Loading";
export default function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    axios
      .post("http://127.0.0.1:8000/api/auth/login/", {
        email: "user@gmail.com",
        password: "password_user",
      })
      .then((res) => console.log(res.data.user))
      .catch((err) => console.log("ERROR", err));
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
        <div className="flex flex-col gap-[1.5rem] bg-gradient-to-br from-blue-50 via-green-50 to-white min-h-screen ">
          <LogInHead
            text={"Sign in to your account"}
            des={"Access your dashboard and manage your energy"}
          />
          <LogInCard />
        </div>
      </>
    );
  }
}
