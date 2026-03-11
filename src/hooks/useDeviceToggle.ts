import { useState } from 'react';

export function useDeviceToggle() {
  const [device, setDevice] = useState<'mobile' | 'desktop'>('mobile');
  return { device, setDevice };
}
