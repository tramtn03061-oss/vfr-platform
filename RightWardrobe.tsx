import React from 'react';

export type GarmentItem = {
  id: string;
  name: string;
  preview: string; // URL to overlay PNG/JPEG with transparent background preferred
  category?: string;
};

const GARMENTS: GarmentItem[] = [
  { id: 'g1', name: 'Pastel Jacket', preview: '/garments/pastel-jacket.png', category: 'top' },
  { id: 'g2', name: 'Casual Tee', preview: '/garments/casual-tee.png', category: 'top' },
  { id: 'g3', name: 'Denim Pants', preview: '/garments/denim-pants.png', category: 'bottom' }
];

export default function RightWardrobe({ onSelect, selected }: { onSelect: (g: GarmentItem | null) => void; selected: GarmentItem | null; }) {
  return (
    <div className="bg-ui.surface rounded-xl p-4 flex flex-col gap-3">
      <h3 className="text-sm font-medium text-slate-700">Wardrobe</h3>
      <div className="grid grid-cols-1 gap-3">
        {GARMENTS.map((g) => (
          <button key={g.id} onClick={() => onSelect(selected?.id === g.id ? null : g)} className={`flex items-center gap-3 p-2 rounded-xl text-left transition ${selected?.id === g.id ? 'bg-pastel.light ring-2 ring-accent' : 'hover:bg-ui.muted'}`}>
            <img src={g.preview} alt={g.name} className="w-16 h-16 object-contain rounded-lg bg-white p-1" />
            <div>
              <div className="text-sm font-semibold text-slate-800">{g.name}</div>
              <div className="text-xs text-slate-500">{g.category}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}