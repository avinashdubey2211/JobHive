import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import JobSearch from '../components/jobs/JobSearch';
import JobCard from '../components/jobs/JobCard';
import Loader from '../components/common/Loader';
import { getFeaturedJobs, getCategories } from '../services/jobService';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PeopleIcon from '@mui/icons-material/People';
import BusinessIcon from '@mui/icons-material/Business';
import WorkIcon from '@mui/icons-material/Work';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const STATS = [
  { icon: WorkIcon, value: '50K+', label: 'Active Jobs' },
  { icon: BusinessIcon, value: '10K+', label: 'Companies' },
  { icon: PeopleIcon, value: '2M+', label: 'Job Seekers' },
  { icon: TrendingUpIcon, value: '95%', label: 'Placement Rate' },
];

const CATEGORY_ICONS = { Engineering: '💻', Design: '🎨', 'Data & AI': '🤖', DevOps: '⚙️', Product: '📦', Marketing: '📣', Security: '🔒' };

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getFeaturedJobs().then(j => { setFeatured(j); setLoading(false); });
  }, []);

  const handleSearch = (params) => {
    const q = new URLSearchParams();
    if (params.search) q.set('q', params.search);
    if (params.location) q.set('loc', params.location);
    navigate(`/jobs?${q.toString()}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px'}}></div>
        <div className="absolute top-10 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-20 w-48 h-48 bg-indigo-400/20 rounded-full blur-2xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-up">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              10,000+ new jobs added this week
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-5 animate-fade-up-1" style={{ fontFamily: 'Syne, sans-serif' }}>
              Find Your Dream<br />Job in <span className="text-yellow-300">India</span>
            </h1>
            <p className="text-blue-100 text-lg mb-8 max-w-xl animate-fade-up-2">
              Discover opportunities at top companies. Your next career move starts here.
            </p>
            <div className="animate-fade-up-3">
              <JobSearch onSearch={handleSearch} />
              <p className="text-blue-200 text-sm mt-3">
                Popular: <span className="space-x-2">
                  {['React Developer', 'Data Scientist', 'Product Manager', 'UX Designer'].map(t => (
                    <button key={t} onClick={() => handleSearch({ search: t })} className="hover:text-white underline-offset-2 hover:underline transition-colors">{t}</button>
                  ))}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="text-blue-600" style={{ fontSize: 24 }} />
                </div>
                <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Syne, sans-serif' }}>{value}</div>
                <div className="text-sm text-gray-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Syne, sans-serif' }}>Browse by Category</h2>
            <p className="text-gray-500 text-sm mt-1">Explore jobs in your field</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {getCategories().map(cat => (
            <button key={cat} onClick={() => navigate(`/jobs?category=${encodeURIComponent(cat)}`)}
              className="card p-5 text-left hover:-translate-y-1 transition-transform group">
              <div className="text-3xl mb-3">{CATEGORY_ICONS[cat] || '🏢'}</div>
              <div className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>{cat}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Syne, sans-serif' }}>Featured Jobs</h2>
              <p className="text-gray-500 text-sm mt-1">Handpicked opportunities</p>
            </div>
            <Link to="/jobs" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium text-sm">
              View all <ArrowForwardIcon style={{ fontSize: 16 }} />
            </Link>
          </div>
          {loading ? <Loader /> : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {featured.map((job, i) => <JobCard key={job.id} job={job} index={i} />)}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>Ready to Find Your Next Role?</h2>
          <p className="text-blue-100 mb-8">Join 2 million job seekers who found their dream jobs through JobHive.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl">
              Create Free Account
            </Link>
            <Link to="/jobs" className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3.5 rounded-xl transition-all">
              Browse All Jobs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
