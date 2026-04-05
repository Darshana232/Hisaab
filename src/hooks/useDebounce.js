/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: CUSTOM HOOKS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   A custom hook is a function that starts with "use" and can
   use other hooks (useState, useEffect, etc.) inside it.
   
   WHY?
   When multiple components need the SAME logic (like debouncing
   a search input), you extract it into a custom hook.
   This avoids copy-pasting the same useState + useEffect combo.
   
   useDebounce waits X milliseconds after the user STOPS typing
   before updating the value. Without it, searching would fire
   an API call on EVERY keystroke — wasteful and laggy.
   
   COMMON BEGINNER MISTAKE:
   Not debouncing search inputs. If a user types "coffee",
   without debounce you'd search for "c", "co", "cof", "coff",
   "coffe", "coffee" — 6 unnecessary operations!
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

import { useState, useEffect } from 'react';

/**
 * Debounce a value — only updates after the user stops changing it
 * for `delay` milliseconds.
 *
 * @param {any} value - the value to debounce
 * @param {number} delay - milliseconds to wait (default: 300ms)
 * @returns {any} - the debounced value
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set a timer to update the debounced value after `delay` ms
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // CLEANUP: if value changes again before timer fires, cancel it
    // This is the key — we keep resetting the timer until the user stops
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We created our first custom hook!
   
   HOW IT WORKS:
   1. User types "c" → timer starts (300ms countdown)
   2. User types "co" → old timer cancelled, NEW timer starts
   3. User types "coffee" → old timer cancelled, NEW timer starts
   4. User stops typing → 300ms passes → debouncedValue = "coffee"
   5. Component re-renders with the final "coffee" value
   
   The cleanup function (return () => clearTimeout) is CRUCIAL.
   Without it, every keystroke would create a new timer without
   cancelling the old one, causing multiple delayed updates.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
