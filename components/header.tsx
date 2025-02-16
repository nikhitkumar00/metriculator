"use client";

import { ModeToggle } from "./ui/mode-toggle";
import { SidebarTrigger } from "./ui/sidebar";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  return (
    <div className="flex items-center justify-between w-full py-2">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <h1 className="text-2xl font-semibold">{pathname.replace("/", "").charAt(0).toUpperCase() + pathname.replace("/", "").slice(1)}</h1>
      </div>
      <ModeToggle />
    </div>
  );
};

export default Header;
