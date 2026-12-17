// Motion presets for motion/react. Copy to src/lib/motion.ts. Wrap the app in <MotionConfig reducedMotion="user">.
// Parley should feel encouraging and lively, but never slow you down mid-conversation.
import type { Transition, Variants } from 'motion/react';

export const ease = [0.2, 0.8, 0.2, 1] as const;
export const spring: Transition = { type: 'spring', stiffness: 380, damping: 34 };

/** Children of a screen rise in, staggered 60 ms */
export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } } };
export const rise: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } };

/** Tab screens: soft cross-fade with a 12 px slide in the tab direction (dir = 1 right, -1 left) */
export const tabScreen: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: 12 * dir }),
  center: { opacity: 1, x: 0, transition: { duration: 0.28, ease } },
  exit: (dir: number) => ({ opacity: 0, x: -12 * dir, transition: { duration: 0.18 } })
};
/** Pushed screens (Chat, Review): slide in from the right, back slides out to the right */
export const pushScreen: Variants = {
  enter: { x: '100%' }, center: { x: 0, transition: spring }, exit: { x: '100%', transition: { duration: 0.25, ease } }
};
/** Onboarding steps */
export const step: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: 40 * dir }), center: { opacity: 1, x: 0, transition: { duration: 0.3, ease } },
  exit: (dir: number) => ({ opacity: 0, x: -40 * dir, transition: { duration: 0.18 } })
};
/** A new chat message */
export const message: Variants = { hidden: { opacity: 0, y: 12, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease } } };

export const sheet: Variants = { hidden: { y: '100%' }, show: { y: 0, transition: { duration: 0.45, ease } }, exit: { y: '100%', transition: { duration: 0.28, ease } } };
export const backdrop: Variants = { hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } };
export const SHEET_CLOSE_DRAG = 80;

export const toast: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease } }, exit: { opacity: 0, y: 8, transition: { duration: 0.2 } } };
export const TOAST_MS = 2000;

/** Conversation timings */
export const TYPING_MS = 1200;        // tutor typing dots before a reply
export const LISTEN_FALLBACK_MS = 1800; // scripted listening when speech recognition isn't available
export const SCENE_BUILD_MS = 1600;   // "Lucía is setting the scene…"

/** Flashcards */
export const FLIP_MS = 600;
export const FLY_OUT_MS = 320;
export const SWIPE_THRESHOLD = 110; // px dragged sideways to grade by swipe

/** Rings and bars */
export const RING_MS = 1100;
export const BAR_MS = 700;
export const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);

/**
 * The stack of full screens inside the app frame. `dir` comes from how deep each screen sits (tabs 0, chat 1, review 2):
 * 1 = going deeper (new screen slides over from the right), -1 = going back (top screen slides away), 0 = same level (cross-fade).
 */
const underneath = { x: '-24%' };
export const screenStack: Variants = {
  enter: (dir: number) => (dir > 0 ? { x: '100%' } : dir < 0 ? underneath : { opacity: 0 }),
  center: { x: 0, opacity: 1, transition: spring },
  exit: (dir: number) =>
    dir < 0 ? { x: '100%', transition: { duration: 0.25, ease } }
    : dir > 0 ? { ...underneath, transition: { duration: 0.35, ease } }
    : { opacity: 0, transition: { duration: 0.2 } }
};
