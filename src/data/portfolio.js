import illustrationImg from '../assets/images/illustration.png';
import lokImg from '../assets/images/lok.jpeg';
import academicImg from '../assets/images/academic.png';
import labImg from '../assets/images/lab.png';
import activityImg from '../assets/images/activity.JPG';
import workshopImg from '../assets/images/workshop.png';
import judoCroppedImg from '../assets/images/judo_cropped.png';
import judoFullImg from '../assets/images/judo1.png';
import medalImg from '../assets/images/medal.png';
import melzoImg from '../assets/images/melzo.png';
import esjayitImg from '../assets/images/esjayit.png';
import careerImg from '../assets/images/career.png';
import gitaImg from '../assets/images/gita.png';
import judocImg from '../assets/images/judoc.png';
import judoc2Img from '../assets/images/judoc2.png';
import judoc3Img from '../assets/images/judoc3.png';
import sumitomoImg from '../assets/images/sumitomo.png';
import yogaImg from '../assets/images/yoga.png';
import throwImg from '../assets/images/throw.png';

const skytouchCertPath = '/assets/certificates/skytouch-certificate.jpg';

export const portfolioData = {
  meta: {
    title: 'Harshita Kava — Student Portfolio',
    description: 'Harshita Kava | Full Stack Developer & AI Video Creator Personal Portfolio',
    logoText: 'HK',
    ownerName: 'Harshita Kava',
    copyright: '© 2026 Harshita Kava. All rights reserved. Crafted with care & code.',
  },

  socials: {
    linkedin: {
      id: 'linkedin',
      label: 'LinkedIn',
      display: 'linkedin.com/in/harshita-kava-a27b54381',
      href: 'https://www.linkedin.com/in/harshita-kava-a27b54381/',
    },
    github: {
      id: 'github',
      label: 'GitHub',
      display: 'github.com/kavaharshita8-bit',
      href: 'https://github.com/kavaharshita8-bit',
    },
  },

  navLinks: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'internship', label: 'Internship', href: '#internship' },
    { id: 'university-life', label: 'Life at Lokbharati', href: '#university-life' },
    { id: 'achievements', label: 'Achievements', href: '#achievements' },
    { id: 'certificates', label: 'Certificates', href: '#certificates' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  hero: {
    greeting: "Hi, I'm",
    name: 'Harshita Kava',
    role: 'IT STUDENT',
    roles: [
      'IT STUDENT',
      'Full Stack Developer',
      'Web Developer',
      'AI Video Creator',
      'Creative Designer',
    ],
    subtitle: 'B.Voc IT Student · Full Stack Developer Intern · AI Video Creator',
    illustration: {
      src: illustrationImg,
      alt: 'Harshita Kava Illustration',
    },
    techIcons: [
      { id: 'react', name: 'React', color: '#00d8ff' },
      { id: 'javascript', name: 'JavaScript', color: '#f7df1e' },
      { id: 'mongodb', name: 'MongoDB', color: '#10b981' },
      { id: 'tailwind', name: 'Tailwind CSS', color: '#38bdf8' },
    ],
    floating3DIcons: [
      { id: 'react', label: 'React', color: '#00d8ff', position: [-2.8, 1.35, 0.4] },
      { id: 'js', label: 'JavaScript', color: '#f59e0b', position: [2.75, 1.25, 0.3] },
      { id: 'python', label: 'Python', color: '#38bdf8', position: [-2.95, -0.5, -0.35] },
      { id: 'html', label: 'HTML5', color: '#e34f26', position: [2.9, -0.45, -0.25] },
      { id: 'css', label: 'CSS3', color: '#3b82f6', position: [-1.85, -1.7, 0.55] },
      { id: 'mysql', label: 'MySQL', color: '#0ea5e9', position: [1.95, -1.65, 0.55] },
    ],
    codeSnippets: [
      {
        id: 'developer',
        filename: 'developer.js',
        code: `const developer = {\n    passion: "building solutions",\n    focus: "clean code",\n    goal: "impactful products"\n};`,
      },
      {
        id: 'process',
        filename: 'process.js',
        code: `function create() {\n    let ideas = true;\n\n    while (ideas) {\n        code();\n        learn();\n        improve();\n    }\n}`,
      },
      {
        id: 'success',
        filename: 'success.js',
        code: `const success =\n    hardWork + consistency;\n\nconsole.log(success);`,
      },
      {
        id: 'badge',
        filename: null,
        code: '</>',
      },
    ],
  },

  about: {
    sectionTitle: 'About Me',
    whoIAmTitle: 'Who I Am',
    bio: 'I am Harshita Kava, a passionate Computer Engineering student and aspiring Full Stack Developer who loves turning ideas into interactive digital experiences. I enjoy building user-friendly websites, exploring new technologies, and continuously improving my skills through projects, certifications, and hands-on learning. Beyond coding, I value discipline, teamwork, and personal growth gained through sports and extracurricular activities. My goal is to create meaningful solutions that make a positive impact through technology.',
    ctaLabel: 'Get In Touch',
    ctaHref: '#contact',
    personalInfoTitle: 'Personal Info',
    personalInfo: [
      { label: 'Name', value: 'Harshita Kava' },
      { label: 'Role', value: 'Full Stack Developer' },
      { label: 'Email', value: 'kavaharshita8@gmail.com' },
      { label: 'Location', value: 'Bhavnagar, Gujarat, India' },
      {
        label: 'Passions',
        value: 'Driven by coding, inspired by new technologies, strengthened by sports, and committed to lifelong learning.',
      },
    ],
  },

  skills: {
    badge: 'Tech Universe',
    title: 'Technologies I',
    titleHighlight: 'Work With',
    subtitle: 'A battle-tested constellation of tools powering every interactive experience I build.',
    categories: [
      {
        id: 'programming-development',
        title: 'Programming & Development',
        subtitle: 'Frontend interfaces, interactive logic, and core programming foundations',
        accent: '#0284c7',
        items: [
          { id: 'python', name: 'Python', color: '#0284c7', note: 'Core language & automation' },
          { id: 'html', name: 'HTML5', color: '#e34f26', note: 'Semantic web markup' },
          { id: 'css', name: 'CSS3', color: '#2965f1', note: 'Responsive layouts & animations' },
          { id: 'javascript', name: 'JavaScript', color: '#eab308', note: 'Interactive web logic' },
          { id: 'react', name: 'React.js', color: '#06b6d4', note: 'Component-driven UI' },
          { id: 'nextjs', name: 'Next.js', color: '#1e293b', note: 'Modern React web apps' },
          { id: 'tailwind', name: 'Tailwind CSS', color: '#0ea5e9', note: 'Utility-first styling' },
          { id: 'cpp', name: 'C++', color: '#2563eb', note: 'Algorithms & problem solving' },
          { id: 'oops', name: 'OOPs Concepts', color: '#7c3aed', note: 'Object-oriented architecture' },
        ],
      },
      {
        id: 'backend-database',
        title: 'Backend & Database',
        subtitle: 'Data modeling, structured queries, and API integrations',
        accent: '#7c3aed',
        items: [
          { id: 'mysql', name: 'MySQL', color: '#0284c7', note: 'Relational database design' },
          { id: 'mongodb', name: 'MongoDB', color: '#10b981', note: 'NoSQL document store' },
          { id: 'restapi', name: 'REST APIs', color: '#db2777', note: 'Structured API integration' },
        ],
      },
      {
        id: 'ai-creative',
        title: 'AI & Creative Skills',
        subtitle: 'AI-assisted media workflows, storytelling, and visual design',
        accent: '#db2777',
        items: [
          { id: 'ai-video', name: 'AI Video Generation', color: '#db2777', note: 'Generative AI video workflows' },
          { id: 'video-editing', name: 'Video Editing', color: '#d97706', note: 'Storytelling & visual cuts' },
          { id: 'prompt-engineering', name: 'Prompt Engineering', color: '#7c3aed', note: 'Precision AI prompting' },
          { id: 'ai-content', name: 'AI Content Creation', color: '#0284c7', note: 'Creative AI production' },
          { id: 'graphic-design', name: 'Graphic Design', color: '#ec4899', note: 'Visual layout & branding' },
        ],
      },
      {
        id: 'tools-technologies',
        title: 'Tools & Technologies',
        subtitle: 'Collaboration, repository hosting, and versioned delivery',
        accent: '#d97706',
        items: [
          { id: 'github', name: 'GitHub', color: '#1e293b', note: 'Code collaboration & hosting' },
        ],
      },
    ],
  },

  education: {
    sectionTitle: 'Education',
    items: [
      {
        id: 'bvoc',
        date: 'Present 2025-2028',
        title: 'College 2nd Year (B.Voc in Information Technology)',
        institution: 'Lokbharati University',
        description:
          'Studying advanced concepts in Software Engineering, Python, C++, MySQL and OOPs. Currently maintaining a CGPA of ',
        highlight: '7.91',
        descriptionSuffix: '',
      },
      {
        id: 'hsc',
        date: '2024',
        title: '12th Result (Higher Secondary Certificate - HSC)',
        institution: 'Gharshala School',
        description: 'Specialized in commerce stream. Graduated with a top score of ',
        highlight: '85%',
        descriptionSuffix: '.',
      },
      {
        id: 'ssc',
        date: '2022',
        title: '10th Result (Secondary School Certificate - SSC)',
        institution: 'SNKKV School',
        description:
          'Completed general academic curriculum focusing on Science, Mathematics, and early Computer Applications.',
        highlight: '(83%)',
        descriptionSuffix: '.',
      },
    ],
  },

  internships: {
    sectionTitle: 'Internship Experience',
    items: [
      {
        id: 'skytouch',
        role: 'Full Stack Developer Intern',
        company: 'Skytouch Infotech, Surat',
        date: '10 August 2026 – 26 September 2026 (45 Days)',
        details: [
          'Completed 45 days internship gaining practical experience in Full Stack Web Development.',
          'Actively participated in web application development and collaborated effectively with the development team.',
          'Contributed to assigned tasks with dedication, strong willingness to learn, and professional commitment.',
        ],
        tags: ['Full Stack Web Development', 'Web Applications', 'Team Collaboration'],
      },
      {
        id: 'melzo',
        role: 'Full Stack Developer Intern',
        company: 'Melzo, Surat',
        date: 'April 2026 - May 2026',
        details: [
          'Modified and improved user interface elements of the core Business VR site for optimal responsiveness.',
          'Designed and integrated new user features, enhancing accessibility and user retention rate.',
          'Collaborated closely with code teams to maintain file consistency and clean structures using HTML5, CSS3, and JavaScript.',
        ],
        tags: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX'],
      },
      {
        id: 'esajay',
        role: 'IT Trainee · HTML & CSS Intern',
        company: 'Esajay IT Pvt. Ltd (ESJAY IT Solutions Pvt. Ltd., Rajkot)',
        date: 'February 2026 - March 2026',
        details: [
          'Assisting in managing and digitizing university record sheets using custom MySQL databases.',
          'Wrote automation scripts in Python to run database maintenance and record sorting logs.',
          'Supported frontend web page styling and object-oriented architectures (C++, OOPs) under academic mentors.',
        ],
        tags: ['HTML5', 'CSS3', 'Python', 'MySQL', 'Database', 'OOPs'],
      },
      {
        id: 'gujarat-vidyapith',
        role: 'Python Intern',
        company: 'Gujarat Vidyapith, Ahmedabad',
        date: 'Python Internship',
        details: [
          'Completed Python internship focused on programming fundamentals and practical problem solving.',
        ],
        tags: ['Python'],
      },
    ],
  },

  universityLife: {
    sectionTitle: 'Life at Lokbharati University',
    items: [
      {
        id: 'campus',
        image: lokImg,
        fullImage: lokImg,
        alt: 'Lokbharati University Campus',
        title: 'Lokbharati Campus',
        caption: 'A serene, green environment fostering academic growth, innovation, and experiential learning.',
      },
      {
        id: 'academic',
        image: academicImg,
        fullImage: academicImg,
        alt: 'Programming and database work in the computer lab',
        title: 'Academic environment',
        caption:
          '"Studying in a modern and inspiring campus environment that fosters innovation, collaboration, and continuous learning, helping me grow both academically and personally."',
      },
      {
        id: 'lab',
        image: labImg,
        fullImage: labImg,
        alt: 'IT computer lab',
        title: 'IT computer lab',
        caption:
          'Developing practical programming skills and running project test cases in a modern, collaborative workstation environment.',
      },
      {
        id: 'drama',
        image: activityImg,
        fullImage: activityImg,
        alt: 'Participating in Drama in College Annual Function',
        title: 'Annual Drama & Culture',
        caption:
          'Active participant in drama and theatre performances during the college annual function, cultivating team collaboration and creative expression.',
      },
      {
        id: 'workshop',
        image: workshopImg,
        fullImage: workshopImg,
        alt: '1st Semester Project Workshop Presentation',
        title: '1st Sem Workshop',
        caption:
          'Created and successfully presented a hands-on project during the first-semester academic workshop, showcasing technical design and delivery skills.',
      },
    ],
  },

  achievements: {
    sectionTitle: 'My Achievements',
    items: [
      {
        id: 'judo',
        image: judoCroppedImg,
        fullImage: judoFullImg,
        alt: 'Judo Medal and Trophy',
        glow: 'gold',
        category: 'Sports Excellence',
        title: 'Judo Competition Participant',
        description:
          'Represented my institution in district-level judo competitions, reflecting determination, sportsmanship, and commitment to physical excellence.',
      },
      {
        id: 'relay',
        image: medalImg,
        fullImage: medalImg,
        alt: 'Bronze Medal',
        glow: 'blue',
        category: 'Athletics',
        title: 'Bronze Medalist – Relay Race',
        description:
          'Secured the Bronze Medal in Relay Competition, showcasing teamwork, perseverance, discipline, and a competitive spirit in sports activities.',
      },
      {
        id: 'academic-cocurricular',
        image: null,
        fullImage: null,
        alt: 'Academic and Co-curricular Excellence',
        glow: 'purple',
        category: 'Academics & Leadership',
        title: 'Academic and Co-curricular Excellence',
        description:
          'Consistently participated in academic, technical, and extracurricular events, enhancing leadership, communication, teamwork, and problem-solving skills.',
      },
    ],
  },

  certificates: {
    sectionTitle: 'My Certificates',
    filters: [
      { id: 'all', label: 'All Certificates' },
      { id: 'intern', label: 'Internships & Tech' },
      { id: 'sports', label: 'Sports & Athletics' },
      { id: 'culture', label: 'Cultural' },
    ],
    items: [
      {
        id: 'cert-skytouch',
        image: skytouchCertPath,
        alt: 'Skytouch Infotech Full Stack Developer Intern Certificate',
        category: 'intern',
        title: 'Full Stack Developer Intern',
        issuer: 'Skytouch Infotech',
        duration: '10 August 2026 – 26 September 2026 · 45 Days',
        description:
          'Internship Completion Letter for completing a 45-day Full Stack Developer Internship from 10th August 2026 to 26th September 2026, gaining practical experience in Full Stack Web Development.',
        verifyHref: skytouchCertPath,
        verifyLabel: 'Verify Credential',
      },
      {
        id: 'cert-melzo',
        image: melzoImg,
        alt: 'Frontend Internship Certificate',
        category: 'intern',
        title: 'Frontend Internship',
        issuer: 'Business VR / VR Solutions',
        description:
          'Issued for outstanding execution of UI layouts, custom feature additions, and codebase optimizations using modern web tools.',
        verifyHref: melzoImg,
        verifyLabel: 'Verify Credential',
      },
      {
        id: 'cert-esjay',
        image: esjayitImg,
        alt: 'IT Trainee Certificate',
        category: 'intern',
        title: 'IT Trainee & Support',
        issuer: 'Esajay IT Pvt. Ltd',
        description:
          'I learned HTML and CSS at ESJAY IT, where I gained practical experience in creating responsive webpages, designing layouts, and building attractive user interfaces.',
        verifyHref: esjayitImg,
        verifyLabel: 'Verify Credential',
      },
      {
        id: 'cert-career',
        image: careerImg,
        alt: 'Career Counselling Workshop Certificate',
        category: 'intern',
        title: 'Career Counselling',
        issuer: 'Shayona Infosystem',
        description:
          'Recognizes participation and attendance at the comprehensive Career Counselling Workshop held in Bhavnagar.',
        verifyHref: careerImg,
        verifyLabel: 'Verify Credential',
      },
      {
        id: 'cert-gita',
        image: gitaImg,
        alt: 'Chinmay Gita Chanting Certificate',
        category: 'culture',
        title: 'Gita Chanting Competition',
        issuer: 'Chinmaya Mission Bhavnagar',
        description:
          'Awarded for successful participation and recitation in the Shrimad Bhagavad Gita Chapter-16 chanting competition.',
        verifyHref: gitaImg,
        verifyLabel: 'Verify Credential',
      },
      {
        id: 'cert-judoc',
        image: judocImg,
        alt: 'State Judo Championship Certificate',
        category: 'sports',
        title: 'State Judo Bronze Medalist',
        issuer: 'Gujarat State Judo Association',
        description:
          'Secured the 3rd Place (Bronze Medal) in the 52kg weight category at the Sub-Junior State Judo Championship.',
        verifyHref: judocImg,
        verifyLabel: 'Verify Credential',
      },
      {
        id: 'cert-judoc2',
        image: judoc2Img,
        alt: 'District Judo Selection Tournament Certificate',
        category: 'sports',
        title: 'District Judo Champion',
        issuer: 'Ahmedabad District Judo Association',
        description:
          'Secured 1st Place (Gold Medal) in the 52kg weight category at the Ahmedabad District Judo Selection Tournament.',
        verifyHref: judoc2Img,
        verifyLabel: 'Verify Credential',
      },
      {
        id: 'cert-judoc3',
        image: judoc3Img,
        alt: 'Khel Mahakumbh Judo Certificate',
        category: 'sports',
        title: 'Khel Mahakumbh Judo',
        issuer: 'Sports Authority of Gujarat',
        description:
          'Secured a position in the Judo tournament event at the prestigious Khel Mahakumbh state sports event.',
        verifyHref: judoc3Img,
        verifyLabel: 'Verify Credential',
      },
      {
        id: 'cert-sumitomo',
        image: sumitomoImg,
        alt: 'Sumitomo Athletics Meet Certificate',
        category: 'sports',
        title: 'Sumitomo Athletics Meet',
        issuer: 'Sumitomo Chemical India Ltd.',
        description:
          'Participated in the Relay running competition at the Sumitomo Athletics Meet 2022-23 sports event.',
        verifyHref: sumitomoImg,
        verifyLabel: 'Verify Credential',
      },
      {
        id: 'cert-yoga',
        image: yogaImg,
        alt: 'State Level Yogasana Championship Certificate',
        category: 'sports',
        title: 'Yogasana Championship',
        issuer: 'Gujarat State Yog Board',
        description:
          'Represented the district and successfully participated in the State Level Yogasana Competition.',
        verifyHref: yogaImg,
        verifyLabel: 'Verify Credential',
      },
      {
        id: 'cert-throw',
        image: throwImg,
        alt: 'District School Games Throwball Certificate',
        category: 'sports',
        title: 'District School Games',
        issuer: 'Sports Authority of Gujarat',
        description:
          'Participated in the District Level Under-19 Girls Throwball competition for the academic year 2019-20.',
        verifyHref: throwImg,
        verifyLabel: 'Verify Credential',
      },
    ],
  },

  projects: {
    sectionTitle: 'My Projects',
    items: [
      {
        id: 'business-vr',
        codeArt: '<bussiness_vr>',
        title: 'Business_vr',
        description: 'Changed the UI and added new feature for bussiness_vr website',
        tags: ['JavaScript', 'CSS3', 'HTML5'],
        links: [
          {
            label: 'Live Demo',
            href: 'https://businessvr.melzo.com',
            external: true,
            variant: 'primary',
          },
        ],
      },
      {
        id: 'my-portfolio',
        codeArt: '<my/portfolio>',
        title: 'My Portfolio',
        description:
          'My online portfolio is a showcase of my skills, experience, and projects. It includes a variety of projects that I have worked on, as well as a list of my technical skills and certifications.',
        tags: ['CSS3', 'HTML5', 'JavaScript'],
        links: [
          {
            label: 'Code',
            href: '#',
            external: false,
            variant: 'outline',
          },
          {
            label: 'Live Demo',
            href: '#',
            external: false,
            variant: 'primary',
          },
        ],
      },
    ],
  },

  contact: {
    sectionTitle: 'Contact Me',
    heading: 'Get In Touch',
    description:
      'Have an exciting project you want to collaborate on or simply want to say hello? Drop me a message or find me on these networks.',
    details: [
      { id: 'email', type: 'email', label: 'kavaharshita8@gmail.com', href: 'mailto:kavaharshita8@gmail.com' },
      { id: 'phone', type: 'phone', label: '+91 98986 00575', href: 'tel:+919898600575' },
      { id: 'location', type: 'location', label: 'Bhavnagar, Gujarat, India', href: null },
      {
        id: 'linkedin',
        type: 'linkedin',
        label: 'linkedin.com/in/harshita-kava-a27b54381',
        href: 'https://www.linkedin.com/in/harshita-kava-a27b54381/',
      },
      {
        id: 'github',
        type: 'github',
        label: 'github.com/kavaharshita8-bit',
        href: 'https://github.com/kavaharshita8-bit',
      },
    ],
    form: {
      fields: [
        { name: 'name', label: 'Your Name', type: 'text', required: true },
        { name: 'email', label: 'Your Email', type: 'email', required: true },
        { name: 'message', label: 'Your Message', type: 'textarea', required: true },
      ],
      submitLabel: 'Send Message',
      sendingLabel: 'Sending Message...',
      sentLabel: 'Message Sent successfully!',
    },
  },
};
