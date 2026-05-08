import React, { useState } from "react";
import { Compass, X } from "lucide-react";

export function Footer() {
  const [showLegal, setShowLegal] = useState(false);
  const [showTC, setShowTC] = useState(false);

  return (
    <>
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
            <p className="text-sm text-muted-foreground">© 2026 Intellev @ECS Limited. All rights reserved.</p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <button
                onClick={() => setShowTC(true)}
                className="hover:text-foreground transition-colors cursor-pointer"
              >
                T&C
              </button>
              <button
                onClick={() => setShowLegal(true)}
                className="hover:text-foreground transition-colors cursor-pointer"
              >
                Legal Policies
              </button>
            </div>
          </div>
        </div>
      </footer>

      {showTC && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setShowTC(false); }}
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h2 className="font-semibold text-lg">Terms &amp; Conditions</h2>
              <button
                onClick={() => setShowTC(false)}
                className="p-2 rounded-full hover:bg-muted transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="w-full" style={{ height: "70vh" }}>
              <iframe
                src="https://drive.google.com/file/d/1VI3n_dt8CU-VdohPxtHvJF-lW7w5OFDn/preview"
                width="100%"
                height="100%"
                allow="autoplay"
                className="border-0"
              />
            </div>
          </div>
        </div>
      )}

      {showLegal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setShowLegal(false); }}
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h2 className="font-semibold text-lg">Legal Policies</h2>
              <button
                onClick={() => setShowLegal(false)}
                className="p-2 rounded-full hover:bg-muted transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="w-full" style={{ height: "70vh" }}>
              <iframe
                src="https://drive.google.com/file/d/1ao4WOJnf_DtVOSVFaOa1P6ZP-OaLBrl1/preview"
                width="100%"
                height="100%"
                allow="autoplay"
                className="border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
