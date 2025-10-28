// components/MagneticLink.tsx
"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticLinkProps {
  children: React.ReactElement;
  onClick: () => void;
  className?: string;
}

export const MagneticLink: React.FC<MagneticLinkProps> = ({
  children,
  onClick,
  className = "",
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.1, y: y * 0.1 }); // The '0.1' is the "pull" strength
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 250, damping: 15, mass: 0.5 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};
