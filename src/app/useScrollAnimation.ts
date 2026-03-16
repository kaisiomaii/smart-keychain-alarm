
"use client";
import { useEffect } from "react";

export default function useScrollAnimation() {
  useEffect(() => {
    const sections = document.querySelectorAll("[data-animate]");
    const handleScroll = () => {
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // Show animation if section is in viewport (scrolling down or up)
        if (
          rect.top < window.innerHeight - 100 &&
          rect.bottom > 100
        ) {
          section.classList.add("animate-fadein-left");
        } else {
          section.classList.remove("animate-fadein-left");
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
}
