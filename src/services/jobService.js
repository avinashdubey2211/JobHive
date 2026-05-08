// Mock data for demo
const MOCK_JOBS = [
  { id: '1', title: 'Senior React Developer', company: 'TechCorp India', logo: 'TC', location: 'Bangalore, Karnataka', type: 'Full-time', category: 'Engineering', salaryMin: 1800000, salaryMax: 2800000, experience: '3-5 years', skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'], description: 'We are looking for an experienced React Developer to join our growing team. You will work on cutting-edge products used by millions of users across India.', postedAt: new Date(Date.now() - 2*86400000).toISOString(), featured: true, remote: false, applicants: 47 },
  { id: '2', title: 'UI/UX Designer', company: 'DesignStudio', logo: 'DS', location: 'Mumbai, Maharashtra', type: 'Full-time', category: 'Design', salaryMin: 800000, salaryMax: 1400000, experience: '2-4 years', skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'], description: 'Join our creative team to design beautiful user experiences for our enterprise clients. You will be responsible for end-to-end design from research to implementation.', postedAt: new Date(Date.now() - 1*86400000).toISOString(), featured: true, remote: true, applicants: 23 },
  { id: '3', title: 'Data Scientist', company: 'DataMinds', logo: 'DM', location: 'Hyderabad, Telangana', type: 'Full-time', category: 'Data & AI', salaryMin: 1500000, salaryMax: 2500000, experience: '2-5 years', skills: ['Python', 'ML', 'TensorFlow', 'SQL', 'Statistics'], description: 'Be part of our AI team building next-generation machine learning models for fintech applications.', postedAt: new Date(Date.now() - 3*86400000).toISOString(), featured: false, remote: false, applicants: 61 },
  { id: '4', title: 'DevOps Engineer', company: 'CloudBase', logo: 'CB', location: 'Pune, Maharashtra', type: 'Contract', category: 'DevOps', salaryMin: 1200000, salaryMax: 1900000, experience: '3-6 years', skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform', 'CI/CD'], description: 'Help us scale our cloud infrastructure and build reliable deployment pipelines for hundreds of microservices.', postedAt: new Date(Date.now() - 5*86400000).toISOString(), featured: false, remote: true, applicants: 18 },
  { id: '5', title: 'Product Manager', company: 'StartupX', logo: 'SX', location: 'Delhi, NCR', type: 'Full-time', category: 'Product', salaryMin: 2000000, salaryMax: 3500000, experience: '4-7 years', skills: ['Roadmapping', 'Analytics', 'Agile', 'Leadership', 'SQL'], description: 'Drive product strategy and execution for our consumer fintech app with 5M+ users.', postedAt: new Date().toISOString(), featured: true, remote: false, applicants: 89 },
  { id: '6', title: 'Frontend Intern', company: 'WebWorks', logo: 'WW', location: 'Chennai, Tamil Nadu', type: 'Internship', category: 'Engineering', salaryMin: 25000, salaryMax: 35000, experience: '0-1 year', skills: ['HTML', 'CSS', 'JavaScript', 'React'], description: 'A great opportunity for fresh graduates to kickstart their frontend development career with mentorship from senior engineers.', postedAt: new Date(Date.now() - 7*86400000).toISOString(), featured: false, remote: true, applicants: 134 },
  { id: '7', title: 'Backend Engineer (Java)', company: 'FinServe', logo: 'FS', location: 'Bangalore, Karnataka', type: 'Full-time', category: 'Engineering', salaryMin: 2000000, salaryMax: 3000000, experience: '4-8 years', skills: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL', 'Kafka'], description: 'Build highly scalable payment processing systems handling millions of transactions daily.', postedAt: new Date(Date.now() - 4*86400000).toISOString(), featured: false, remote: false, applicants: 29 },
  { id: '8', title: 'Mobile Developer (Flutter)', company: 'AppNation', logo: 'AN', location: 'Remote', type: 'Remote', category: 'Engineering', salaryMin: 1200000, salaryMax: 2000000, experience: '2-4 years', skills: ['Flutter', 'Dart', 'Firebase', 'REST APIs'], description: 'Build cross-platform mobile experiences for our growing portfolio of consumer apps.', postedAt: new Date(Date.now() - 2*86400000).toISOString(), featured: false, remote: true, applicants: 41 },
  { id: '9', title: 'Content Writer', company: 'MediaHub', logo: 'MH', location: 'Mumbai, Maharashtra', type: 'Part-time', category: 'Marketing', salaryMin: 300000, salaryMax: 600000, experience: '1-3 years', skills: ['Content Writing', 'SEO', 'WordPress', 'Research'], description: 'Create engaging content for our tech blog and social media channels.', postedAt: new Date(Date.now() - 10*86400000).toISOString(), featured: false, remote: true, applicants: 76 },
  { id: '10', title: 'Security Engineer', company: 'CyberShield', logo: 'CS', location: 'Gurgaon, Haryana', type: 'Full-time', category: 'Security', salaryMin: 2500000, salaryMax: 4000000, experience: '5-8 years', skills: ['Penetration Testing', 'SIEM', 'Cloud Security', 'CISSP'], description: 'Protect our infrastructure and client systems from evolving cyber threats.', postedAt: new Date(Date.now() - 6*86400000).toISOString(), featured: true, remote: false, applicants: 12 },
];

export const getJobs = async (filters = {}) => {
  await new Promise(r => setTimeout(r, 400));
  let jobs = [...MOCK_JOBS];
  if (filters.search) {
    const q = filters.search.toLowerCase();
    jobs = jobs.filter(j => j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.skills.some(s => s.toLowerCase().includes(q)));
  }
  if (filters.type) jobs = jobs.filter(j => j.type === filters.type);
  if (filters.category) jobs = jobs.filter(j => j.category === filters.category);
  if (filters.location) jobs = jobs.filter(j => j.location.toLowerCase().includes(filters.location.toLowerCase()));
  if (filters.remote) jobs = jobs.filter(j => j.remote);
  return { jobs, total: jobs.length };
};

export const getJobById = async (id) => {
  await new Promise(r => setTimeout(r, 300));
  return MOCK_JOBS.find(j => j.id === id) || null;
};

export const getCategories = () => [...new Set(MOCK_JOBS.map(j => j.category))];
export const getJobTypes = () => [...new Set(MOCK_JOBS.map(j => j.type))];
export const getFeaturedJobs = async () => { const {jobs} = await getJobs(); return jobs.filter(j => j.featured); };
