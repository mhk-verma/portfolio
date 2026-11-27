// Regular Certificates
export const certificatesData = [
  {
    id: 1,
    title: 'Front-End React JS Course',
    issuer: 'Megabyte Solutions',
    date: '2024-25',
    description: 'Proudly present to MS Mahakarma successfully completed front-end ReactJS course',
    image: '/images/certificates/react-completion.jpg', // To be provided
    category: 'Frontend',
    color: '#CE4DDB',
    isFeatured: true
  },
  {
    id: 2,
    title: 'Introduction to HTML',
    issuer: 'Infosys',
    date: 'December 2025',
    description: 'Fundamental web development with HTML5 and modern standards',
    image: '/images/certificates/infosys-html.jpg', // To be provided
    category: 'Frontend',
    color: '#CE4DDB'
  },
  {
    id: 3,
    title: 'Git Certification',
    issuer: 'Git Professional',
    date: '2024',
    description: 'Mastering version control with Git and GitHub workflows',
    pdf: '/images/certificates/Git-Certificate.pdf',
    category: 'Tools',
    color: '#A59ADB'
  },
  {
    id: 4,
    title: 'Red Hat Certification',
    issuer: 'Red Hat',
    date: '2024',
    description: 'Linux system administration and container technologies',
    pdf: '/images/certificates/RedHat-cer.pdf',
    category: 'Backend',
    color: '#8B0000'
  }
];

// Appreciation Certificates (separate section)
export const appreciationCertificates = [
  {
    id: 101,
    title: 'Appreciation Certificate',
    issuer: 'DevTown',
    date: '2024',
    description: 'Recognition for outstanding performance and dedication',
    pdf: '/images/certificates/cer2.pdf',
    color: '#FFD700'
  }
];

// AI Pro Certificate (dedicated box)
export const aiProCertificate = {
  id: 201,
  title: 'AI Pro Python Full Stack Development',
  issuer: 'Student Learning Portal',
  date: '2025',
  description: 'Comprehensive full-stack development with Python and AI integration',
  pdf: '/images/certificates/Student Learning Portal cer.pdf',
  color: '#8B0000',
  isDedicated: true
};
