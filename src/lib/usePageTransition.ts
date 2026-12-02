import { useCallback, useEffect, useState } from 'react';

const TRANSITION_MS = 240;

let locked = false;
let transitioning = false;
const listeners = new Set<(value: boolean) => void>();

function setTransitioning(value: boolean) {
  transitioning = value;
  listeners.forEach((listener) => listener(value));
}

export function usePageTransition() {
  const [isTransitioning, subscribe] = useState(transitioning);

  useEffect(() => {
    const listener = (value: boolean) => subscribe(value);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const transitionTo = useCallback((action: () => void) => {
    if (locked) return;
    locked = true;
    setTransitioning(true);
    window.setTimeout(() => {
      action();
      locked = false;
      setTransitioning(false);
    }, TRANSITION_MS);
  }, []);

  const transitionClass = isTransitioning
    ? 'opacity-0 translate-y-1 transition-all duration-200'
    : 'opacity-100 translate-y-0 transition-all duration-200';

  return { isTransitioning, transitionTo, transitionClass };
}
