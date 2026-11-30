import React, { useEffect, useRef } from "react";

const CursorGlow = () => {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const handleMove = (e) => {
      node.style.transform = `translate3d(${e.clientX - 250}px, ${e.clientY - 250}px, 0)`;
      node.style.opacity = '1';
    };

    const handleLeave = () => {
      node.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return <div className="cursor-glow" ref={ref} aria-hidden="true"></div>;
};

export default CursorGlow;
