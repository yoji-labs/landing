"use client";

import type { CSSProperties, ReactNode } from "react";
import { MotionConfig, motion, type Variants } from "motion/react";

/*
 * Scroll motion for the marketing pages. Everything here plays once, the first
 * time its group enters the viewport, and is finished in under two seconds.
 * A <Reveal> watches the viewport; the pieces inside it (items, bars, the
 * thread row) take their cue from it, each with its own delay.
 *
 * The data-motion attributes let globals.css pin every piece to its finished
 * state under prefers-reduced-motion and when scripts are off.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, delay },
  }),
};

const grow: Variants = {
  hidden: { scaleY: 0 },
  show: (delay: number = 0) => ({
    scaleY: 1,
    transition: { duration: 0.7, ease: EASE, delay },
  }),
};

const fade: Variants = {
  hidden: { opacity: 0 },
  show: (delay: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut", delay },
  }),
};

const thread: Variants = {
  hidden: {
    backgroundColor: "rgba(252, 242, 218, 0)",
    boxShadow: "inset 0px 0px 0px 0px #edb34e",
  },
  show: (delay: number = 0) => ({
    backgroundColor: "rgba(252, 242, 218, 1)",
    boxShadow: "inset 3px 0px 0px 0px #edb34e",
    transition: { duration: 0.9, ease: EASE, delay },
  }),
};

const tags = { div: motion.div, article: motion.article } as const;

interface BlockProps {
  as?: keyof typeof tags;
  className?: string;
  children: ReactNode;
  role?: string;
  "aria-label"?: string;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps extends BlockProps {
  /** Fade and rise the block itself, as well as cueing the pieces inside it. */
  rise?: boolean;
}

export function Reveal({ as = "div", rise: riseSelf = false, children, ...rest }: RevealProps) {
  const Tag = tags[as];

  return (
    <Tag
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={riseSelf ? rise : undefined}
      data-motion={riseSelf ? "rise" : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

interface RevealItemProps extends BlockProps {
  /** Seconds after the group enters the viewport. */
  delay?: number;
}

export function RevealItem({ as = "div", delay = 0, children, ...rest }: RevealItemProps) {
  const Tag = tags[as];

  return (
    <Tag variants={rise} custom={delay} data-motion="rise" {...rest}>
      {children}
    </Tag>
  );
}

interface PieceProps {
  className?: string;
  delay?: number;
  style?: CSSProperties;
}

/** A bar that grows up from its baseline. */
export function GrowBar({ className, delay = 0, style }: PieceProps) {
  return (
    <motion.i
      className={className}
      variants={grow}
      custom={delay}
      data-motion="grow"
      style={{ ...style, originY: 1 }}
    />
  );
}

export function FadeIn({ className, delay = 0, children }: PieceProps & { children?: ReactNode }) {
  return (
    <motion.span className={className} variants={fade} custom={delay} data-motion="fade">
      {children}
    </motion.span>
  );
}

/** The amber-marked row; its highlight eases in after the window has arrived. */
export function ThreadRow({
  className,
  delay = 0.55,
  children,
}: PieceProps & { children: ReactNode }) {
  return (
    <motion.div className={className} variants={thread} custom={delay} data-motion="thread">
      {children}
    </motion.div>
  );
}
