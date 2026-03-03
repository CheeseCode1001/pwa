import { useEffect, useRef } from "react";

export const useGameLoop = (callback: () => void, fps: number) => {
  const requestRef = useRef(0);
  const lastTimeRef = useRef(0);

  const animate = (time: number) => {
    if (time - lastTimeRef.current > 1000 / fps) {
      callback();
      lastTimeRef.current = time;
    }
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current!);
  }, []);
};