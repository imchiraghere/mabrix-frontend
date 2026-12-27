import React from "react";
import withHOC from "../../utils/with-hoc";
import { PageProvider } from "./provider";
import LoginCard from "./components/login-card";

const Login = () => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#070a22] relative overflow-hidden p-4 sm:p-6 select-none font-[Manrope,sans-serif]">
      {/* Subtle atmospheric ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/[0.07] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[350px] h-[350px] bg-blue-500/[0.05] rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle geometric grid background pattern */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <LoginCard />
    </div>
  );
};

export default withHOC(PageProvider, Login);
