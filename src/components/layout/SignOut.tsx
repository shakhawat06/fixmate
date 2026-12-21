'use client'
import { authClient } from "@/lib/auth-client";
import { Button } from "@base-ui/react";
import { LogOut } from "lucide-react";
import { redirect } from "next/navigation";

const SignOut = () => {
    const handleSignOut = async () => {
        await authClient.signOut();
        redirect('/signin')
    }
  return (
    <div>
      <Button
        onClick={handleSignOut}
        className="inline-flex h-9 w-fit items-center justify-center gap-2 rounded-lg cursor-pointer bg-gradient-to-r from-[#4d2020] via-[#77122d] to-[#98032e] px-4 text-sm font-medium text-white shadow-md shadow-[#2f6bff]/25 transition hover:brightness-110"
      >
        <LogOut />
        Sign Out
      </Button>
    </div>
  );
};

export default SignOut;
