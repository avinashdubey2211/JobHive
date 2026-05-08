import { useNavigate } from 'react-router-dom';
import { useJobContext } from '../../context/JobContext';
import { formatSalary, timeAgo, getJobTypeColor, truncate } from '../../utils/helpers';
import SaveJobButton from './SaveJobButton';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';

const LOGO_COLORS = ['bg-blue-100 text-blue-700', 'bg-purple-100 text-purple-700', 'bg-green-100 text-green-700', 'bg-orange-100 text-orange-700', 'bg-pink-100 text-pink-700'];

export default function JobCard({ job, index = 0 }) {
  const navigate = useNavigate();
  const { isJobSaved } = useJobContext();
  const logoColor = LOGO_COLORS[parseInt(job.id) % LOGO_COLORS.length];

  return (
    <div
      className="card p-5 cursor-pointer group animate-fade-up"
      style={{ animationDelay: `${index * 60}ms` }}
      onClick={() => navigate(`/jobs/${job.id}`)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {/* Logo */}
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${logoColor}`}>
            {job.logo}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate text-base" style={{ fontFamily: 'Syne, sans-serif' }}>
              {job.title}
            </h3>
            <p className="text-sm text-gray-500 mt-0.5">{job.company}</p>
          </div>
        </div>
        <div onClick={e => e.stopPropagation()}>
          <SaveJobButton job={job} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        <span className={`badge ${getJobTypeColor(job.type)}`}>{job.type}</span>
        {job.remote && <span className="badge bg-blue-100 text-blue-700">🌐 Remote</span>}
        {job.featured && <span className="badge bg-amber-100 text-amber-700">⭐ Featured</span>}
      </div>

      <p className="text-sm text-gray-500 mt-3 leading-relaxed">{truncate(job.description, 100)}</p>

      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-xs text-gray-500">
        <span className="flex items-center gap-1"><LocationOnIcon style={{ fontSize: 14 }} />{job.location}</span>
        <span className="flex items-center gap-1"><WorkIcon style={{ fontSize: 14 }} />{job.experience}</span>
        <span className="flex items-center gap-1"><PeopleIcon style={{ fontSize: 14 }} />{job.applicants} applicants</span>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-3">
        {job.skills.slice(0, 4).map(skill => (
          <span key={skill} className="px-2.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-lg">{skill}</span>
        ))}
        {job.skills.length > 4 && <span className="px-2.5 py-0.5 bg-gray-100 text-gray-400 text-xs rounded-lg">+{job.skills.length - 4}</span>}
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
        <span className="font-semibold text-blue-600 text-sm">{formatSalary(job.salaryMin, job.salaryMax)}</span>
        <span className="text-xs text-gray-400">{timeAgo(job.postedAt)}</span>
      </div>
    </div>
  );
}
