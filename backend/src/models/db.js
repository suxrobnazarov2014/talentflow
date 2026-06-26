const { v4: uuidv4 } = require('uuid');

// In-memory store (production would use PostgreSQL/MongoDB)
const db = {
  users: [],
  professionals: [],
  jobs: [],
  messages: [],
  conversations: [],
  payments: [],
  contracts: [],
  reviews: [],
  notifications: [],
  verifications: [],
  reports: []
};

// Seed data
const seedData = () => {
  const roles = ['Employer', 'Freelancer', 'HR', 'Developer', 'Designer', 'Lawyer', 'Doctor', 'Consultant'];
  const countries = ['USA', 'UK', 'Canada', 'Germany', 'Australia', 'Japan', 'France', 'Singapore', 'UAE', 'Netherlands'];
  const languages = ['English', 'Spanish', 'French', 'German', 'Japanese', 'Arabic', 'Mandarin', 'Portuguese'];
  const skills = {
    Developer: ['React', 'Node.js', 'Python', 'TypeScript', 'AWS', 'Docker', 'GraphQL', 'PostgreSQL'],
    Designer: ['Figma', 'UI/UX', 'Branding', 'Motion Graphics', 'Illustrator', 'Prototyping'],
    Lawyer: ['Contract Law', 'IP Law', 'Corporate Law', 'Litigation', 'Compliance', 'M&A'],
    Doctor: ['Internal Medicine', 'Surgery', 'Cardiology', 'Telemedicine', 'Pediatrics', 'Neurology'],
    Consultant: ['Strategy', 'Digital Transformation', 'Finance', 'Operations', 'Marketing', 'HR'],
    HR: ['Recruitment', 'Talent Management', 'Compensation', 'L&D', 'HRIS', 'Employee Relations'],
  };

  const names = [
    { name: 'Sarah Chen', avatar: 'SC' },
    { name: 'Marcus Rivera', avatar: 'MR' },
    { name: 'Aisha Patel', avatar: 'AP' },
    { name: 'James O\'Brien', avatar: 'JO' },
    { name: 'Yuki Tanaka', avatar: 'YT' },
    { name: 'Elena Volkov', avatar: 'EV' },
    { name: 'David Kim', avatar: 'DK' },
    { name: 'Fatima Al-Hassan', avatar: 'FA' },
    { name: 'Lucas Müller', avatar: 'LM' },
    { name: 'Priya Sharma', avatar: 'PS' },
    { name: 'Carlos Santos', avatar: 'CS' },
    { name: 'Nina Johansson', avatar: 'NJ' },
    { name: 'Ahmed Khalil', avatar: 'AK' },
    { name: 'Sophie Martin', avatar: 'SM' },
    { name: 'Raj Krishnamurthy', avatar: 'RK' },
    { name: 'Isabella Romano', avatar: 'IR' },
    { name: 'Chen Wei', avatar: 'CW' },
    { name: 'Olga Petrov', avatar: 'OP' },
    { name: 'Mohammed Al-Rashid', avatar: 'MA' },
    { name: 'Emma Thompson', avatar: 'ET' }
  ];

  const professionRoles = ['Developer', 'Designer', 'Lawyer', 'Doctor', 'Consultant', 'HR'];
  const colors = ['#3B82F6', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B', '#EF4444', '#06B6D4', '#6366F1'];

  names.forEach((person, i) => {
    const role = professionRoles[i % professionRoles.length];
    const country = countries[i % countries.length];
    const rate = Math.floor(50 + Math.random() * 300);
    const rating = (4.0 + Math.random() * 1.0).toFixed(1);
    const reviews = Math.floor(10 + Math.random() * 200);
    const roleSkills = skills[role] || skills.Consultant;
    const userSkills = roleSkills.slice(0, 3 + Math.floor(Math.random() * 3));
    const userId = uuidv4();

    const user = {
      id: userId,
      email: `${person.name.toLowerCase().replace(/[^a-z]/g, '.')}@talentflow.com`,
      passwordHash: '$2a$10$dummy.hash',
      name: person.name,
      avatar: null,
      avatarInitials: person.avatar,
      avatarColor: colors[i % colors.length],
      role,
      country,
      verified: Math.random() > 0.3,
      createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 3600000).toISOString(),
      language: languages.slice(0, 1 + Math.floor(Math.random() * 3))
    };

    const professional = {
      id: uuidv4(),
      userId,
      name: person.name,
      role,
      title: `Senior ${role}`,
      bio: `Experienced ${role} with ${5 + Math.floor(Math.random() * 15)} years of expertise. Passionate about delivering high-quality results for clients worldwide.`,
      country,
      languages: [languages[0], languages[1 + (i % (languages.length - 1))]],
      skills: userSkills,
      hourlyRate: rate,
      rating: parseFloat(rating),
      reviewCount: reviews,
      completedProjects: Math.floor(20 + Math.random() * 180),
      verified: user.verified,
      available: Math.random() > 0.2,
      avatarInitials: person.avatar,
      avatarColor: colors[i % colors.length],
      experience: [
        {
          title: `Senior ${role}`,
          company: `TechCorp ${country}`,
          duration: '2021 - Present',
          description: `Leading ${role.toLowerCase()} projects for global clients.`
        },
        {
          title: `${role}`,
          company: `StartupHub ${country}`,
          duration: '2018 - 2021',
          description: `Developed solutions for 50+ clients across industries.`
        }
      ],
      portfolio: [
        { title: 'Project Alpha', description: 'Enterprise solution', tags: userSkills.slice(0, 2) },
        { title: 'Project Beta', description: 'SaaS platform', tags: userSkills.slice(1, 3) }
      ],
      certificates: [
        { name: `${role} Certification`, issuer: 'Global Institute', year: 2022 }
      ],
      aiSummary: `${person.name} is a top-tier ${role} from ${country} with proven expertise in ${userSkills.join(', ')}. Known for delivering exceptional results within deadlines. Rated ${rating}/5 by ${reviews} clients.`,
      trustScore: Math.floor(75 + Math.random() * 25),
      responseTime: `${1 + Math.floor(Math.random() * 23)} hours`,
      successRate: Math.floor(90 + Math.random() * 10),
      createdAt: user.createdAt
    };

    db.users.push(user);
    db.professionals.push(professional);
  });

  // Add admin user
  db.users.push({
    id: uuidv4(),
    email: 'admin@talentflow.com',
    passwordHash: '$2a$10$dummy.hash',
    name: 'Admin User',
    avatar: null,
    avatarInitials: 'AD',
    avatarColor: '#3B82F6',
    role: 'Admin',
    country: 'USA',
    verified: true,
    isAdmin: true,
    createdAt: new Date().toISOString()
  });
};

seedData();

module.exports = db;
