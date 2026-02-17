import type { Variants } from "motion/react";

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeUpVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.32,
      ease: smoothEase,
    },
  },
};

export const staggerChildren: Variants = {
  hidden: {},
  show: {
    transition: {
      delayChildren: 0.06,
      staggerChildren: 0.08,
    },
  },
};

export const hoverSocialVariant: Variants = {
  rest: {
    scale: 1,
    rotate: 0,
    y: 0,
  },
  hover: {
    scale: 1.2,
    rotate: 5,
    y: -2,
    transition: {
      duration: 0.24,
      ease: smoothEase,
    },
  },
  tap: {
    scale: 0.96,
    rotate: 0,
    y: 0,
    transition: {
      duration: 0.16,
      ease: smoothEase,
    },
  },
};

export const buttonPressVariant: Variants = {
  rest: {
    scale: 1,
    y: 0,
  },
  hover: {
    scale: 1.03,
    y: -1,
    transition: {
      duration: 0.22,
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
