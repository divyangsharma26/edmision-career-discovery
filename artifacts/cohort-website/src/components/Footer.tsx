import React from "react";
import { Compass } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Compass className="w-6 h-6 text-primary" />
            <span className="font-semibold text-lg">Edmision Career Discovery</span>
          </div>
          
          <div className="flex gap-6">
            <a href="#curriculum" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Curriculum</a>
            <a href="#instructor" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Instructor</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 FindYourPath AI. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
