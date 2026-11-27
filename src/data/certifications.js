import aiPython from '../assets/certificates/Student-Learning-Portal-cer.pdf';
import gitCert from '../assets/certificates/Git-Certificate.pdf';
import htmlCert from '../assets/certificates/HTML-cer.jpeg';
import redHatCert from '../assets/certificates/RedHat-cer.pdf';
import webDevCert from '../assets/certificates/cer1.jpg';
import advancedProg from '../assets/certificates/cer2.pdf';

export const certificationsData = [
  {
    id: 1,
    name: "AI Pro Full Stack Python",
    issuer: "Student Learning Portal",
    credentialId: "AI-PYTHON-2024-001",
    issueDate: "2024-07-15",
    verifyUrl: "https://www.python.org/",
    image: aiPython,
    fileType: "pdf",
    badge: "AI & Machine Learning"
  },
  {
    id: 2,
    name: "Git Version Control",
    issuer: "Git",
    credentialId: "GIT-2024-001",
    issueDate: "2024-01-15",
    verifyUrl: "https://git-scm.com/",
    image: gitCert,
    fileType: "pdf",
    badge: "Version Control"
  },
  {
    id: 3,
    name: "HTML & CSS Mastery",
    issuer: "W3C",
    credentialId: "HTML-2024-002",
    issueDate: "2024-02-20",
    verifyUrl: "https://www.w3.org/",
    image: htmlCert,
    fileType: "image",
    badge: "Web Development"
  },
  {
    id: 4,
    name: "Red Hat Certified Engineer",
    issuer: "Red Hat",
    credentialId: "RHCE-2024-003",
    issueDate: "2024-03-10",
    verifyUrl: "https://www.redhat.com/",
    image: redHatCert,
    fileType: "pdf",
    badge: "Linux Administration"
  },
  {
    id: 5,
    name: "Web Development Certificate",
    issuer: "CodeAcademy",
    credentialId: "WD-2024-005",
    issueDate: "2024-05-15",
    verifyUrl: "https://www.codeacademy.com/",
    image: webDevCert,
    fileType: "image",
    badge: "Full Stack"
  },
  {
    id: 6,
    name: "Advanced Programming",
    issuer: "TechSkills",
    credentialId: "AP-2024-006",
    issueDate: "2024-06-20",
    verifyUrl: "https://www.techskills.com/",
    image: advancedProg,
    fileType: "pdf",
    badge: "Programming"
  }
];
