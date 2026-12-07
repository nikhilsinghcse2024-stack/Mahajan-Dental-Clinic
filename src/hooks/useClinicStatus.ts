import { useEffect, useState } from 'react';
import { getLiveClinicStatus, LiveClinicStatus } from '../lib/hours';

export function useClinicStatus(): LiveClinicStatus {
  const [status, setStatus] = useState<LiveClinicStatus>(() => getLiveClinicStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatus(getLiveClinicStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return status;
}
