import { ReactNode } from "react";

export function Card({ children, ...props }: { children: ReactNode }) {
  return <div className="bg-white shadow rounded-xl" {...props}>{children}</div>;
}

export function CardContent({ children, className }: { children: ReactNode, className?: string }) {
  return <div className={className}>{children}</div>;
}
