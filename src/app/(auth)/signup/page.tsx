"use client";

import { useRef, useState, type ChangeEvent } from "react";
import Link from "next/link";
import {
  AlignLeft,
  Briefcase,
  Camera,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  UploadCloud,
  UserRound,
  Shield,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { signUp } from "@/lib/auth-client";

type Role = "customer" | "technician" | "admin";

const ROLES: {
  value: Role;
  label: string;
  description: string;
  icon: typeof UserRound;
}[] = [
  {
    value: "customer",
    label: "Customer",
    description: "Book repairs and hire trusted pros",
    icon: UserRound,
  },
  {
    value: "technician",
    label: "Technician",
    description: "Offer your skills and get jobs",
    icon: Wrench,
  },
  {
    value: "admin",
    label: "Admin",
    description: "Manage everything",
    icon: Shield,
  },
];

const MAX_AVATAR_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_BIO_LENGTH = 300;

const inputClass =
  "h-11 w-full rounded-lg border border-input bg-background/60 px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#2f6bff] focus:ring-3 focus:ring-[#2f6bff]/25 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass =
  "mb-1.5 flex items-center gap-1.5 text-sm font-medium text-foreground";

type ImgBBResponse = {
  success: boolean;
  data?: { url: string; display_url: string };
  error?: { message: string };
};

export default function SignupPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [role, setRole] = useState<Role>("customer");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [bioLength, setBioLength] = useState(0);

  async function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setAvatarUrl(null);

    if (!file.type.startsWith("image/")) {
      setUploadError("Please choose an image file.");
      return;
    }
    if (file.size > MAX_AVATAR_SIZE) {
      setUploadError("Image must be 5MB or smaller.");
      return;
    }

    setAvatarPreview(URL.createObjectURL(file));

    const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
    if (!apiKey) {
      setUploadError(
        "ImgBB API key is not configured (NEXT_PUBLIC_IMGBB_API_KEY).",
      );
      return;
    }

    setUploading(true);
    try {
      const body = new FormData();
      body.append("image", file);

      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${apiKey}`,
        {
          method: "POST",
          body,
        },
      );
      const result = (await response.json()) as ImgBBResponse;

      if (!response.ok || !result.success || !result.data) {
        throw new Error(result.error?.message ?? "Upload failed");
      }

      setAvatarUrl(result.data.url);
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : "Could not upload the image.",
      );
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries()) as {
      name: string;
      image: string;
      email: string;
      password: string;
      role: "customer" | "technician" | "admin";
      phone: string;
      area: string;
      bio: string;
    };
    const { data, error } = await signUp.email({
      ...user,
      phone: Number(user.phone),
    });
    if (error) {
      console.error(error.message);
    }
    console.log("target", data);

    // const payload = {
    //   ...Object.fromEntries(formData),
    //   role,
    //   profilePicture: avatarUrl,
    // };

    // TODO: send the payload to the signup API / server action.
    // console.log("Signup payload:", payload);

    // const { data, error } = await signUp.email({
    //   name: data.name, // required, The name of the user.
    //   email: "john.doe@example.com", // required, The email address of the user.
    //   password: "password1234", // required, The password of the user. It should be at least 8 characters long and max 128 by default.
    //   image: "https://example.com/image.png", // An optional profile image of the user.
    //   callbackURL: "https://example.com/callback", // An optional URL to redirect to after the user signs up.
    // });
  }

  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-background p-4 sm:p-6">
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,#2f6bff,transparent_55%)] opacity-20"
      />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-2xl border border-[#1e3a8a]/60 bg-card shadow-2xl md:grid-cols-[2fr_3fr]">
        {/* Brand panel */}
        <aside className="hidden flex-col justify-between gap-10 bg-gradient-to-br from-[#0a2148] via-[#061530] to-card p-8 md:flex">
          <div className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-white shadow-lg shadow-[#2f6bff]/30 ring-1 ring-[#6ea8ff]/40">
              <Wrench className="size-5" />
            </span>
            FixMate
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight">
              Join the{" "}
              <span className="bg-gradient-to-r from-[#6ea8ff] via-[#2f6bff] to-[#a5c8ff] bg-clip-text text-transparent">
                FixMate
              </span>{" "}
              community.
            </h1>
            <p className="text-sm leading-6 text-muted-foreground">
              One account for booking repairs, offering services and keeping
              every job in one place.
            </p>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {[
                "Verified professionals",
                "Fast, local repairs",
                "Track every job",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded-full bg-[#2f6bff]/15 text-[#6ea8ff] ring-1 ring-[#2f6bff]/30">
                    <Check className="size-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} FixMate
          </p>
        </aside>

        {/* Form panel */}
        <section className="p-6 sm:p-8">
          <header className="mb-6 space-y-1">
            <div className="mb-4 flex items-center gap-2 text-base font-semibold md:hidden">
              <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-white ring-1 ring-[#6ea8ff]/40">
                <Wrench className="size-4" />
              </span>
              FixMate
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Create your{" "}
              <span className="bg-gradient-to-r from-[#6ea8ff] to-[#2f6bff] bg-clip-text text-transparent">
                account
              </span>
            </h2>
            <p className="text-sm text-muted-foreground">
              Tell us a bit about yourself to get started.
            </p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Profile picture */}
            <div className="flex items-center gap-4">
              <div className="group relative">
                <div className="flex size-20 items-center justify-center overflow-hidden rounded-full border-2 border-[#2f6bff]/50 bg-[#0a2148]/60 ring-4 ring-[#2f6bff]/10">
                  {avatarPreview ? (
                    // eslint-disable-next-line @next/next/no-img-element -- blob preview
                    <img
                      src={avatarPreview}
                      alt="Profile picture preview"
                      className="size-full object-cover"
                    />
                  ) : (
                    <UserRound className="size-8 text-[#6ea8ff]" />
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full border border-[#6ea8ff]/40 bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-white shadow-md shadow-[#2f6bff]/30 transition hover:brightness-110"
                  aria-label="Upload profile picture"
                >
                  {uploading ? (
                    <Loader2 className="size-3.5 animate-spin" />
                  ) : (
                    <Camera className="size-3.5" />
                  )}
                </button>
              </div>

              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6ea8ff] hover:text-[#a5c8ff] hover:underline disabled:opacity-60"
                >
                  <UploadCloud className="size-4" />
                  {uploading ? "Uploading…" : "Upload profile picture"}
                </button>
                <p className="mt-1 text-xs text-muted-foreground">
                  PNG or JPG, up to 5MB · hosted on ImgBB
                </p>
                {avatarUrl && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-emerald-500">
                    <Check className="size-3" /> Uploaded successfully
                  </p>
                )}
                {uploadError && (
                  <p className="mt-1 text-xs text-destructive">{uploadError}</p>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
                aria-label="Profile picture"
              />
            </div>

            {/* Full name */}
            <div>
              <label htmlFor="name" className={labelClass}>
                <UserRound className="size-3.5 text-muted-foreground" /> Full
                name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Jane Cooper"
                className={inputClass}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* Email */}
              <div>
                <label htmlFor="email" className={labelClass}>
                  <Mail className="size-3.5 text-muted-foreground" /> Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="jane@example.com"
                  className={inputClass}
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className={labelClass}>
                  <Phone className="size-3.5 text-muted-foreground" /> Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+1 (555) 000-0000"
                  pattern="[+0-9()\-\s]{6,20}"
                  title="Enter a valid phone number"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className={labelClass}>
                <Lock className="size-3.5 text-muted-foreground" /> Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  className={`${inputClass} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Role */}
            <fieldset>
              <legend className={labelClass}>
                <Briefcase className="size-3.5 text-muted-foreground" /> I am
                joining as
              </legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {ROLES.map(({ value, label, description, icon: Icon }) => {
                  const selected = role === value;
                  return (
                    <label
                      key={value}
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition ${
                        selected
                          ? "border-[#2f6bff] bg-[#2f6bff]/10 shadow-sm shadow-[#2f6bff]/20"
                          : "border-input bg-background/60 hover:border-[#2f6bff]/40 hover:bg-[#2f6bff]/5"
                      }`}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={value}
                        checked={selected}
                        onChange={() => setRole(value)}
                        className="sr-only"
                      />
                      <span
                        className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md ${
                          selected
                            ? "bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-white"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium">
                          {label}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {description}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Area */}
            <div>
              <label htmlFor="area" className={labelClass}>
                <MapPin className="size-3.5 text-muted-foreground" /> Area
              </label>
              <input
                id="area"
                name="area"
                type="text"
                required
                placeholder="e.g. Brooklyn, NY"
                className={inputClass}
              />
            </div>

            {/* Bio */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="bio" className={labelClass}>
                  <AlignLeft className="size-3.5 text-muted-foreground" /> Bio
                </label>
                <span className="mb-1.5 text-xs text-muted-foreground">
                  {bioLength}/{MAX_BIO_LENGTH}
                </span>
              </div>
              <textarea
                id="bio"
                name="bio"
                rows={3}
                maxLength={MAX_BIO_LENGTH}
                onChange={(event) => setBioLength(event.target.value.length)}
                placeholder="Tell us a little about yourself, your experience or the services you need…"
                className={`${inputClass} h-auto resize-none py-2.5`}
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="mt-2 h-11 w-full bg-gradient-to-r from-[#0a1f44] via-[#1e4d91] to-[#2f6bff] text-sm text-white shadow-lg shadow-[#2f6bff]/25 transition hover:brightness-110"
            >
              Create account
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="font-medium text-[#6ea8ff] hover:underline"
              >
                Log in
              </Link>
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
