"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { Lock, Mail, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

export default function LoginPage() {
  const ref = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".login-fade", { y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" });
    }, ref);
    return () => ctx.revert();
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => setStatus("success"), 1200);
  };

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main ref={ref} className="min-h-screen flex items-center justify-center bg-ink text-cream px-6 md:px-12 pt-32 pb-20">
        <div className="w-full max-w-md">
          <p className="login-fade text-brass text-[10px] uppercase tracking-[0.25em] mb-4">Member access</p>
          <h1 className="login-fade font-serif text-4xl md:text-5xl mb-2">Welcome back.</h1>
          <p className="login-fade text-cream/60 mb-10">Sign in to your Subarnabanik account.</p>

          {status === "success" ? (
            <div className="login-fade p-6 bg-heritage text-cream rounded-sm border border-cream/10 text-center">
              <p className="font-serif text-2xl mb-2">Signed in.</p>
              <p className="text-cream/70 text-sm mb-6">This is a demo login page. No backend is connected.</p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brass text-ink text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-cream transition-colors"
              >
                RETURN HOME <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="login-fade space-y-5">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  required
                  className="w-full bg-cream/5 border border-cream/10 rounded-sm pl-12 pr-4 py-3 text-sm text-cream placeholder:text-cream/40 focus:outline-none focus:border-brass transition-colors"
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                  className="w-full bg-cream/5 border border-cream/10 rounded-sm pl-12 pr-4 py-3 text-sm text-cream placeholder:text-cream/40 focus:outline-none focus:border-brass transition-colors"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-cream/50">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="accent-brass" /> Remember me
                </label>
                <button type="button" className="hover:text-brass transition-colors">
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-brass text-ink text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-cream transition-colors disabled:opacity-60"
              >
                {status === "loading" ? "Signing in..." : "Sign in"} <ArrowRight size={14} />
              </button>

              <p className="text-center text-xs text-cream/50">
                Don&apos;t have an account?{" "}
                <button type="button" className="text-brass hover:text-cream transition-colors">
                  Contact the committee
                </button>
              </p>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
