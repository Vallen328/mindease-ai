"use client";

import { ThemeProvider } from "next-themes";
import { useEffect, useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);

  // Set the state to true when the component is mounted on the client
  useEffect(() => {
    // Using setTimeout to delay the state update
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 0);

    // Clean up the timeout on component unmount
    return () => clearTimeout(timer);
  }, []);

  // Render children without ThemeProvider if not mounted (client-side)
  if (!isMounted) {
    return <>{children}</>;
  }

  // Render ThemeProvider on the client
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
