"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { forgotPasswordSchema, type ForgotPasswordFormData } from "@/lib/validations";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    try {
      console.log("Reset:", data);
      setSent(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 w-full max-w-md mx-4"
    >
      <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]/80 backdrop-blur-xl shadow-2xl shadow-black/10 p-8">
        <Link href="/login" className="inline-flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors mb-6">
          <ArrowLeft size={16} />
          Back to login
        </Link>

        {sent ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
              <Mail size={28} className="text-emerald-500" />
            </div>
            <h1 className="text-xl font-bold text-[hsl(var(--foreground))] mb-2">Check your email</h1>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              We&apos;ve sent a password reset link to your email address.
            </p>
          </motion.div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-[hsl(var(--foreground))]">Reset password</h1>
            <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1 mb-6">
              Enter your email and we&apos;ll send you a reset link
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[hsl(var(--foreground))]">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="you@example.com"
                    className={cn("w-full pl-10 pr-4 py-3 rounded-xl text-sm bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] border outline-none transition-colors", errors.email ? "border-red-500" : "border-[hsl(var(--border))] focus:border-[hsl(var(--ring))]")}
                  />
                </div>
                {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl gradient-primary text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Send Reset Link <ArrowRight size={16} /></>
                )}
              </motion.button>
            </form>
          </>
        )}
      </div>
    </motion.div>
  );
}
