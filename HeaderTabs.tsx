import { motion } from 'framer-motion';
import React from 'react';

type Props = {
  active: '3d' | 'ar';
  onChange: (t: '3d' | 'ar') => void;
};

export default function HeaderTabs({ active, onChange }: Props) {
  return (
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-semibold text-slate-800">vfr-platform</h1>
      <div className="flex gap-2 bg-ui.muted p-1 rounded-3xl">
        {(['3d', 'ar'] as ('3d' | 'ar')[]).map((t) => {
          const label = t === '3d' ? '3D Try-On' : 'AR Try-On';
          const isActive = active === t;
          return (
            <button
              key={t}
              onClick={() => onChange(t)}
              className={`relative px-4 py-2 rounded-2xl text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-slate-700'}`}
            >
              {isActive && (
                <motion.span
                  layoutId="tab"
                  className="absolute inset-0 bg-accent rounded-2xl"
                  style={{ zIndex: 0 }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 10 }}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}