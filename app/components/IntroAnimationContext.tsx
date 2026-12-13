"use client";

import { createContext, useContext } from "react";

const IntroAnimationContext = createContext(true);

export function useIntroAnimationLoading() {
  return useContext(IntroAnimationContext);
}

export default IntroAnimationContext;
