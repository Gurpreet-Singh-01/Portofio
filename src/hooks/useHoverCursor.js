import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect } from "react";

export function useHoverCursor(cursorRef, hoverRefs = []) {
  const isTouchDevice = window.matchMedia("(pointer:coarse)").matches;
  useGSAP(() => {
    const cursor = cursorRef.current;
    if (!cursor || isTouchDevice) return;

    const handleMove = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "back.out(1.2)",
      });
    };

    document.addEventListener("mousemove", handleMove);
    return () => {
      document.removeEventListener("mousemove", handleMove);
    };
  });

  useEffect(() => {
    if (!cursorRef.current) return;
    const cursor = cursorRef.current;
    const elements = hoverRefs.map((ref) => ref.current).filter(Boolean);
    if (elements.length === 0) return;

    const handleMouseEnter = () => {
      gsap.to(cursor, {
        scale: 2,
        backgroundColor: "rgba(0,0,0,0.1)",
        border: "none",
        duration: 0.3,
        ease: "power3.out",
      });
    };
    const handleMouseLeave = () => {
      gsap.to(cursor, {
        scale: 1,
        backgroundColor: "transparent",
        border: "1px solid black",
        duration: 0.3,
        ease: "power3.out",
      });
    };

    elements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [hoverRefs, cursorRef]);
}
