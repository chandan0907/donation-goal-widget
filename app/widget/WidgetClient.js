'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import DonationGoalWidget from '../components/DonationGoalWidget';
import { paramsToSettings } from '../utils/themes';

function WidgetInner() {
  const searchParams = useSearchParams();
  const params = Object.fromEntries(searchParams.entries());
  const settings = paramsToSettings(params);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '8px',
        background: 'transparent',
      }}
    >
      <DonationGoalWidget settings={settings} transparent />
    </div>
  );
}

export default function WidgetClient() {
  return (
    <Suspense
      fallback={
        <div style={{ background: 'transparent', minHeight: '100vh' }} />
      }
    >
      <WidgetInner />
    </Suspense>
  );
}
