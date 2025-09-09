// hooks/useLoadTheme.ts
import { useState, useEffect } from 'react';
import { getVendorTheme } from 'utils/localStorage/asynStorage';

import { ThemeConfig } from 'vendor/themeConfig';

const useLoadTheme = (): [ThemeConfig | null, boolean] => {
  const [theme, setTheme] = useState<ThemeConfig | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const loadedTheme = await getVendorTheme();
        setTheme(loadedTheme);
      } catch (error) {
        console.error('Error loading theme:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTheme();
  }, []);

  return [theme, loading];
};

export default useLoadTheme;
