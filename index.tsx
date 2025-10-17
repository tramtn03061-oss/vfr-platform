import { useState } from 'react';
import HeaderTabs from '../components/HeaderTabs';
import Avatar from '../components/Avatar';
import LeftPanel from '../components/LeftPanel';
import RightWardrobe from '../components/RightWardrobe';
import SuggestionBar from '../components/SuggestionBar';
import { GarmentItem } from '../components/RightWardrobe';
import dynamic from 'next/dynamic';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'3d' | 'ar'>('3d');
  const [selectedGarment, setSelectedGarment] = useState<GarmentItem | null>(null);
  const [body, setBody] = useState({ height: 170, chest: 90, waist: 70 }); // cm

  return (
    <div className="app-shell">
      <div className="max-w-[1200px] mx-auto w-full">
        <HeaderTabs active={activeTab} onChange={(t) => setActiveTab(t)} />
        <div className="mt-6 bg-ui.surface rounded-2xl p-6 flex gap-6" style={{ alignItems: 'stretch' }}>
          <div className="w-64">
            <LeftPanel body={body} onChange={setBody} />
          </div>

          <div className="flex-1 bg-white rounded-2xl shadow-sm p-6 relative overflow-hidden" style={{ minHeight: 560 }}>
            {/* center - Avatar / AR canvas */}
            <Avatar mode={activeTab} garment={selectedGarment} body={body} />
          </div>

          <div className="w-72">
            <RightWardrobe onSelect={setSelectedGarment} selected={selectedGarment} />
          </div>
        </div>

        <div className="mt-6">
          <SuggestionBar body={body} garment={selectedGarment} />
        </div>
      </div>
    </div>
  );
}