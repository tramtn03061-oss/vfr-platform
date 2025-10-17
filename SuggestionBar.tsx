import React from 'react';
import { GarmentItem } from './RightWardrobe';
import { suggestFor } from '../lib/fit';

export default function SuggestionBar({ body, garment }: { body: { height: number; chest: number; waist: number }; garment: GarmentItem | null; }) {
  const suggestions = suggestFor(body, garment);
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-md font-semibold text-slate-800">AI Suggestions</h4>
          <p className="text-sm text-slate-500">Personalized fit & styling tips</p>
        </div>
        <div className="text-sm text-slate-600">{garment ? garment.name : 'No item selected'}</div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3">
        {suggestions.map((s, i) => (
          <div key={i} className="bg-pastel.light rounded-xl p-3 text-sm">
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}