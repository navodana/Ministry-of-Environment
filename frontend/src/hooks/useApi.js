import { useState, useEffect, useCallback } from 'react';
import { provincesAPI } from '../services/api';

// Generic API hook
export const useApi = (apiFunction, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiFunction();
      console.log('useApi result:', result);
      setData(result);
    } catch (err) {
      setError(err.message);
      console.error('API Hook Error:', err);
    } finally {
      setLoading(false);
    }
  }, [apiFunction]);

  useEffect(() => {
    fetchData();
  }, [fetchData, ...dependencies]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
};

// Hook for provinces - using correct API
export const useProvinces = () => {
  return useApi(() => provincesAPI.getAll());
};

// Hook for officials - using correct API endpoint
export const useOfficials = () => {
  return useApi(() => fetch('http://localhost:5005/api/officials').then(res => res.json()));
};

// Hook for latest notification - using correct API endpoint
export const useLatestNotification = () => {
  return useApi(() => fetch('http://localhost:5005/api/notifications/latest').then(res => res.json()));
};

// Hook for overview - using correct API endpoint
export const useOverview = () => {
  return useApi(() => fetch('http://localhost:5005/api/overview/provincial').then(res => res.json()));
};

// Hook for contact info - using correct API endpoint
export const useContactInfo = () => {
  return useApi(() => fetch('http://localhost:5005/api/contact/basic').then(res => res.json()));
};
