import React, { useState, useEffect } from "react";
import { WaitlistButton } from "./WaitlistButton";
import { Compass } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md border-b border-border shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <span className="font-semibold text-xl tracking-tight">FindYourPath AI</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#curriculum" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Curriculum</a>
          <a href="#instructor" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Instructor</a>
          <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">FAQ</a>
        </nav>

        <WaitlistButton className="py-2.5 px-5 text-sm" />
      </div>
    </header>
  );
}
