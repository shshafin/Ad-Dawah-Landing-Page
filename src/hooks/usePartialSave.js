import { useEffect, useCallback } from 'react';

// Boilerplate hook for partial saving logic
export const usePartialSave = () => {
  const savePartialData = useCallback((data) => {
    console.log('Partial save triggered', data);
  }, []);

  return { savePartialData };
};
