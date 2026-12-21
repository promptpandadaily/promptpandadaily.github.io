export interface CertPath {
  id: string;
  name: string;
  issuer: string;
  cost: string;
  tracksCovered: string;
  focus: string;
  officialUrl: string;
}

export const CERTIFICATIONS: CertPath[] = [
  {
    id: 'cs50x',
    name: 'CS50x: Introduction to Computer Science',
    issuer: 'Harvard University',
    cost: 'Free CS50 Certificate',
    tracksCovered: 'Track 0 & Track 1',
    focus: 'C, memory, arrays, algorithms, Python, SQL, HTML/CSS/JS, Flask',
    officialUrl: 'https://cs50.harvard.edu/x/',
  },
  {
    id: 'cs50p',
    name: 'CS50P: Programming with Python',
    issuer: 'Harvard University',
    cost: 'Free CS50 Certificate',
    tracksCovered: 'Track 1.1',
    focus: 'Functions, exceptions, libraries, pytest, file I/O, regex, OOP',
    officialUrl: 'https://cs50.harvard.edu/python/',
  },
  {
    id: 'cs50sql',
    name: 'CS50SQL: Databases with SQL',
    issuer: 'Harvard University',
    cost: 'Free CS50 Certificate',
    tracksCovered: 'Track 1.3',
    focus: 'Querying, relating, JOINs, designing schemas, views, indexing, scaling',
    officialUrl: 'https://cs50.harvard.edu/sql/',
  },
  {
    id: 'cs50ai',
    name: 'CS50AI: Artificial Intelligence with Python',
    issuer: 'Harvard University',
    cost: 'Free CS50 Certificate',
    tracksCovered: 'Track 2 & Track 6',
    focus: 'Search, knowledge, probability, optimization, ML, neural nets, NLP',
    officialUrl: 'https://cs50.harvard.edu/ai/',
  },
  {
    id: 'cs50cyber',
    name: 'CS50 Cybersecurity',
    issuer: 'Harvard University',
    cost: 'Free CS50 Certificate',
    tracksCovered: 'Track 7',
    focus: 'Accounts, data, systems, software security, preserving privacy',
    officialUrl: 'https://cs50.harvard.edu/cybersecurity/',
  },
  {
    id: 'fcc-web',
    name: 'Responsive Web & JS Algorithms Certifications',
    issuer: 'freeCodeCamp',
    cost: '100% Free',
    tracksCovered: 'Track 1.2 & Track 3',
    focus: 'Hands-on verified HTML/CSS/JS projects with automated checks',
    officialUrl: 'https://www.freecodecamp.org/learn/',
  },
  {
    id: 'aws-aif',
    name: 'AWS Certified AI Practitioner (AIF-C01)',
    issuer: 'Amazon Web Services',
    cost: 'Paid Exam (Industry Cert)',
    tracksCovered: 'Track 4, 5, 6 & 8',
    focus: 'GenAI fundamentals, foundation models, RAG, responsible AI, security',
    officialUrl: 'https://aws.amazon.com/certification/certified-ai-practitioner/',
  },
  {
    id: 'ms-ai900',
    name: 'Microsoft Azure AI Fundamentals (AI-900)',
    issuer: 'Microsoft',
    cost: 'Paid Exam (Free Prep)',
    tracksCovered: 'Track 4 & Track 6',
    focus: 'ML workloads, vision, NLP, generative AI, responsible AI principles',
    officialUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/',
  },
  {
    id: 'gcp-ace',
    name: 'Google Associate Cloud Engineer',
    issuer: 'Google Cloud',
    cost: 'Paid Exam (Industry Cert)',
    tracksCovered: 'Track 3 & Track 8',
    focus: 'Deploying apps, IAM, VPC networking, containers, monitoring',
    officialUrl: 'https://cloud.google.com/learn/certification/cloud-engineer',
  },
  {
    id: 'sec-plus',
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    cost: 'Paid Exam (Gold Standard)',
    tracksCovered: 'Track 7',
    focus: 'Threats, vulnerabilities, architecture, operations, incident response',
    officialUrl: 'https://www.comptia.org/certifications/security',
  },
];
