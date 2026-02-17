import type { Variants } from "motion/react";

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeUpVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      ease: smoothEase,
    },
  },
};

export const accordionVariant: Variants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: {
      duration: 0.22,
      ease: smoothEase,
    },
  },
  expanded: {
    height: "auto",
    opacity: 1,
    transition: {
      duration: 0.26,
      ease: smoothEase,
    },
  },
};

export const staggerChildrenVariant: Variants = {
  hidden: {},
  show: {
    transition: {
      delayChildren: 0.03,
      staggerChildren: 0.05,
    },
  },
};

export const buttonPressVariant: Variants = {
  rest: {
    scale: 1,
    y: 0,
  },
  hover: {
    y: -1,
    transition: {
      duration: 0.18,
      ease: smoothEase,
    },
  },
  tap: {
    scale: 0.97,
    y: 1,
    transition: {
      duration: 0.14,
      ease: smoothEase,
    },
  },
};
