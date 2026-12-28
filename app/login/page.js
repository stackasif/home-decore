"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaGoogle } from "react-icons/fa";
import { loginSchema } from "@/lib/validations";
import { useAuthStore } from "@/store/authStore";
import { useUIStore } from "@/store/uiStore";

export default function LoginPage() {
  const router = useRouter();
  const loginDemo = useAuthStore((s) => s.loginDemo);
  const addToast = useUIStore((s) => s.addToast);
  const [notice, setNotice] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "ananya.sharma@example.com",
      password: "password123",
    },
  });

  const onSubmit = (data) => {
    loginDemo({ email: data.email });
    addToast("Signed in to demo customer account.");
    router.push("/account");
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-ivory">
      <div className="hidden lg:block relative overflow-hidden bg-beige">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"
          alt="Aurelia Home serene interior"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/25 flex items-end p-12">
          <p className="font-serif text-4xl text-ivory max-w-md leading-tight">
            Return to quiet spaces curated for how you live.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center px-6 sm:px-14 lg:px-20 py-14">
        <div className="max-w-md w-full mx-auto">
          <Link href="/" className="font-serif text-2xl tracking-[0.22em] text-charcoal block mb-10">
            AURELIA
          </Link>
          <p className="eyebrow mb-2 text-terracotta-dark">Simulated Demo Sign In</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-3">
            Welcome Back
          </h1>
          <p className="text-xs text-taupe mb-8">
            Frontend demo only — no real authentication or passwords are stored.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="label-luxury">Email Address</label>
              <input type="email" {...register("email")} className="input-luxury" />
              {errors.email && (
                <p className="mt-1 text-[11px] text-red-700">{errors.email.message}</p>
              )}
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="label-luxury mb-0">Password</label>
                <Link href="/forgot-password" className="text-[11px] text-terracotta-dark hover:underline">
                  Forgot password?
                </Link>
              </div>
              <input type="password" {...register("password")} className="input-luxury" />
              {errors.password && (
                <p className="mt-1 text-[11px] text-red-700">{errors.password.message}</p>
              )}
            </div>

            <button type="submit" className="btn-primary w-full">
              Sign In (Demo)
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-taupe">
            <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
          </div>

          <button
            type="button"
            onClick={() => {
              loginDemo();
              setNotice("Signed in via simulated Google UI.");
              addToast("Signed in with demo Google flow.");
              router.push("/account");
            }}
            className="btn-secondary w-full"
          >
            <FaGoogle className="h-3.5 w-3.5" /> Continue with Google (UI Demo)
          </button>

          {notice && <p className="mt-3 text-xs text-olive">{notice}</p>}

          <p className="mt-8 text-xs text-taupe text-center">
            New to Aurelia Home?{" "}
            <Link href="/register" className="text-charcoal font-medium underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
