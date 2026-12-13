
import Link from "next/link";
import { Wrench } from "lucide-react";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 shadow-lg shadow-orange-500/20">
        <Wrench
          className="h-6 w-6 text-white"
          strokeWidth={2.5}
        />
      </div>

      <span className="text-2xl font-extrabold tracking-tight">
        <span className="text-orange-500">Fix</span>
        <span className="text-foreground">Mate</span>
      </span>
    </Link>
  );
}
