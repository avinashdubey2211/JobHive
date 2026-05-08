import { useState, useEffect, useCallback } from 'react';
import { getJobs } from '../services/jobService';

export const useJobs = (initialFilters = {}) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState(initialFilters);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getJobs(filters);
      setJobs(data.jobs);
      setTotal(data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const updateFilters = (newFilters) => setFilters(prev => ({ ...prev, ...newFilters }));
  const clearFilters = () => setFilters({});

  return { jobs, loading, error, total, filters, updateFilters, clearFilters };
};
