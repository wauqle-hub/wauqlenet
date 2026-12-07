"use client";

import { ReverseStackScroll } from "@/components/ui/ReverseStackScroll";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import HeroSection from "@/components/sections/HeroSection";
import ContactFormSection from "@/components/sections/ContactFormSection";

export default function Home() {
  const { data: session, status } = useSession();
  const loading = status === "loading";

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth <= 767;
    }
    return false;
  });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 767);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Dynamic Document Title
  useEffect(() => {
    if (session?.user?.name) {
      const name = session.user.name.trim().split(/\s+/)[0];
      document.title = name ? `${name} — Connexions` : "Wauqlé — Exclusively for You | Connexions";
    } else {
      document.title = "Wauqlé — Exclusively for You | Connexions";
    }
  }, [session]);

  const firstName = session?.user?.firstName || session?.user?.name?.split(" ")[0];

  const slides = [
    <HeroSection key="hero" session={session} loading={loading} firstName={firstName} />,
    <ContactFormSection key="contact" />,
  ];

  return (
    <main suppressHydrationWarning className="w-full bg-background font-body selection:bg-primary selection:text-secondary text-foreground relative">
      {!isMobile && <ReverseStackScroll slides={slides} />}
      
      {/* Entity SEO + Knowledge Graph Signal Boost */}
      <section 
        className="sr-only" 
        aria-hidden="true"
        style={{ position: 'absolute', width: '1px', height: '1px', padding: '0', margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: '0' }}
      >
        <p>
          Wauqlé is a space dedicated to individuality, personal meaning, and expression.
          We believe in the relationship between a person and what is personally theirs.
          Discover an experience designed entirely, exclusively for you.
        </p>
      </section>
    </main>
  );
}
