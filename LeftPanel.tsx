import React from 'react';

type Props = {
  body: { height: number; chest: number; waist: number };
  onChange: (b: { height: number; chest: number; waist: number }) => void;
};

export default function LeftPanel({ body, onChange }: Props) {
  return (
    <div className="bg-ui.surface rounded-xl p-4">
      <h3 className="text-sm font-medium text-slate-700 mb-3">Body Adjustments</h3>
      <div className="flex flex-col gap-4">
        <label className="text-xs text-slate-600">Height: {body.height} cm</label>
        <input type="range" min={140} max={200} value={body.height} onChange={(e) => onChange({ ...body, height: Number(e.target.value) })} />

        <label className="text-xs text-slate-600">Chest: {body.chest} cm</label>
        <input type="range" min={70} max={130} value={body.chest} onChange={(e) => onChange({ ...body, chest: Number(e.target.value) })} />

        <label className="text-xs text-slate-600">Waist: {body.waist} cm</label>
        <input type="range" min={55} max={120} value={body.waist} onChange={(e) => onChange({ ...body, waist: Number(e.target.value) })} />
      </div>
    </div>
  );
}