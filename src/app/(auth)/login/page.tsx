"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Github, Chrome } from "lucide-react";
import { cn } from "@/lib/utils";
import { loginSchema, type LoginFormData } from "@/lib/validations";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { signIn, signInWithOAuth, signInWithMagicLink } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const emailVal = watch("email");

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      const { error } = await signIn(data.email, data.password);
      if (error) {
        toast.error("Login failed", { description: error.message });
      } else {
        toast.success("Welcome back!");
        router.push("/dashboard");
      }
    } catch (error: any) {
      toast.error("An unexpected error occurred", { description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleMagicLink = async () => {
    if (!emailVal) {
      toast.error("Please enter your email first");
      return;
    }
    setIsLoading(true);
    try {
      const { error } = await signInWithMagicLink(emailVal);
      if (error) {
        toast.error("Error sending magic link", { description: error.message });
      } else {
        toast.success("Magic link sent!", { description: "Please check your inbox." });
      }
    } catch (error: any) {
      toast.error("An unexpected error occurred", { description: error.message });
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
      <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]/80 backdrop-blur-xl shadow-2xl shadow-black/10 overflow-hidden">
        {/* Header */}
        <div className="p-8 pb-0 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/30"
          >
            <span className="text-white font-bold text-2xl">T</span>
          </motion.div>
          <h1 className="text-2xl font-bold text-[hsl(var(--foreground))]">
            Welcome back
          </h1>
          <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">
            Sign in to your TaskFlow account
          </p>
        </div>

        {/* Social Login */}
        <div className="p-8 pb-0 space-y-3">
          <button
            type="button"
            onClick={() => signInWithOAuth("google")}
            className={cn(
              "w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl",
              "border border-[hsl(var(--border))] bg-[hsl(var(--background))]",
              "text-[hsl(var(--foreground))] font-medium text-sm",
              "hover:bg-[hsl(var(--accent))] transition-colors"
            )}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>
          <button
            type="button"
            onClick={() => signInWithOAuth("github")}
            className={cn(
              "w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl",
              "border border-[hsl(var(--border))] bg-[hsl(var(--background))]",
              "text-[hsl(var(--foreground))] font-medium text-sm",
              "hover:bg-[hsl(var(--accent))] transition-colors"
            )}
          >
            <Github size={20} />
            Continue with GitHub
          </button>
        </div>

        {/* Divider */}
        <div className="px-8 py-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[hsl(var(--border))]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[hsl(var(--card))] px-3 text-[hsl(var(--muted-foreground))]">
                or continue with email
              </span>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="px-8 pb-8 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[hsl(var(--foreground))]">
              Email
            </label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
              />
              <input
                {...register("email")}
                type="email"
                placeholder="you@example.com"
                className={cn(
                  "w-full pl-10 pr-4 py-3 rounded-xl text-sm",
                  "bg-[hsl(var(--background))] text-[hsl(var(--foreground))]",
                  "placeholder:text-[hsl(var(--muted-foreground))]",
                  "border outline-none transition-colors",
                  errors.email
                    ? "border-red-500 focus:border-red-500"
                    : "border-[hsl(var(--border))] focus:border-[hsl(var(--ring))]"
                )}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-[hsl(var(--foreground))]">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-[hsl(var(--primary))] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
              />
              <input
                {...register("password")}
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className={cn(
                  "w-full pl-10 pr-12 py-3 rounded-xl text-sm",
                  "bg-[hsl(var(--background))] text-[hsl(var(--foreground))]",
                  "placeholder:text-[hsl(var(--muted-foreground))]",
                  "border outline-none transition-colors",
                  errors.password
                    ? "border-red-500 focus:border-red-500"
                    : "border-[hsl(var(--border))] focus:border-[hsl(var(--ring))]"
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={isLoading}
            className={cn(
              "w-full flex items-center justify-center gap-2 py-3 rounded-xl",
              "gradient-primary text-white font-semibold text-sm",
              "shadow-lg shadow-indigo-500/25",
              "hover:opacity-90 transition-opacity",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Sign In
                <ArrowRight size={16} />
              </>
            )}
          </motion.button>

          <button
            type="button"
            onClick={handleMagicLink}
            className={cn(
              "w-full py-3 rounded-xl text-sm font-medium",
              "text-[hsl(var(--primary))] hover:bg-[hsl(var(--accent))]",
              "transition-colors"
            )}
          >
            ✨ Send me a magic link
          </button>

          <p className="text-center text-sm text-[hsl(var(--muted-foreground))]">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-[hsl(var(--primary))] font-medium hover:underline"
            >
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </motion.div>
  );
}
