import React from "react";
import { cn } from "../utils/cn";

interface ZnTextProps {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "label";
  variant?: "title" | "subtitle" | "body" | "small" | "tiny";
  weight?: "normal" | "medium" | "semibold" | "bold";
  className?: string;
  children: React.ReactNode;
  id?: string;
}

export const ZnText: React.FC<ZnTextProps> = ({
  as: Component = "p",
  variant = "body",
  weight = "normal",
  className,
  children,
  id,
}) => {
  const variants = {
    title: "text-3xl md:text-4xl tracking-tight",
    subtitle: "text-xl md:text-2xl text-muted-foreground",
    body: "text-base leading-relaxed",
    small: "text-sm text-muted-foreground",
    tiny: "text-xs uppercase tracking-wider font-semibold opacity-70",
  };

  const weights = {
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
    bold: "font-bold",
  };

  return (
    <Component
      id={id}
      className={cn(variants[variant], weights[weight], className)}
    >
      {children}
    </Component>
  );
};
