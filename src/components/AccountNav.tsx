"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { User, Heart, LogOut, Plane, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  {
    name: "Profile",
    href: "/account",
    icon: User,
  },
  {
    name: "Jet Bookings",
    href: "/account/bookings",
    icon: Plane,
  },
  {
    name: "Saved Portfolio",
    href: "/account/saved",
    icon: Heart,
  },
  {
    name: "Enquiries",
    href: "/account/enquiries",
    icon: MessageSquare,
  },
];

export default function AccountNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        const Icon = link.icon;
        
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-4 px-6 py-4 rounded-md transition-all duration-300 group",
              isActive 
                ? "bg-surface-2 text-off-white border border-transparent font-medium" 
                : "text-muted hover:text-off-white hover:bg-obsidian/60 border border-transparent"
            )}
          >
            <Icon 
              size={18} 
              strokeWidth={isActive ? 2 : 1.5} 
              className={cn(isActive ? "text-off-white" : "text-muted group-hover:text-off-white")}
            />
            <span className="font-sans text-sm tracking-wide uppercase">{link.name}</span>
          </Link>
        );
      })}

      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        className="flex items-center gap-4 px-6 py-4 rounded-md transition-all duration-300 text-muted hover:text-red-500 hover:bg-obsidian/60 border border-transparent group mt-8 w-full text-left"
      >
        <LogOut size={18} strokeWidth={1.5} />
        <span className="font-sans text-sm tracking-wide uppercase">Sign Out</span>
      </button>
    </nav>
  );
}
