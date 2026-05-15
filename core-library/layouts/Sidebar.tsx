"use client";

import React from "react";
import { ZnText } from "@/core/ui/ZnText";
import { LayoutDashboard, Users, Settings, Cpu, Layers } from "lucide-react";
import Link from "next/link";

export const Sidebar = () => {
  const menuItems = [
    { label: "Overview", href: "/dashboard" },
    { label: "Usuarios", href: "/dashboard/users" },
    { label: "Oficinas", href: "/dashboard/offices" },
    { label: "Beneficiarios", href: "/dashboard/beneficiaries" },
    { label: "Proyectos", href: "/dashboard/projects" },
    { label: "Settings", href: "/dashboard/settings" },
  ];

  return (
    <aside className="w-64 bg-primary flex flex-col h-full text-white shadow-xl">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-white/10 rounded-lg">
            <Cpu className="h-6 w-6 text-white" />
          </div>
          <ZnText variant="title" weight="bold" className="text-xl text-white">
            AI Orchestra
          </ZnText>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-white/10 text-white/70 hover:text-white transition-all duration-200 group"
          >
            <ZnText variant="body" weight="medium" className="group-hover:translate-x-1 transition-transform">
              {item.label}
            </ZnText>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="h-8 w-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white font-bold">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <ZnText variant="small" weight="medium" className="truncate text-white">
              John Doe
            </ZnText>
            <ZnText variant="tiny" className="truncate text-white/50">
              Admin
            </ZnText>
          </div>
        </div>
      </div>
    </aside>
  );
};
