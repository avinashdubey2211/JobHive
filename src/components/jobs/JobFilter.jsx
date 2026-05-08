import { getCategories, getJobTypes } from '../../services/jobService';
import FilterListIcon from '@mui/icons-material/FilterList';
import TuneIcon from '@mui/icons-material/Tune';

export default function JobFilter({ filters, onChange, total }) {
  const categories = getCategories();
  const types = getJobTypes();

  const FilterSelect = ({ label, value, options, field }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">{label}</label>
      <select
        value={value || ''}
        onChange={e => onChange({ [field]: e.target.value || undefined })}
        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="">All {label}s</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-[0_2px_12px_rgba(0,0,0,0.07)]">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <TuneIcon className="text-blue-600" style={{ fontSize: 20 }} />
          <h3 className="font-semibold text-gray-900" style={{ fontFamily: 'Syne, sans-serif' }}>Filters</h3>
        </div>
        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-lg">{total} jobs</span>
      </div>

      <div className="space-y-4">
        <FilterSelect label="Category" value={filters.category} options={categories} field="category" />
        <FilterSelect label="Job Type" value={filters.type} options={types} field="type" />

        <div>
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={!!filters.remote}
              onChange={e => onChange({ remote: e.target.checked || undefined })}
              className="w-4 h-4 accent-blue-600"
            />
            <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">Remote Only</span>
          </label>
        </div>

        {Object.values(filters).some(v => v) && (
          <button onClick={() => onChange({ category: undefined, type: undefined, remote: undefined, search: undefined })}
            className="w-full text-sm text-red-500 hover:text-red-600 font-medium py-2 border border-red-200 rounded-xl hover:bg-red-50 transition-colors">
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
