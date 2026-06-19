import { useMemo } from 'react';

export const useStats = (md) => {
  return useMemo(() => {
    const words = (md.match(/[A-Za-z0-9']+/g) || []).length;
    return {
      words,
      chars: md.length,
      lines: md.split('\n').length,
      read: Math.max(1, Math.round(words / 200)),
    };
  }, [md]);
};
