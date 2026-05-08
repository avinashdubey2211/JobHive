import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useJobContext } from '../context/JobContext';
import CustomInput from '../components/ui/CustomInput';
import CustomButton from '../components/ui/CustomButton';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import WorkIcon from '@mui/icons-material/Work';
import GoogleIcon from '@mui/icons-material/Google';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const PERKS = ['Access 50,000+ job listings', 'Save jobs & apply easily', 'Get personalized recommendations', 'Free resume builder'];

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useJobContext();
  const navigate = useNavigate();

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Min 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    login({ name: form.name, email: form.email });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left - Perks */}
        <div className="hidden md:block">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
            <WorkIcon className="text-white" style={{ fontSize: 24 }} />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
            Start Your Journey<br />with <span className="text-blue-600">JobHive</span>
          </h2>
          <p className="text-gray-500 mb-8">Join millions of professionals who've found their dream jobs through us.</p>
          <div className="space-y-3">
            {PERKS.map(p => (
              <div key={p} className="flex items-center gap-3">
                <CheckCircleIcon className="text-green-500 flex-shrink-0" style={{ fontSize: 22 }} />
                <span className="text-gray-700 text-sm font-medium">{p}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Form */}
        <div>
          <div className="md:hidden text-center mb-6">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <WorkIcon className="text-white" style={{ fontSize: 24 }} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Syne, sans-serif' }}>Create Account</h1>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 animate-fade-up">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 hidden md:block" style={{ fontFamily: 'Syne, sans-serif' }}>Create Account</h2>

            <button className="w-full flex items-center justify-center gap-3 border border-gray-200 rounded-xl py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors mb-5">
              <GoogleIcon style={{ fontSize: 20, color: '#ea4335' }} /> Continue with Google
            </button>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-xs text-gray-400">or register with email</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <CustomInput label="Full Name" placeholder="Rahul Sharma" value={form.name} onChange={set('name')} error={errors.name} icon={<PersonIcon style={{ fontSize: 18 }} />} />
              <CustomInput label="Email" type="email" placeholder="rahul@example.com" value={form.email} onChange={set('email')} error={errors.email} icon={<EmailIcon style={{ fontSize: 18 }} />} />
              <CustomInput label="Password" type="password" placeholder="Min 6 characters" value={form.password} onChange={set('password')} error={errors.password} icon={<LockIcon style={{ fontSize: 18 }} />} />
              <CustomInput label="Confirm Password" type="password" placeholder="Repeat password" value={form.confirm} onChange={set('confirm')} error={errors.confirm} icon={<LockIcon style={{ fontSize: 18 }} />} />
              <CustomButton type="submit" loading={loading} className="w-full justify-center py-3">
                Create Free Account
              </CustomButton>
            </form>

            <p className="text-center text-sm text-gray-500 mt-5">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
