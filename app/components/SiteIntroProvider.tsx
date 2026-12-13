"use client";

import { LayoutGroup } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import IntroAnimationContext from "./IntroAnimationContext";
import SiteLoader from "./SiteLoader";

export default function SiteIntroProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timeout = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      setIsLoading(false);
    }, 2000);

    return () => {
      window.clearTimeout(timeout);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <IntroAnimationContext.Provider value={isLoading}>
      <LayoutGroup id="site-brand-intro">
        {children}
        <SiteLoader isVisible={isLoading} />
      </LayoutGroup>
    </IntroAnimationContext.Provider>
  );
}
