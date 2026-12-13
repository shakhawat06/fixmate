
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  ShieldCheck,
  KeyRound,
  CheckCircle2,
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

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your password reset API here.
    console.log("Password reset email:", email);

    setSubmitted(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>

        <Card className="border-border bg-card shadow-xl shadow-black/5">
          <CardHeader className="space-y-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10">
              {submitted ? (
                <CheckCircle2 className="h-8 w-8 text-orange-500" />
              ) : (
                <KeyRound className="h-8 w-8 text-orange-500" />
              )}
            </div>

            <div className="space-y-2">
              <CardTitle className="text-2xl font-bold">
                {submitted ? "Check your email" : "Forgot your password?"}
              </CardTitle>

              <CardDescription className="text-muted-foreground">
                {submitted
                  ? "If an account exists with that email, you'll receive a password reset link shortly."
                  : "No worries! Enter your registered email address and we'll send you instructions to reset your password."}
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 pl-10"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="h-11 w-full bg-orange-500 font-semibold text-white hover:bg-orange-600"
                >
                  Send Reset Link
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg border border-border bg-muted/40 p-4 text-center">
                  <p className="text-sm font-medium">{email}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Check your inbox and spam folder.
                  </p>
                </div>

                <Button
                  onClick={() => setSubmitted(false)}
                  variant="outline"
                  className="h-11 w-full"
                >
                  Try another email
                </Button>
              </div>
            )}

            <div className="mt-6 border-t border-border pt-5">
              <Link
                href="/signin"
                className="flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-orange-500"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Sign In
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Security message */}
        <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-orange-500" />
          Your account security is our priority.
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} FixMate. All rights reserved.
        </p>
      </div>
    </main>
  );
}
