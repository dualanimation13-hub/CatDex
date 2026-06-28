"use client";

import Link from "next/link";
import { Camera, Home, Library, Settings, Trophy } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Camera", href: "/camera", icon: Camera },
    { name: "Collection", href: "/collection", icon: Library },
    { name: "Achievements", href: "/achievements", icon: Trophy },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 w-full glass z-50 rounded-t-2xl md:relative md:rounded-none md:top-0 md:bottom-auto">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto md:max-w-4xl md:justify-end md:gap-8 px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                isActive ? "text-blue-400" : "text-gray-400 hover:text-white"
              }`}
            >
              <Icon size={24} />
              <span className="text-[10px] md:text-xs font-medium">
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
