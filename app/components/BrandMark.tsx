"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useIntroAnimationLoading } from "./IntroAnimationContext";

export const BRAND_LOGO_LAYOUT_ID = "next-level-brand-logo";

type BrandMarkProps = {
  label: string;
  animateLogo?: boolean;
};

export default function BrandMark({
  label,
  animateLogo = false,
}: BrandMarkProps) {
  const reduceMotion = useReducedMotion();
  const introLoading = useIntroAnimationLoading();

  return (
    <Link className="brand" href="/" aria-label={label}>
      <motion.span
        className="brand-logo-frame"
        layoutId={
          animateLogo && !introLoading && !reduceMotion
            ? BRAND_LOGO_LAYOUT_ID
            : undefined
        }
        transition={{
          layout: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
        }}
        aria-hidden="true"
      >
        <Image
          className="brand-logo"
          src="/images/next-level-brand.png"
          alt=""
          width={56}
          height={56}
          sizes="56px"
        />
      </motion.span>
      <span className="brand-type">
        <strong>
          <span className="brand-next">NEXT</span>
          <em className="brand-level">LEVEL</em>
        </strong>
        <span>AUTO MAINT</span>
      </span>
    </Link>
  );
}
