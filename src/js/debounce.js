/**
 * Delays calling `fn` until `delay` ms have passed without another call.
 * Each new call resets the timer, so only the last call in a burst runs.
 *
 * @param {Function} fn - The function to call after the pause.
 * @param {number} [delay=300] - Pause length in milliseconds.
 * @returns {Function} The debounced function.
 */
export const debounce = (fn, delay = 300) => {
  let timerId = null;

  return (...args) => {
    clearTimeout(timerId);

    timerId = setTimeout(() => fn(...args), delay);
  };
};
