export const profile = {
  name: 'Aditya Singh Rathaur',
  firstName: 'Aditya',
  role: 'Full Stack Developer',
  introduction: 'I build web apps with React and Node.js. I’ve worked on machine learning at Simhatel and tested web applications for security flaws at C3iHub, IIT Kanpur.',
  about: 'I’m a computer science student at RNS Institute of Technology in Bengaluru. I like projects where I can follow a problem from the first line of backend code to the screen someone uses.',
  aboutMore: 'At C3iHub, I learned to look for weaknesses in web applications. At Simhatel, I built an interface for machine learning predictions. Both experiences shape how I build software today.',
  invitation: 'Open to opportunities',
  email: 'aaditya.rathaur@gmail.com',
  phone: '+91 87650 47369',
  github: 'https://github.com/adityasr17',
  linkedin: 'https://www.linkedin.com/in/adirathaur/',
  education: {
    institute: 'RNS Institute of Technology',
    course: 'B.Sc. in Computer Science & Engineering',
    place: 'Bengaluru, Karnataka',
    dates: 'Aug 2023 – Jun 2027',
    gpa: '8.1 / 10',
  },
}

export const projects = [
  {
    id: 'hospital',
    title: 'Hospital Appointment Booking System',
    summary: 'Real-time appointment booking with live slot updates, online payments, and role-based access.',
    details: [
      'Built booking and cancellation APIs for more than 100 concurrent users. Socket.IO keeps available slots in sync to prevent double bookings.',
      'Integrated Razorpay payments and used JWT authentication for role-based access.',
      'Improved performance by 30% by refining database queries and the MongoDB schema.',
    ],
    tools: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'Socket.IO', 'Razorpay'],
    source: 'https://github.com/adityasr17/hospital-appointment-booking',
  },
  {
    id: 'finsaathi',
    title: 'FinSaathi',
    summary: 'A platform that helps gig workers track expenses, see spending forecasts, and connect with financial advisors.',
    details: [
      'Worked in a two-person team to build a financial advisory platform for gig workers.',
      'Used Fastify and PostgreSQL to build APIs with role-based access to financial data.',
      'Connected a Python machine learning service to a responsive TypeScript interface for expense tracking and forecasts.',
    ],
    tools: ['TypeScript', 'Python', 'PostgreSQL', 'Node.js', 'Fastify', 'JavaScript'],
    source: 'https://github.com/adityasr17/Finsaathi',
  },
  {
    id: 'maintenance',
    title: 'Intelligent Predictive Maintenance System',
    summary: 'A dashboard that turns vibration data into real-time bearing fault predictions and downloadable reports.',
    details: [
      'Filtered and normalized vibration signals and used fast Fourier transforms to extract more than 13 features.',
      'Trained a random forest classifier to identify bearing faults.',
      'Built a FastAPI service for predictions and automated PDF reports, with React and Chart.js for visual monitoring.',
    ],
    tools: ['Python', 'FastAPI', 'Scikit-learn', 'React', 'Chart.js', 'SciPy'],
    source: 'https://github.com/adityasr17/vibration-fault-detection',
  },
]

export type Project = (typeof projects)[number]

export const experience = [
  {
    role: 'Full Stack & AI/ML Intern',
    company: 'Simhatel Tech Pvt. Ltd.',
    location: 'Bengaluru, Karnataka',
    dates: 'Jul 2026 – Oct 2026',
    details: [
      'Built a React interface and Node.js/Express APIs so users could submit data and get predictions from a trained model.',
      'Prepared datasets, engineered features, and compared neural network architectures by tuning parameters and evaluating model performance.',
    ],
    tools: ['React', 'Node.js', 'Express', 'Python', 'Deep learning'],
  },
  {
    role: 'VAPT Intern',
    company: 'C3iHub, IIT Kanpur',
    location: 'Kanpur, Uttar Pradesh',
    dates: 'Jul 2025 – Sep 2025',
    details: [
      'Identified and analyzed more than 10 vulnerabilities across OWASP Top 10 categories while testing web applications and networks.',
      'Prioritized findings by risk and documented practical fixes for each issue in security reports.',
    ],
    tools: ['Linux', 'Burp Suite', 'Nmap', 'Metasploit', 'Wireshark'],
  },
]

export const skills = [
  { group: 'Languages', list: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript'] },
  { group: 'Web development', list: ['React', 'Node.js', 'Express', 'Django', 'FastAPI', 'Fastify', 'Socket.IO'] },
  { group: 'Data & machine learning', list: ['MongoDB', 'PostgreSQL', 'MySQL', 'Scikit-learn', 'SciPy', 'Power BI', 'Deep learning'] },
  { group: 'Security & tools', list: ['Git', 'Linux', 'Postman', 'Burp Suite', 'Nmap', 'Metasploit', 'Wireshark'] },
  { group: 'Computer science', list: ['Data structures & algorithms', 'Object-oriented programming', 'Operating systems', 'Computer networks'] },
]

export const certifications = [
  {
    issuer: 'Google', title: 'Cybersecurity Professional Certificate', platform: 'Coursera',
    url: 'https://www.coursera.org/account/accomplishments/professional-cert/F9KQRQ87ZCY1',
  },
  {
    issuer: 'Meta', title: 'Backend Developer Certificate', platform: 'Coursera',
    url: 'https://www.coursera.org/account/accomplishments/professional-cert/D8NIMFL3IH4X',
  },
  {
    issuer: 'Cisco', title: 'Python Essentials 1 & 2', platform: 'Cisco Networking Academy',
    url: 'https://www.netacad.com/courses/python-essentials-2',
  },
  {
    issuer: 'IBM', title: 'Cybersecurity Analyst Professional Certificate', platform: 'Coursera',
    url: 'https://www.coursera.org/account/accomplishments/professional-cert/U8IWG3K9VSRJ',
  },
]
