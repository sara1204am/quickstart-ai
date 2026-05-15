"use client";

import React from "react";
import { useAuth } from "@/core/hooks/useAuth";
import { ZnButton } from "@/core/ui/ZnButton";
import { ThemeToggle } from "@/core/theme";
import { LogOut, User } from "lucide-react";
import { ZnText } from "@/core/ui/ZnText";

export function UserActions() {
  const { user, logout } = useAuth();

  return (
    <div className="flex items-center gap-4">
      <ThemeToggle />
      
      <div className="h-8 w-[1px] bg-white/10 mx-2" />
      
      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <ZnText variant="small" weight="medium" className="block leading-none text-white">
            {user?.firstName} {user?.lastName}
          </ZnText>
          <ZnText variant="tiny" className="text-white/50">
            {user?.roles?.[0] || "User"}
          </ZnText>
        </div>
        
        <div className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/20 shadow-sm">
          <User className="h-5 w-5" />
        </div>
      </div>

      <ZnButton 
        variant="ghost" 
        size="icon" 
        onClick={logout}
        className="text-white/70 hover:text-white hover:bg-white/10 transition-all"
        title="Cerrar Sesión"
      >
        <LogOut className="h-5 w-5" />
      </ZnButton>
    </div>
  );
}
