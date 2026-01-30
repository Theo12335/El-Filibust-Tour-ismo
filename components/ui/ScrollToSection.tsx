"use client";

import { useCallback } from "react";

interface ScrollToSectionProps {
  targetId: string;
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

export default function ScrollToSection({
  targetId,
  children,
  className = "",
  offset = -100,
}: ScrollToSectionProps) {
  const handleClick = useCallback(() => {
    const element = document.getElementById(targetId);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset + offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  }, [targetId, offset]);

  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  );
}

// Hook for programmatic scrolling
export function useScrollToSection(offset = -100) {
  const scrollToSection = useCallback(
    (targetId: string) => {
      const element = document.getElementById(targetId);
      if (element) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset + offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    },
    [offset]
  );

  return scrollToSection;
}
