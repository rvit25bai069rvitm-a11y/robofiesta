
"use client";

import { useState, useEffect } from "react";

export default function ClientLayout({ children }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      {/* Animated cosmic starfield background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="stars"></div>
        <div className="twinkling"></div>
        <div className="clouds"></div>
      </div>
      {children}
    </div>
  );
}