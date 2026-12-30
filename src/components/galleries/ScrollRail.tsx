"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { ReactNode } from "react";

export function ScrollRail({
  children,
  label,
  className = "",
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const move = (direction: number) => {
    railRef.current?.scrollBy({ left: direction * Math.min(440, railRef.current.clientWidth * 0.82), behavior: "smooth" });
  };
  return (
    <div className={`scroll-rail ${className}`}>
      <div className="scroll-rail__controls">
        <button type="button" onClick={() => move(-1)} aria-label={`${label}: previous`}><ChevronLeft size={20} /></button>
        <button type="button" onClick={() => move(1)} aria-label={`${label}: next`}><ChevronRight size={20} /></button>
      </div>
      <div className="scroll-rail__viewport" ref={railRef}>{children}</div>
    </div>
  );
}
