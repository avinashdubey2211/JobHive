import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getJobById } from '../services/jobService';
import { useJobContext } from '../context/JobContext';
import { formatSalary, timeAgo, getJobTypeColor } from '../utils/helpers';
import SaveJobButton from '../components/jobs/SaveJobButton';
import Loader from '../components/common/Loader';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WorkIcon from '@mui/icons-material/Work';
import PeopleIcon from '@mui/icons-material/People';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShareIcon from '@mui/icons-material/Share';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);
  const { isJobSaved } = useJobContext();

  useEffect(() => {
    getJobById(id).then(j => { setJob(j); setLoading(false); });
  }, [id]);

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-10"><Loader /></div>;
  if (!job) return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-center">
      <h2 className="text-2xl font-bold text-gray-700">Job not found</h2>
      <button onClick={() => navigate('/jobs')} className="btn-primary mt-4">Back to Jobs</button>
    </div>
  );

  const LOGO_COLORS = ['bg-blue-100 text-blue-700', 'bg-purple-100 text-purple-700', 'bg-green-100 text-green-700', 'bg-orange-100 text-orange-700', 'bg-pink-100 text-pink-700'];
  const logoColor = LOGO_COLORS[parseInt(job.id) % LOGO_COLORS.length];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 text-sm font-medium group">
        <ArrowBackIcon style={{ fontSize: 18 }} className="group-hover:-translate-x-1 transition-transform" /> Back to Jobs
      </button>

      {/* Header Card */}
      <div className="card p-6 md:p-8 mb-6 animate-fade-up">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-lg flex-shrink-0 ${logoColor}`}>
              {job.logo}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900" style={{ fontFamily: 'Syne, sans-serif' }}>{job.title}</h1>
              <p className="text-gray-600 font-medium mt-1">{job.company}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className={`badge ${getJobTypeColor(job.type)}`}>{job.type}</span>
                {job.remote && <span className="badge bg-blue-100 text-blue-700">🌐 Remote</span>}
                {job.featured && <span className="badge bg-amber-100 text-amber-700">⭐ Featured</span>}
              </div>
            </div>
          </div>
          <SaveJobButton job={job} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100">
          <div><p className="text-xs text-gray-400 uppercase tracking-wide">Location</p><p className="text-sm font-medium text-gray-700 mt-1 flex items-center gap-1"><LocationOnIcon style={{ fontSize: 14 }} />{job.location}</p></div>
          <div><p className="text-xs text-gray-400 uppercase tracking-wide">Salary</p><p className="text-sm font-semibold text-blue-600 mt-1">{formatSalary(job.salaryMin, job.salaryMax)}</p></div>
          <div><p className="text-xs text-gray-400 uppercase tracking-wide">Experience</p><p className="text-sm font-medium text-gray-700 mt-1">{job.experience}</p></div>
          <div><p className="text-xs text-gray-400 uppercase tracking-wide">Posted</p><p className="text-sm font-medium text-gray-700 mt-1">{timeAgo(job.postedAt)}</p></div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          {applied ? (
            <div className="flex-1 text-center py-3 px-6 bg-green-50 text-green-700 font-semibold rounded-xl border border-green-200">
              ✅ Application Submitted!
            </div>
          ) : (
            <button onClick={() => setApplied(true)} className="flex-1 btn-primary py-3 text-base">
              Apply Now
            </button>
          )}
          <button onClick={() => navigator.share?.({ title: job.title, url: window.location.href })} className="btn-outline flex items-center gap-2 justify-center px-5">
            <ShareIcon style={{ fontSize: 18 }} /> Share
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6 animate-fade-up-1">
            <h2 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>About the Role</h2>
            <p className="text-gray-600 leading-relaxed">{job.description}</p>
            <p className="text-gray-600 leading-relaxed mt-3">This is an exciting opportunity to work with a dynamic team, lead key initiatives, and grow your career in a fast-paced environment. You'll collaborate with cross-functional teams and make a real impact on our product.</p>

            <h3 className="font-semibold text-gray-900 mt-6 mb-3">Key Responsibilities</h3>
            <ul className="space-y-2">
              {['Lead development efforts and mentor junior team members', 'Collaborate with product and design to define requirements', 'Write clean, maintainable, and well-tested code', 'Participate in code reviews and architectural discussions', 'Contribute to technical roadmap and best practices'].map(r => (
                <li key={r} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs">✓</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="card p-6 animate-fade-up-2">
            <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>Skills Required</h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map(s => (
                <span key={s} className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm rounded-xl font-medium">{s}</span>
              ))}
            </div>
          </div>
          <div className="card p-6 animate-fade-up-3">
            <h3 className="font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>Job Overview</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-gray-600"><PeopleIcon style={{ fontSize: 18 }} className="text-blue-500" /><span>{job.applicants} applicants</span></div>
              <div className="flex items-center gap-3 text-gray-600"><WorkIcon style={{ fontSize: 18 }} className="text-blue-500" /><span>{job.category}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
