"use client";

import { motion } from "framer-motion";
import { lifeRings } from "@/data/dummy";

const SIZE = 176;
const STROKE = 12;
const GAP = 4;

export function LifeRings() {
  const center = SIZE / 2;

  return (
    <div className="flex items-center gap-6">
      <div className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="-rotate-90">
          {lifeRings.map((ring, i) => {
            const radius = center - STROKE / 2 - i * (STROKE + GAP);
            const circumference = 2 * Math.PI * radius;
            const progress = (ring.value / ring.target) * circumference;
            return (
              <g key={ring.key}>
                <circle
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke="var(--surface-2)"
                  strokeWidth={STROKE}
                />
                <motion.circle
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke={ring.color}
                  strokeWidth={STROKE}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: circumference - progress }}
                  transition={{ duration: 1.1, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                />
              </g>
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold tracking-tight">78%</span>
          <span className="text-[11px] text-muted">life score</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        {lifeRings.map((ring) => (
          <div key={ring.key} className="flex items-center gap-2.5 text-sm">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: ring.color }} />
            <span className="w-16 text-muted">{ring.label}</span>
            <span className="font-medium">{ring.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
