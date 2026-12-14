"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BRAND_LOGO_LAYOUT_ID } from "./BrandMark";

export default function SiteLoader({ isVisible }: { isVisible: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="site-loader"
          role="status"
          aria-label="Loading Next Level Auto Maint"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="site-loader-content">
            <span className="site-loader-aura" aria-hidden="true" />
            <motion.div
              className="brand-logo-frame site-loader-logo-frame"
              layoutId={reduceMotion ? undefined : BRAND_LOGO_LAYOUT_ID}
              transition={{
                layout: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              <Image
                className="brand-logo"
                src="/images/next-level-brand.png"
                alt=""
                width={148}
                height={148}
                sizes="148px"
                priority
              />
              <span className="site-loader-logo-reflection" aria-hidden="true" />
            </motion.div>

            <motion.div
              className="site-loader-wordmark"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                className="site-loader-title"
                aria-label="Next Level"
              >
                <span className="site-loader-title-base" aria-hidden="true">
                  <span className="brand-next">NEXT</span>
                  <em className="brand-level">LEVEL</em>
                </span>
                <span
                  className="site-loader-title-reflection"
                  aria-hidden="true"
                >
                  NEXT LEVEL
                </span>
              </h1>
            </motion.div>
          </div>

          <div className="site-loader-progress" aria-hidden="true">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 2,
                ease: "linear",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
