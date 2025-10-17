/**
 * fit.ts
 * Small utilities to compute size & suggestions.
 *
 * This is intentionally simple — in a real system you'd use a more sophisticated model
 * and datasets. Here we produce heuristic suggestions to show the UX.
 */

import { GarmentItem } from "../components/RightWardrobe";

export type FitRecommendation = {
  size: 'XS' | 'S' | 'M' | 'L' | 'XL';
  notes: string[];
};

export function estimateSize(body: { height: number; chest: number; waist: number }) : FitRecommendation {
  const { chest, waist } = body;
  // Very naive mapping
  let size: FitRecommendation['size'] = 'M';
  if (chest < 80) size = 'XS';
  else if (chest < 90) size = 'S';
  else if (chest < 100) size = 'M';
  else if (chest < 112) size = 'L';
  else size = 'XL';

  const notes: string[] = [];
  if (waist > chest - 10) notes.push('Consider relaxed-fit bottoms for comfort.');
  if (chest > 105) notes.push('Choose sizes with stretch or adjustable panels.');

  return { size, notes };
}

export function suggestFor(body: { height: number; chest: number; waist: number }, garment: GarmentItem | null) {
  const rec = estimateSize(body);
  const out: string[] = [];
  out.push(`Estimated size: ${rec.size}`);
  if (rec.notes.length) out.push(...rec.notes);
  if (!garment) {
    out.push('Try items from the wardrobe to see recommendations.');
  } else {
    // simple heuristic: if chest is large and garment is fitted, warn
    if (garment.name.toLowerCase().includes('tee') && body.chest > 100) {
      out.push('This tee may fit tight across the chest — try one size up.');
    } else if (garment.name.toLowerCase().includes('jacket') && body.waist < 80) {
      out.push('Jacket will look structured — consider slim fit.');
    } else {
      out.push('Good match! This piece suits your body profile.');
    }
  }
  return out;
}