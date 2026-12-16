"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

import Logo from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";
import { useSession } from "@/lib/auth-client";
import { AvatarDropdown } from "./AvatarDropdown";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenu, setMobileMenu] = useState(false);

  const closeMenu = () => setMobileMenu(false);

  const {
    data: session,
  } = useSession();

  const user = session?.user;


  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 shadow-sm backdrop-blur-xl">
        <nav className="container mx-auto flex h-16 items-center w-7xl justify-between px-4 sm:h-20">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-sm font-medium transition-colors hover:text-orange-500 ${
                    isActive ? "text-orange-500" : "text-muted-foreground"
                  }`}
                >
                  {link.name}

                  {isActive && (
                    <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-orange-500" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />

            {user ? (
              <><AvatarDropdown user={user} /></>
            ) : (
              <>
                <Button variant="ghost">
                  <Link href="/signin">Sign In</Link>
                </Button>

                <Button className="bg-orange-500 text-white hover:bg-orange-600">
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label={mobileMenu ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenu}
            aria-controls="mobile-navigation"
          >
            {mobileMenu ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div
            id="mobile-navigation"
            className="border-t border-border bg-background shadow-xl md:hidden"
          >
            <div className="container mx-auto flex flex-col gap-2 px-4 py-5">
              {/* Mobile Links */}
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-muted hover:text-orange-500 ${
                      isActive
                        ? "bg-orange-500/10 text-orange-500"
                        : "text-muted-foreground"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Mobile Auth Buttons */}
              <div className="mt-3 flex flex-col gap-3 border-t border-border pt-5">
                <Button variant="outline" className="w-full">
                  <Link href="/signin" className="w-5 h-5" onClick={closeMenu}>
                    Sign In
                  </Link>
                </Button>

                <Button className="w-full bg-orange-500 text-white hover:bg-orange-600">
                  <Link href="/signup" className="w-5 h-5" onClick={closeMenu}>
                    Sign Up
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Fixed Navbar Spacer */}
      <div className="h-16 sm:h-20" />
    </>
  );
}

// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import {
//   Menu,
//   X,
//   UserRoundPlus,
//   LogIn,
//   ArrowRight,
// } from "lucide-react";

// import Logo from "@/components/shared/Logo";
// import { Button } from "@/components/ui/button";
// import ThemeToggle from "./ThemeToggle";

// const navLinks = [
//   { name: "Home", href: "/" },
//   { name: "Services", href: "/services" },
//   { name: "About", href: "/about" },
// ];

// export default function Navbar() {
//   const pathname = usePathname();
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const isActive = (href: string) => pathname === href;

//   return (
//     <>
//       <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#101112]/90 backdrop-blur-xl">
//         <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-24 lg:px-8">

//           {/* Logo */}
//           <Logo />

//           {/* Desktop Navigation */}
//           <div className="absolute left-1/2 hidden h-full -translate-x-1/2 items-center gap-10 md:flex">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 className={`relative flex h-full items-center text-base font-semibold transition-colors duration-200 ${
//                   isActive(link.href)
//                     ? "text-orange-500"
//                     : "text-white/80 hover:text-orange-500"
//                 }`}
//               >
//                 {link.name}

//                 {isActive(link.href) && (
//                   <span className="absolute bottom-5 left-0 h-0.5 w-full rounded-full bg-orange-500 lg:bottom-6" />
//                 )}
//               </Link>
//             ))}
//           </div>

//           {/* Desktop Auth Buttons */}
//           <div className="hidden items-center gap-3 md:flex">
//             <ThemeToggle />
//             <Button
//               variant="outline"
//               className="h-12 rounded-full border-white/40 bg-transparent px-6 text-white hover:border-orange-500 hover:bg-orange-500/10 hover:text-orange-500"
//             >
//               <Link href="/signin" className="flex">
//                 <LogIn className="mr-2 h-5 w-5" />
//                 Sign In
//               </Link>
//             </Button>

//             <Button
//               className="h-12 rounded-full bg-orange-500 px-7 font-semibold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600"
//             >
//               <Link href="/signup" className="flex">
//                 Sign Up
//                 <ArrowRight className="ml-2 h-4 w-4" />
//               </Link>
//             </Button>
//           </div>

//           {/* Mobile Menu Toggle */}
//           <button
//             type="button"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white transition-colors hover:bg-orange-500 md:hidden"
//             aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
//             aria-expanded={mobileMenuOpen}
//           >
//             {mobileMenuOpen ? (
//               <X className="h-6 w-6" />
//             ) : (
//               <Menu className="h-6 w-6" />
//             )}
//           </button>
//         </nav>

//         {/* Mobile Navigation */}
//         <div
//           className={`overflow-hidden border-t border-white/10 bg-[#101112] transition-all duration-300 md:hidden ${
//             mobileMenuOpen
//               ? "max-h-500px opacity-100"
//               : "max-h-0 border-t-transparent opacity-0"
//           }`}
//         >
//           <div className="space-y-2 px-4 py-5 sm:px-6">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 onClick={() => setMobileMenuOpen(false)}
//                 className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
//                   isActive(link.href)
//                     ? "bg-orange-500/10 text-orange-500"
//                     : "text-white/80 hover:bg-white/5 hover:text-orange-500"
//                 }`}
//               >
//                 {link.name}
//                 <ArrowRight className="h-4 w-4" />
//               </Link>
//             ))}

//             <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
//               <Button
//                 variant="outline"
//                 className="h-11 border-white/30 bg-transparent text-white hover:border-orange-500 hover:bg-orange-500/10 hover:text-orange-500"
//               >
//                 <Link
//                   href="/signin"
//                   onClick={() => setMobileMenuOpen(false)}
//                 >
//                   <LogIn className="mr-2 h-4 w-4" />
//                   Sign In
//                 </Link>
//               </Button>

//               <Button
//                 className="h-11 bg-orange-500 text-white hover:bg-orange-600"
//               >
//                 <Link
//                   href="/signup"
//                   onClick={() => setMobileMenuOpen(false)}
//                 >
//                   <UserRoundPlus className="mr-2 h-4 w-4" />
//                   Sign Up
//                 </Link>
//               </Button>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Header spacing */}
//       <div className="h-20 lg:h-24" />
//     </>
//   );
// }
