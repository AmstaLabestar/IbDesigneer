import type { Variants } from "motion/react";

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeBackdrop: Variants = {
  closed: {
    opacity: 0,
    transition: { duration: 0.2, ease: smoothEase },
  },
  open: {
    opacity: 1,
    transition: { duration: 0.26, ease: smoothEase },
  },
};

export const slideInRight: Variants = {
  closed: {
    x: "100%",
    opacity: 0.95,
    transition: { duration: 0.24, ease: smoothEase },
  },
  open: {
    x: "0%",
    opacity: 1,
    transition: { duration: 0.32, ease: smoothEase },
  },
};

export const staggerMenuItems: Variants = {
  closed: {
    transition: {
      staggerChildren: 0.06,
      staggerDirection: -1,
    },
  },
  open: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.1,
    },
  },
};

export const menuItemSlide: Variants = {
  closed: {
    x: 16,
    opacity: 0,
    transition: { duration: 0.2, ease: smoothEase },
  },
  open: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.28, ease: smoothEase },
  },
};
