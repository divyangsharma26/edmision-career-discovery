import React from "react";
import { ArrowRight } from "lucide-react";

interface WaitlistButtonProps {
  className?: string;
  variant?: "primary" | "secondary";
  children?: React.ReactNode;
}

export function WaitlistButton({ 
  className = "", 
  variant = "primary",
  children = "Join the Waitlist"
}: WaitlistButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-medium transition-all duration-300 ease-out group";
  
  const variants = {
    primary: "bg-primary text-primary-foreground shadow-[0_4px_14px_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-md",
    secondary: "bg-white text-foreground border border-border hover:bg-muted hover:border-foreground/20 active:bg-accent"
  };

  return (
    <a
      href="https://forms.google.com/your-form-id"
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
    </a>
  );
}
