import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import JobList from '../components/jobs/JobList';
import JobFilter from '../components/jobs/JobFilter';
import JobSearch from '../components/jobs/JobSearch';
import { useJobs } from '../hooks/useJobs';
import TuneIcon from '@mui/icons-material/Tune';
import { useState } from 'react';

export default function Jobs() {
  const [searchParams] = useSearchParams();
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const { jobs, loading, error, total, filters, updateFilters } = useJobs({
    search: searchParams.get('q') || undefined,
    location: searchParams.get('loc') || undefined,
    category: searchParams.get('category') || undefined,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>Find Jobs</h1>
        <p className="text-gray-500">Discover {total} opportunities waiting for you</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <JobSearch onSearch={updateFilters} defaultValue={filters.search || ''} />
      </div>

      <div className="flex gap-6">
        {/* Filter Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <JobFilter filters={filters} onChange={updateFilters} total={total} />
        </aside>

        {/* Job List */}
        <div className="flex-1 min-w-0">
          {/* Mobile Filter Toggle */}
          <div className="flex items-center justify-between mb-4 lg:hidden">
            <span className="text-sm text-gray-500">{total} jobs found</span>
            <button onClick={() => setShowMobileFilter(!showMobileFilter)}
              className="flex items-center gap-2 text-sm font-medium text-blue-600 border border-blue-200 px-3 py-2 rounded-xl hover:bg-blue-50">
              <TuneIcon style={{ fontSize: 16 }} /> Filters
            </button>
          </div>

          {/* Mobile Filter Panel */}
          {showMobileFilter && (
            <div className="mb-4 lg:hidden">
              <JobFilter filters={filters} onChange={(f) => { updateFilters(f); setShowMobileFilter(false); }} total={total} />
            </div>
          )}

          <JobList jobs={jobs} loading={loading} error={error} />
        </div>
      </div>
    </div>
  );
}
