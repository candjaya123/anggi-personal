export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string[];
  type: 'work' | 'research' | 'teaching';
}

export interface Achievement {
  title: string;
  organization: string;
  year: string;
  description: string;
  icon: string;
}

export interface CaseStudy {
  title: string;
  client: string;
  period: string;
  description: string;
  outcomes: string[];
  technologies: string[];
}

export interface PersonalInfo {
  name: string;
  title: string;
  headline: string;
  subheadline: string;
  email: string;
  linkedin: string;
  instagram: string;
  education: {
    degree: string;
    university: string;
    gpa: string;
    period: string;
  };
}

export const personalInfo: PersonalInfo = {
  name: 'Anggraeni Tirta S.',
  // Mengubah ke "Accounting Graduate" untuk menunjukkan kejujuran posisi saat ini (Fresh Grad)
  title: 'Accounting Graduate | Cost Analysis & Research Enthusiast',
  
  // Headline yang lebih fokus pada pertumbuhan dan kolaborasi
  headline: 'Turning Data into Financial Insights',
  
  // Subheadline yang lebih humble: menggunakan kata "dedicated" dan "learning" 
  // daripada mengklaim sudah "transforming" secara masif.
  subheadline: 'Dedicated to providing precise analysis and supporting strategic decision-making through a detail-oriented approach.',
  
  email: 'anggraenitirtasari01@gmail.com',
  linkedin: 'https://linkedin.com/in/anggraenitirtasari',
  instagram: 'https://instagram.com/anggitsari07',
  
  education: {
    degree: 'Bachelor of Accounting',
    university: 'Universitas Airlangga',
    gpa: '3.48/4.00',
    period: 'Graduated 2023' // Menggunakan kata "Graduated" terasa lebih tuntas
  }
};

export const skills: Skill[] = [
  {
    category: 'Technical Skills',
    items: [
      'Accurate Accounting Software',
      'Microsoft Excel (Advanced)',
      'IFS Applications',
      'Financial Modeling',
      'Data Analysis',
      'ERP Systems'
    ]
  },
  {
    category: 'Academic Excellence',
    items: [
      'Financial Reporting & Analysis',
      'Cost Accounting & Control',
      'Management Accounting',
      'Auditing Standards',
      'Research Methodology',
      'Academic Writing'
    ]
  },
  {
    category: 'Creative & Soft Skills',
    items: [
      'Canva Design',
      'Public Speaking',
      'Team Leadership',
      'Business Plan Development',
      'Problem Solving',
      'Cross-functional Collaboration'
    ]
  }
];

export const experiences: Experience[] = [
  {
    title: 'Cost Accounting Intern',
    company: 'PT Jembatan Nusantara',
    period: 'Aug 2023 - Nov 2023',
    description: [
      'Performed detailed cost analysis for infrastructure projects',
      'Developed cost control mechanisms and reporting systems',
      'Collaborated with project managers to optimize budget allocation',
      'Prepared monthly financial reports and variance analysis'
    ],
    type: 'work'
  },
  {
    title: 'Cost Accounting Intern',
    company: 'PT PAL Indonesia (Persero)',
    period: 'Feb 2023 - Jun 2023',
    description: [
      'Assisted in cost calculation for shipbuilding projects',
      'Analyzed production costs and material usage efficiency',
      'Supported financial planning and budgeting activities',
      'Maintained cost accounting records using IFS system'
    ],
    type: 'work'
  },
  {
    title: 'Research Assistant',
    company: 'LPPAPSI - Universitas Airlangga',
    period: '2022 - 2023',
    description: [
      'Conducted academic research in accounting and finance',
      'Analyzed financial data for research publications',
      'Collaborated with faculty on research projects',
      'Contributed to academic papers and presentations'
    ],
    type: 'research'
  },
  {
    title: 'Teaching Assistant',
    company: 'Accounting Department, Universitas Airlangga',
    period: '2021 - 2023',
    description: [
      'Assisted professors in teaching undergraduate courses',
      'Conducted tutorial sessions for financial accounting',
      'Evaluated student assignments and examinations',
      'Mentored students in academic and career development'
    ],
    type: 'teaching'
  }
];

export const achievements: Achievement[] = [
  {
    title: 'Funding Awardee P2MW',
    organization: 'Ministry of Education, Culture, Research, and Technology',
    year: '2022',
    description: 'Received prestigious government funding for innovative business plan focusing on sustainable financial solutions.',
    icon: 'trophy'
  },
  {
    title: '2nd Place - HACKAFARM',
    organization: 'National Agricultural Business Competition',
    year: '2022',
    description: 'Developed comprehensive business model for agricultural technology startup with focus on financial sustainability.',
    icon: 'award'
  },
  {
    title: 'Top 50 Finalist',
    organization: 'Mandiri Young Entrepreneur Program',
    year: '2021',
    description: 'Selected among top 50 finalists nationwide for entrepreneurial excellence and innovative business planning.',
    icon: 'star'
  },
  {
    title: 'Academic Excellence',
    organization: 'Universitas Airlangga',
    year: '2019 - 2023',
    description: 'Maintained strong academic performance with 3.48 GPA while actively participating in research and competitions.',
    icon: 'graduation-cap'
  }
];

export const caseStudy: CaseStudy = {
  title: 'Cost Analysis Guidebook Development',
  client: 'PT Kaltim Medika Utama',
  period: 'Jan 2024 - Mar 2024',
  description: 'Designed and implemented a comprehensive cost analysis guidebook tailored for healthcare operations, enabling the organization to streamline their financial processes and improve cost control mechanisms.',
  outcomes: [
    'Reduced cost tracking time by 40% through standardized procedures',
    'Improved budget accuracy by 35% with enhanced forecasting methods',
    'Implemented scalable framework adaptable to various departments',
    'Trained 25+ staff members on new cost analysis methodologies'
  ],
  technologies: [
    'Microsoft Excel',
    'Cost Accounting Principles',
    'Process Documentation',
    'Financial Analysis'
  ]
};
