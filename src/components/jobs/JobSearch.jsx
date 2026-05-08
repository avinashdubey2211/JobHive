import { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export default function JobSearch({ onSearch, defaultValue = '' }) {
  const [query, setQuery] = useState(defaultValue);
  const [location, setLocation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ search: query, location });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-2xl">
      <div className="relative flex-1">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" style={{ fontSize: 20 }} />
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Job title, skill, or company..."
          className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        />
      </div>
      <div className="relative sm:w-44">
        <LocationOnIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" style={{ fontSize: 20 }} />
        <input
          value={location}
          onChange={e => setLocation(e.target.value)}
          placeholder="City or state..."
          className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        />
      </div>
      <button type="submit" className="btn-primary px-6 py-3.5 flex items-center gap-2 whitespace-nowrap">
        <SearchIcon style={{ fontSize: 18 }} /> Search Jobs
      </button>
    </form>
  );
}
