"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient, useSession } from "@/lib/auth-client";

const inputCls = "h-11 w-full rounded-lg border border-zinc-700 bg-zinc-950/60 px-3 text-sm text-zinc-100 outline-none focus:border-blue-500";
const cardCls = "space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 sm:p-6";

export default function SettingsPage() {
  const { data: session } = useSession();
  const user = session?.user;
  const [form, setForm] = useState({ name: "", phone: "", area: "", bio: "" });
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const [avatar, setAvatar] = useState<string | null>(null);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);
  if (user && loadedFor !== user.id) {
    setLoadedFor(user.id);
    setAvatar(user.image ?? null);
    setForm({ name: user.name ?? "", phone: user.phone ? String(user.phone) : "", area: user.area ?? "", bio: user.bio ?? "" });
  }

  async function uploadAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) return setMsg("Please choose an image under 5MB.");
    const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
    if (!key) return setMsg("ImgBB API key is not configured.");
    setAvatar(URL.createObjectURL(file)); setBusy(true); setMsg("Uploading picture...");
    try {
      const body = new FormData(); body.append("image", file);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.error?.message ?? "Upload failed");
      const { error } = await authClient.updateUser({ image: result.data.url });
      setMsg(error ? error.message ?? "Failed to save picture." : "Profile picture updated.");
      if (!error) setAvatar(result.data.url);
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Could not upload the image.");
    } finally { setBusy(false); }
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  async function saveProfile(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg("");
    const { error } = await authClient.updateUser({ name: form.name, phone: form.phone ? Number(form.phone) : undefined, area: form.area, bio: form.bio });
    setMsg(error ? error.message ?? "Failed to update profile." : "Profile updated.");
    setBusy(false);
  }

  async function changePassword(e: FormEvent) {
    e.preventDefault();
    if (pw.next !== pw.confirm) return setMsg("New passwords do not match.");
    if (pw.next.length < 8) return setMsg("New password must be at least 8 characters.");
    setBusy(true); setMsg("");
    const { error } = await authClient.changePassword({ currentPassword: pw.current, newPassword: pw.next, revokeOtherSessions: true });
    setMsg(error ? error.message ?? "Failed to change password." : "Password changed. Other sessions signed out.");
    if (!error) setPw({ current: "", next: "", confirm: "" });
    setBusy(false);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">Settings</h1>
        <p className="text-sm text-zinc-400">{user?.email} · <span className="capitalize">{user?.role}</span></p>
      </div>
      {msg && <p className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-3 text-sm text-blue-300">{msg}</p>}

      <form onSubmit={saveProfile} className={cardCls}>
        <h2 className="font-semibold">Profile</h2>
        <div className="flex items-center gap-4">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element -- remote avatar URL
            <img src={avatar} alt="" className="size-16 rounded-full object-cover" />
          ) : (
            <span className="flex size-16 items-center justify-center rounded-full bg-zinc-800 text-xl font-semibold">{user?.name?.charAt(0).toUpperCase() ?? "?"}</span>
          )}
          <label className="cursor-pointer rounded-lg border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-800">
            Change picture
            <input type="file" accept="image/*" className="hidden" onChange={uploadAvatar} disabled={busy} />
          </label>
        </div>
        <label className="block text-sm">Name<input className={inputCls} value={form.name} onChange={set("name")} required /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">Phone<input className={inputCls} value={form.phone} onChange={set("phone")} inputMode="tel" /></label>
          <label className="block text-sm">Area<input className={inputCls} value={form.area} onChange={set("area")} /></label>
        </div>
        <label className="block text-sm">Bio<input className={inputCls} value={form.bio} onChange={set("bio")} /></label>
        <Button type="submit" disabled={busy} className="bg-blue-600 text-white hover:bg-blue-700">{busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save profile</Button>
      </form>

      <form onSubmit={changePassword} className={cardCls}>
        <h2 className="font-semibold">Change password</h2>
        <label className="block text-sm">Current password<input type="password" autoComplete="current-password" className={inputCls} value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} required /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">New password<input type="password" autoComplete="new-password" className={inputCls} value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} required /></label>
          <label className="block text-sm">Confirm new password<input type="password" autoComplete="new-password" className={inputCls} value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} required /></label>
        </div>
        <Button type="submit" disabled={busy} className="bg-blue-600 text-white hover:bg-blue-700">{busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Change password</Button>
      </form>
    </div>
  );
}
