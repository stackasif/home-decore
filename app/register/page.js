"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/lib/validations";
import { useAuthStore } from "@/store/authStore";
import { useUIStore } from "@/store/uiStore";

export default function RegisterPage() {
  const router = useRouter();
  const registerDemo = useAuthStore((s) => s.registerDemo);
  const addToast = useUIStore((s) => s.addToast);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(registerSchema) });

  const onSubmit = (data) => {
    registerDemo(data);
    addToast("Demo account created locally!");
    router.push("/account");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory px-6 py-14">
      <div className="w-full max-w-md border border-border bg-cream p-8 sm:p-10">
        <Link href="/" className="font-serif text-2xl tracking-[0.22em] text-charcoal block mb-8">
          AURELIA
        </Link>
        <p className="eyebrow mb-2 text-terracotta-dark">Simulated Registration</p>
        <h1 className="font-serif text-4xl text-charcoal mb-2">Create Account</h1>
        <p className="text-xs text-taupe mb-7">
          All details stay inside your browser&apos;s local storage for this demo.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label-luxury">Full Name</label>
            <input {...register("name")} className="input-luxury" placeholder="Priya Nair" />
            {errors.name && <p className="mt-1 text-[11px] text-red-700">{errors.name.message}</p>}
          </div>
          <div>
            <label className="label-luxury">Email</label>
            <input type="email" {...register("email")} className="input-luxury" placeholder="you@example.com" />
            {errors.email && <p className="mt-1 text-[11px] text-red-700">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label-luxury">Mobile Number</label>
            <input {...register("phone")} className="input-luxury" placeholder="9845098765" />
            {errors.phone && <p className="mt-1 text-[11px] text-red-700">{errors.phone.message}</p>}
          </div>
          <div>
            <label className="label-luxury">Password</label>
            <input type="password" {...register("password")} className="input-luxury" />
            {errors.password && <p className="mt-1 text-[11px] text-red-700">{errors.password.message}</p>}
          </div>
          <div>
            <label className="label-luxury">Confirm Password</label>
            <input type="password" {...register("confirmPassword")} className="input-luxury" />
            {errors.confirmPassword && <p className="mt-1 text-[11px] text-red-700">{errors.confirmPassword.message}</p>}
          </div>

          <button type="submit" className="btn-primary w-full mt-2">
            Create Demo Account
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-taupe">
          Already have an account?{" "}
          <Link href="/login" className="text-charcoal font-medium underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
