import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// ─── Types ───────────────────────────────────────────────────────────────────

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const getInitialTransform = (direction: AnimatedSectionProps["direction"]) => {
  switch (direction) {
    case "up":
      return { opacity: 0, y: 40 };
    case "down":
      return { opacity: 0, y: -40 };
    case "left":
      return { opacity: 0, x: 40 };
    case "right":
      return { opacity: 0, x: -40 };
    default:
      return { opacity: 0, y: 40 };
  }
};

const getAnimateTransform = (direction: AnimatedSectionProps["direction"]) => {
  switch (direction) {
    case "up":
    case "down":
      return { opacity: 1, y: 0 };
    case "left":
    case "right":
      return { opacity: 1, x: 0 };
    default:
      return { opacity: 1, y: 0 };
  }
};

// ─── Component ───────────────────────────────────────────────────────────────

const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const initial = getInitialTransform(direction);
  const animate = getAnimateTransform(direction);

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={isInView ? animate : initial}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
