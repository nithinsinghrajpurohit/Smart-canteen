import { clsx } from "clsx";
// src/lib/utils.js
import { twMerge } from 'tailwind-merge';

export function cn(...classes) {
  return twMerge(...classes);
}

