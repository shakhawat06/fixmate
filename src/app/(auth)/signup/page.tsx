"use client";

import Link from "next/link";
import { useState } from "react";
import {
  UserRound,
  Wrench,
  ShieldCheck,
  UserPlus,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import Logo from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { signUp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const roles = [
  {
    id: "customer",
    title: "Customer",
    description: "Find and book services",
    icon: UserRound,
  },
  {
    id: "technician",
    title: "Technician",
    description: "Offer your expertise",
    icon: Wrench,
  },
  {
    id: "admin",
    title: "Admin",
    description: "Manage the platform",
    icon: ShieldCheck,
  },
];

export default function SignupPage() {
  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router= useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget
    const formData = new FormData(form)

    const userData = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      password: String(formData.get("password") || ""),
      confirmPassword: String(formData.get("confirmPassword") || ""),
      role,
    };

    if (userData.password !== userData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);
      const { data } = await signUp.email({
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: userData.role,
      });
      console.log("Signup data:", data);
      if(data?.token) {
        router.push('/')
      }
    } catch (error) {
      console.error("Signup error:",error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background px-4 py-10 sm:py-14">
      <div className="mx-auto flex w-full max-w-xl flex-col items-center">
        {/* Logo */}
        <div className="mb-8">
          <Logo />
        </div>

        {/* Signup Card */}
        <Card className="w-full border-border bg-card shadow-xl">
          <CardHeader className="space-y-2 text-center">
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10">
              <UserPlus className="h-7 w-7 text-orange-500" />
            </div>

            <CardTitle className="text-2xl font-bold sm:text-3xl">
              Create Your Account
            </CardTitle>

            <CardDescription className="text-muted-foreground">
              Join FixMate and get started today.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Role Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold">
                  Select Your Role
                </Label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {roles.map((item) => {
                    const Icon = item.icon;
                    const isSelected = role === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setRole(item.id)}
                        aria-pressed={isSelected}
                        className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all ${
                          isSelected
                            ? "border-orange-500 bg-orange-500/10 ring-1 ring-orange-500"
                            : "border-border bg-background hover:border-orange-500/50"
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                            isSelected
                              ? "bg-orange-500 text-white"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>

                        <span className="text-sm font-semibold">
                          {item.title}
                        </span>

                        <span className="text-xs text-muted-foreground">
                          {item.description}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  className="h-11 bg-background"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@email.com"
                  required
                  autoComplete="email"
                  className="h-11 bg-background"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>

                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    className="h-11 bg-background pr-11"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>

                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    className="h-11 bg-background pr-11"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 accent-orange-500"
                />

                <Label
                  htmlFor="terms"
                  className="text-sm font-normal leading-5 text-muted-foreground"
                >
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="font-medium text-orange-500 hover:underline"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-orange-500 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </Label>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="h-11 w-full bg-orange-500 font-semibold text-white hover:bg-orange-600"
              >
                Create Account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            {/* Sign In */}
            <div className="mt-6 border-t border-border pt-5 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  href="/signin"
                  className="font-semibold text-orange-500 hover:underline"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} FixMate. All rights reserved.
        </p>
      </div>
    </main>
  );
}
