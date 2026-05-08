import { useJobContext } from '../context/JobContext';
import JobCard from '../components/jobs/JobCard';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { Link } from 'react-router-dom';

export default function SavedJobs() {
  const { savedJobs } = useJobContext();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 flex items-center gap-3">
        <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center">
          <BookmarkIcon className="text-blue-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Syne, sans-serif' }}>Saved Jobs</h1>
          <p className="text-gray-500 text-sm mt-0.5">{savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved</p>
        </div>
      </div>

      {savedJobs.length === 0 ? (
        <div className="text-center py-20">
          <BookmarkIcon className="text-gray-200" style={{ fontSize: 80 }} />
          <h3 className="text-xl font-semibold text-gray-500 mt-4" style={{ fontFamily: 'Syne, sans-serif' }}>No saved jobs yet</h3>
          <p className="text-gray-400 text-sm mt-2 mb-6">Click the bookmark icon on any job to save it here</p>
          <Link to="/jobs" className="btn-primary">Browse Jobs</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {savedJobs.map((job, i) => <JobCard key={job.id} job={job} index={i} />)}
        </div>
      )}
    </div>
  );
}
