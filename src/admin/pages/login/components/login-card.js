import React from "react";
import {
  LockIcon,
  MailIcon,
  EyeIcon,
  EyeOffIcon,
  ArrowRightIcon,
  SunIcon,
  ShieldCheckIcon,
} from "@animateicons/react/lucide";
import Button from "../../../components/button";
import { usePageProvider } from "../provider";

export default function LoginCard() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    rememberMe,
    setRememberMe,
    error,
    isLoading,
    handleLogin,
  } = usePageProvider();

  return (
    <div className="w-full max-w-[430px] rounded-3xl bg-[#0c1130]/90 backdrop-blur-2xl border border-white/10 p-7 sm:p-9 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] relative z-10 select-none">
      {/* Top Solar Brand Emblem */}
      <div className="flex flex-col items-center text-center mb-6">
        <div className="relative mb-3 group">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#f97316] to-[#ffbe18] opacity-40 blur-md group-hover:opacity-70 transition duration-300" />
          {/* White background logo box as requested */}
          <div className="relative w-16 h-16 rounded-2xl bg-white border border-slate-200 p-2.5 flex items-center justify-center shadow-lg">
            <img
              src="/assets/images/logo/logo.png"
              alt="Raysteeds Energy"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-r from-[#f97316] to-[#ffbe18] text-white flex items-center justify-center shadow-md">
            <SunIcon size={12} className="stroke-[2.5]" />
          </span>
        </div>

        <h1 className="text-xl font-black text-white tracking-wider">
          RAYSTEEDS <span className="text-amber-400">ENERGY</span>
        </h1>
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Solar Admin Portal
        </span>
      </div>

      {/* Error message */}
      {error && (
        <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold text-center">
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <div>
          <label className="text-xs font-bold text-slate-300 block mb-1.5">
            Admin Email
          </label>
          <div className="relative">
            <MailIcon
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email id"
              required
              className="w-full bg-[#070b22] border border-[#1e2760] rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 font-semibold transition-all"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-300 block mb-1.5">
            Password
          </label>
          <div className="relative">
            <LockIcon
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              required
              className="w-full bg-[#070b22] border border-[#1e2760] rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 font-semibold transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-3.5 h-3.5 rounded border-slate-600 text-amber-500 focus:ring-amber-400 accent-amber-500 cursor-pointer"
            />
            <span className="text-[11px] font-medium text-slate-300">
              Remember me
            </span>
          </label>
          <span className="text-[11px] text-slate-400 flex items-center gap-1">
            <ShieldCheckIcon size={12} className="text-emerald-400" />
            <span>Secure Access</span>
          </span>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isLoading}
          rightIcon={<ArrowRightIcon size={16} />}
          className="w-full mt-2 justify-center shadow-lg shadow-orange-500/25 font-bold text-white bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] hover:brightness-105 active:scale-[0.98] transition-all text-sm py-3 rounded-xl cursor-pointer"
        >
          {isLoading ? "Signing in..." : "Sign In to Admin"}
        </Button>
      </form>

      {/* Discrete footer (removed return to website link) */}
      <div className="mt-5 pt-4 border-t border-[#1b2354] flex justify-center text-center">
        <span className="text-[10px] text-slate-400 flex items-center gap-1 font-medium">
          <ShieldCheckIcon size={11} className="text-emerald-400" />
          Raysteeds Energy • Solar Operations Gateway
        </span>
      </div>
    </div>
  );
}
