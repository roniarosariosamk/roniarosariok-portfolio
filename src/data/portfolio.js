// All personal content lives here. Edit this file, not the components.
export const profile = {
  name: 'Ronia Rosario K',
  title: 'AI/ML Engineer & Python Developer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'roniarosario1606@gmail.com', // shown in Contact and the footer; clear it to hide the email links
  github: 'https://github.com/roniarosariosamk',
  linkedin: 'https://www.linkedin.com/in/ronia-rosario-sam-k-13493a290',
  resume: '/resume.pdf',
  photo: '/profile.jpg',
  photoAlt: 'Portrait of Ronia Rosario K in a navy blazer and white shirt',
  intro: 'I’m a final-year Artificial Intelligence and Data Science student in Chennai who builds machine learning models and the Python applications around them.',
  facts: [
    ['Studying', 'B.Tech, Artificial Intelligence and Data Science, 2027'],
    ['Based in', 'Chennai, Tamil Nadu, India'],
    ['Recently', 'Machine Learning Intern at Tech Vedhu'],
  ],
}

export const about = {
  lead: 'I like turning data into something a person can use: a score a recruiter can act on, or a prediction that explains itself.',
  paragraphs: [
    'I’m pursuing a B.Tech in Artificial Intelligence and Data Science. My hands-on work covers machine learning pipelines, data preprocessing, model evaluation and full-stack AI applications, built with Python, scikit-learn, FastAPI and React.',
    'I value continuous learning, clear communication and working through problems with others. I’m looking for an entry-level role in machine learning engineering or data-focused work where I can contribute and grow.',
  ],
  focus: ['Machine learning', 'Data analysis', 'Python development', 'Full-stack AI applications'],
  education: {
    degree: 'B.Tech, Artificial Intelligence and Data Science',
    lines: [
      'Dhaanish Chennai College of Engineering, Chennai. Expected graduation 2027. CGPA 8.6/10. Ranked among the top 3 students of the cohort in Semester 3.',
      'Class XII, St. Joseph’s Matriculation and Higher Secondary School, 2023 (75%).',
    ],
  },
}

export const featured = {
  tag: 'Featured · AI web application',
  title: 'AI Resume Screening Pro',
  summary: 'An end-to-end recruitment platform where recruiters upload resumes, compare candidates against a job description and review ranked matches. Deployed on Render (backend) and Vercel (frontend).',
  points: [
    'FastAPI REST APIs for upload, matching and recruiter login',
    'Keyword-based matching that scores and ranks candidates',
    'React frontend with PostgreSQL recruiter accounts',
    'Tested across 100+ runs on 4 sample resume sets',
  ],
  links: [
    ['Open live demo', 'https://ai-resume-screening-pro-7ya1.vercel.app/', true],
    ['GitHub', 'https://github.com/roniarosariosamk/AI-Resume-Screening-Pro'],
    ['API docs', 'https://ai-resume-screening-pro-11.onrender.com/docs'],
  ],
}

export const projects = [
  {
    tag: 'Deep learning · Audio AI',
    title: 'Speech Emotion Recognition',
    summary: 'A speech emotion recognition system on RAVDESS using MFCC features and a compact CNN-BiLSTM-Attention model (79,080 parameters). An actor-independent split (16 train, 4 validation, 4 test actors) tests it on unseen speakers. It reached a test Macro F1 of 0.53 and 56.7% accuracy, ahead of an SVM baseline at 0.45.',
    links: [
      ['Live demo', 'https://speech-emotion-recognition-6aesr66q4andw3frbmtwa5.streamlit.app/'],
      ['GitHub repository', 'https://github.com/roniarosariosamk/Speech-Emotion-Recognition'],
      ['API docs', 'https://speech-emotion-recognition-api-ynao.onrender.com/docs'],
    ],
  },
  {
    tag: 'Machine learning · Regression',
    title: 'House Price Prediction',
    summary: 'A regression project on Washington State property sales. I cleaned 4,460 of 4,600 records and compared Linear Regression, Random Forest and KNN on a 30% held-out test set. Linear Regression reached R² 0.78 with an MAE of about 87K.',
    links: [
      ['GitHub repository', 'https://github.com/roniarosariosamk/House-Price-Prediction'],
      ['Live app', 'https://house-price-prediction-7cbjw6rzp3htsqdgqtrgbc.streamlit.app/'], // VERIFY spelling
    ],
  },
]

export const skills = [
  ['Programming', 'Python, SQL, HTML, CSS'],
  ['AI & machine learning', 'Pandas, NumPy, scikit-learn, data preprocessing, feature engineering, regression, model evaluation, MFCC audio features'],
  ['Web & databases', 'FastAPI, Flask, REST APIs, Swagger, Postman, React.js, Streamlit, PostgreSQL, MongoDB basics'],
  ['Analytics & visualisation', 'Power BI, Excel, Matplotlib, Seaborn'],
  ['Development tools', 'Git, GitHub, Google Colab, Jupyter Notebook, VS Code, Linux, Render, Vercel, Oracle Cloud Infrastructure (foundations)'],
]

export const experience = [
  { when: ['Aug 2026 – Nov 2026', 'Remote · Completed'], role: 'Machine Learning Intern', org: 'Tech Vedhu',
    text: 'Completed an individual major project on speech emotion recognition, covering preprocessing, feature engineering, model training and F1-score evaluation.',
    cert: { src: '/certificates/techvedhu.jpg', alt: 'Tech Vedhu certificate of course completion in Machine Learning, 06-08-2026 to 07-09-2026', caption: 'Machine Learning course completion · 06 Aug – 07 Sep 2026 · Certificate ID TV8765881602' } },
  { when: ['30 Jun 2025 – 27 Jul 2025'], role: 'UI/UX Design Intern', org: 'InternPe',
    text: 'Designed an e-commerce product showcase interface and an email newsletter for The-CarryAll in Figma, plus a mobile app login screen.',
    cert: { src: '/certificates/internpe.jpg', alt: 'InternPe internship completion certificate, UI/UX intern, 30 June to 27 July 2025', caption: 'Internship completion certificate · UI/UX · Certificate ID IPI#59673' },
    gallery: [
      { src: '/work/the-carryall-newsletter.jpg', alt: 'Email newsletter design for The-CarryAll: a New Classic Collection hero, 50 percent off and Elite Savings tiles on a dark green background', caption: 'Email newsletter for The-CarryAll' },
      { src: '/work/spydbatx-store.jpg', alt: 'E-commerce interface for Spydbatx: a purple storefront with a side menu, search bar, banner and a grid of headphones, earbuds and smartwatches', caption: 'E-commerce product showcase interface', fit: true },
      { src: '/work/hot-and-spisy-login.jpg', alt: 'Mobile app login screen for Hot and Spisy over a fried chicken photograph, with a red Login button', caption: 'Mobile app login screen' },
    ] },
  { when: ['22 Jan 2025 – 28 Jan 2025', 'Chennai, Tamil Nadu'], role: 'Internship Trainee', org: 'NSIC Technical Services Centre',
    text: 'One-week internship training in Data Science and Data Analytics at NSIC, a Government of India enterprise.',
    cert: { src: '/certificates/nsic.jpg', alt: 'NSIC Technical Services Centre certificate for internship training on Data Science and Data Analytics', caption: 'Internship training on Data Science and Data Analytics · 22.01.2025 – 28.01.2025 (one week)' } },
]

export const certifications = [
  ['Big Data Computing', 'NPTEL, IIT Kanpur. Elite, 76%. Aug–Oct 2025.', { src: '/certificates/nptel.jpg', alt: 'NPTEL Elite certificate for Big Data Computing from IIT Kanpur, consolidated score 76 percent' }],
  ['Oracle Cloud Infrastructure Foundations Associate', 'Oracle University. 15 May 2025.', { src: '/certificates/oracle.jpg', alt: 'Oracle Certified Foundations Associate certificate for Oracle Cloud Infrastructure 2025, dated 15 May 2025', caption: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate · 15 May 2025' }],
  ['Generative AI for All', 'Infosys Springboard. 25 Jun 2025.', { src: '/certificates/infosys.jpg', alt: 'Infosys Springboard course completion certificate for Generative AI for All, 25 June 2025', caption: 'Course completion certificate · 25 Jun 2025' }],
  ['MongoDB Basics for Students', 'MongoDB. 20 Aug 2025.', { src: '/certificates/mongodb.jpg', alt: 'MongoDB proof of completion certificate for MongoDB Basics for Students, 20 August 2025', caption: 'Proof of completion · 20 Aug 2025', href: 'https://www.credly.com/badges/5ddcca28-44a0-44a6-b912-6775df262642' }],
  ['Claude Platform 101', 'Claude Academy. 5 Oct 2026.', { src: '/certificates/claude-academy.jpg', alt: 'Claude Academy course completion badge for Claude Platform 101, issued 5 October 2026', caption: 'Course completion badge · issued 5 Oct 2026' }],
]

// Added to follow the reference portfolio's structure. All items come from the resume.
export const marquee = ['Python', 'SQL', 'scikit-learn', 'Pandas', 'NumPy', 'FastAPI', 'React.js', 'PostgreSQL', 'Streamlit', 'Git & GitHub', 'Linux', 'Power BI']
export const strengths = ['Adaptability', 'Team collaboration', 'Problem solving', 'Quick learning', 'Communication', 'Attention to detail']
export const interests = ['Machine Learning Engineer', 'Data Analyst']
export const metrics = {
  'AI Resume Screening Pro': [['100+', 'test runs'], ['4', 'sample resume sets']],
  'Speech Emotion Recognition': [['0.53', 'Macro F1'], ['56.7%', 'accuracy'], ['0.45', 'SVM baseline F1']],
  'House Price Prediction': [['0.78', 'R² score'], ['~87K', 'MAE'], ['4,460', 'cleaned records']],
}
