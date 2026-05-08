import JobCard from './JobCard';
import Loader from '../common/Loader';
import SearchOffIcon from '@mui/icons-material/SearchOff';

export default function JobList({ jobs, loading, error }) {
  if (loading) return <Loader text="Finding great jobs for you..." />;
  if (error) return (
    <div className="text-center py-16">
      <p className="text-red-500 font-medium">Failed to load jobs. Please try again.</p>
    </div>
  );
  if (!jobs.length) return (
    <div className="text-center py-16">
      <SearchOffIcon className="text-gray-300" style={{ fontSize: 64 }} />
      <h3 className="text-xl font-semibold text-gray-600 mt-3" style={{ fontFamily: 'Syne, sans-serif' }}>No jobs found</h3>
      <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
    </div>
  );
  return (
    <div className="grid grid-cols-1 gap-4">
      {jobs.map((job, i) => <JobCard key={job.id} job={job} index={i} />)}
    </div>
  );
}
