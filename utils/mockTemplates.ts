export interface Template {
  id: string;
  title: string;
  category: string;
  website_link: string;
  thumbnail: string;
  tags: string[];
  style: string;
  price: number;
  popularity: number;
  profession: string;
  first_letter_match: string;
  is_trending?: boolean;
}

export interface PortfolioData {
  name: string;
  profession: string;
  avatar: string;
  bio: string;
  about: string;
  theme: {
    accent: string;
    background: 'dark' | 'light';
    fontFamily: string;
    spacing: 'compact' | 'medium' | 'relaxed';
  };
  skills: string[];
  projects: {
    id: string;
    title: string;
    description: string;
    tech: string[];
    link: string;
    github?: string;
    image?: string;
  }[];
  experience: {
    id: string;
    role: string;
    company: string;
    duration: string;
    description: string;
    logo?: string;
  }[];
  education: {
    id: string;
    degree: string;
    school: string;
    year: string;
    logo?: string;
  }[];
  testimonials?: {
    id: string;
    name: string;
    role: string;
    company?: string;
    content: string;
    avatar?: string;
  }[];
  contact: {
    email: string;
    location?: string;
    github?: string;
    linkedin?: string;
    twitter?: string;
    phone?: string;
    instagram?: string;
    facebook?: string;
    dribbble?: string;
    youtube?: string;
    tiktok?: string;
  };
}

const BASE_TEMPLATES: Template[] = [
  {
    id: "temp-alex",
    title: "Alex Morgan",
    category: "Developer",
    website_link: "/editor?templateId=temp-alex",
    thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    tags: ["developer", "software", "clean", "modern"],
    style: "modern",
    popularity: 98,
    profession: "Full Stack Developer",
    first_letter_match: "A",
    is_trending: true,
    price: 3759
  },
  {
    id: "temp-sarah",
    title: "Sarah Johnson",
    category: "Designer",
    website_link: "/editor?templateId=temp-sarah",
    thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    tags: ["designer", "creative", "gradients", "vibrant"],
    style: "creative",
    popularity: 97,
    profession: "Lead UI/UX & Motion Designer",
    first_letter_match: "S",
    is_trending: true,
    price: 2478
  },
  {
    id: "temp-classic",
    title: "Classic Corporate",
    category: "Developer",
    website_link: "/editor?templateId=temp-classic",
    thumbnail: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=400&q=80",
    tags: ["classic", "corporate", "professional", "clean"],
    style: "classic",
    popularity: 90,
    profession: "Senior Consultant",
    first_letter_match: "C",
    is_trending: false,
    price: 1323
  },
  {
    id: "temp-sawad",
    title: "Sawad Bento",
    category: "Designer",
    website_link: "/editor?templateId=temp-sawad",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80",
    tags: ["bento", "framer", "sawad", "dark", "grid"],
    style: "sawad",
    popularity: 99,
    profession: "Product Designer",
    first_letter_match: "S",
    is_trending: true,
    price: 3503
  },
  {
    id: "temp-cyberpunk",
    title: "Cyberpunk Hacker",
    category: "Developer",
    website_link: "/editor?templateId=temp-cyberpunk",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80",
    tags: ["cyberpunk", "hacker", "neon", "terminal", "dark"],
    style: "cyberpunk",
    popularity: 98,
    profession: "Security Engineer",
    first_letter_match: "C",
    is_trending: true,
    price: 1338
  },
  {
    id: "temp-aurora",
    title: "Aurora SaaS",
    category: "Developer",
    website_link: "/editor?templateId=temp-aurora",
    thumbnail: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=400&q=80",
    tags: ["aurora", "saas", "gradient", "glassmorphism", "clean"],
    style: "aurora",
    popularity: 96,
    profession: "Frontend Architect",
    first_letter_match: "A",
    is_trending: true,
    price: 4425
  },
  {
    id: "temp-david",
    title: "David Miller",
    category: "Developer",
    website_link: "/editor?templateId=temp-david",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    tags: ["developer", "minimal", "portfolio", "clean"],
    style: "minimal",
    popularity: 94,
    profession: "AI Research Engineer",
    first_letter_match: "D",
    is_trending: false,
    price: 1934
  },
  {
    id: "temp-elena",
    title: "Elena Rostova",
    category: "Designer",
    website_link: "/editor?templateId=temp-elena",
    thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
    tags: ["ui-ux", "glassmorphism", "glow"],
    style: "glassmorphism",
    popularity: 95,
    profession: "Interactive Designer",
    first_letter_match: "E",
    is_trending: true,
    price: 4433
  },
  {
    id: "temp-aarav",
    title: "Aarav Patel",
    category: "Developer",
    website_link: "/editor?templateId=temp-aarav",
    thumbnail: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    tags: ["developer", "bold", "dark", "terminal"],
    style: "bold",
    popularity: 88,
    profession: "Web3 & Frontend Engineer",
    first_letter_match: "A",
    is_trending: false,
    price: 4089
  },
  {
    id: "temp-marcus",
    title: "Marcus Kael",
    category: "Developer",
    website_link: "/editor?templateId=temp-marcus",
    thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    tags: ["3d", "interactive", "webgl", "developer"],
    style: "3d",
    popularity: 99,
    profession: "3D WebGL Developer",
    first_letter_match: "M",
    is_trending: true,
    price: 4019
  },
  {
    id: "temp-olivia",
    title: "Olivia Chen",
    category: "Designer",
    website_link: "/editor?templateId=temp-olivia",
    thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    tags: ["designer", "minimalist", "clean"],
    style: "minimal",
    popularity: 91,
    profession: "UI/UX Designer",
    first_letter_match: "O",
    is_trending: false,
    price: 1177
  },
  {
    id: "temp-sophia",
    title: "Sophia Vance",
    category: "Designer",
    website_link: "/editor?templateId=temp-sophia",
    thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    tags: ["branding", "creative", "design"],
    style: "creative",
    popularity: 89,
    profession: "Creative Director",
    first_letter_match: "S",
    is_trending: false,
    price: 1082
  },
  {
    id: "temp-liam",
    title: "Liam O'Connor",
    category: "Developer",
    website_link: "/editor?templateId=temp-liam",
    thumbnail: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    tags: ["cloud", "devops", "robust", "modern"],
    style: "modern",
    popularity: 90,
    profession: "DevOps Architect",
    first_letter_match: "L",
    is_trending: false,
    price: 3063
  },
  {
    id: "temp-mia",
    title: "Mia Takahashi",
    category: "Designer",
    website_link: "/editor?templateId=temp-mia",
    thumbnail: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    tags: ["illustration", "glassmorphism", "creative"],
    style: "glassmorphism",
    popularity: 93,
    profession: "Interactive Illustrator",
    first_letter_match: "M",
    is_trending: true,
    price: 2218
  },
  {
    id: "temp-benjamin",
    title: "Benjamin Stone",
    category: "Developer",
    website_link: "/editor?templateId=temp-benjamin",
    thumbnail: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=400&q=80",
    tags: ["systems", "bold", "neobrutalism"],
    style: "bold",
    popularity: 85,
    profession: "Systems Engineer",
    first_letter_match: "B",
    is_trending: false,
    price: 1071
  },
  {
    id: "temp-zoe",
    title: "Zoe Sterling",
    category: "Designer",
    website_link: "/editor?templateId=temp-zoe",
    thumbnail: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    tags: ["3d", "blender", "immersive", "designer"],
    style: "3d",
    popularity: 96,
    profession: "3D Product Designer",
    first_letter_match: "Z",
    is_trending: true,
    price: 4552
  },
  {
    id: "temp-hannah",
    title: "Hannah Abbott",
    category: "Photographer",
    website_link: "/editor?templateId=temp-hannah",
    thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    tags: ["photographer", "minimal", "art"],
    style: "minimal",
    popularity: 86,
    profession: "Portrait Photographer",
    first_letter_match: "H",
    is_trending: false,
    price: 1608
  },
  {
    id: "temp-nathan",
    title: "Nathan Drake",
    category: "Freelancer",
    website_link: "/editor?templateId=temp-nathan",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    tags: ["writer", "clean", "minimal"],
    style: "minimal",
    popularity: 87,
    profession: "Technical Writer",
    first_letter_match: "N",
    is_trending: false,
    price: 4361
  },
  {
    id: "temp-arjun",
    title: "Arjun Mehta",
    category: "Developer",
    website_link: "/editor?templateId=temp-arjun",
    thumbnail: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    tags: ["mobile", "react-native", "modern"],
    style: "modern",
    popularity: 92,
    profession: "Mobile App Architect",
    first_letter_match: "A",
    is_trending: true,
    price: 2512
  },
  {
    id: "temp-viktor",
    title: "Viktor Frost",
    category: "Designer",
    website_link: "/editor?templateId=temp-viktor",
    thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    tags: ["3d", "gaming", "unreal", "creative"],
    style: "3d",
    popularity: 95,
    profession: "3D Game Designer",
    first_letter_match: "V",
    is_trending: true,
    price: 4983
  },
  {
    id: "temp-amara",
    title: "Amara Diallo",
    category: "Freelancer",
    website_link: "/editor?templateId=temp-amara",
    thumbnail: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80",
    tags: ["marketing", "bold", "strategy"],
    style: "bold",
    popularity: 89,
    profession: "SaaS Consultant",
    first_letter_match: "A",
    is_trending: false,
    price: 1613
  },
  {
    id: "temp-lucas",
    title: "Lucas Bennett",
    category: "Agency",
    website_link: "/editor?templateId=temp-lucas",
    thumbnail: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80",
    tags: ["agency", "creative", "full-service"],
    style: "creative",
    popularity: 88,
    profession: "Digital Agency Lead",
    first_letter_match: "L",
    is_trending: false,
    price: 1163
  },
  {
    id: "temp-kofi",
    title: "Kofi Anan",
    category: "Business",
    website_link: "/editor?templateId=temp-kofi",
    thumbnail: "https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&w=400&q=80",
    tags: ["founder", "business", "modern"],
    style: "modern",
    popularity: 91,
    profession: "Startup Founder",
    first_letter_match: "K",
    is_trending: true,
    price: 1059
  },
  {
    id: "temp-yuki",
    title: "Yuki Tanaka",
    category: "Creative",
    website_link: "/editor?templateId=temp-yuki",
    thumbnail: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80",
    tags: ["3d", "immersive", "webgl", "art"],
    style: "3d",
    popularity: 98,
    profession: "Immersive Artist",
    first_letter_match: "Y",
    is_trending: true,
    price: 3174
  },
  {
    id: "temp-clara",
    title: "Clara Dupont",
    category: "Designer",
    website_link: "/editor?templateId=temp-clara",
    thumbnail: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80",
    tags: ["branding", "glassmorphism", "clean"],
    style: "glassmorphism",
    popularity: 86,
    profession: "Branding Lead",
    first_letter_match: "C",
    is_trending: false,
    price: 1070
  },
  {
    id: "temp-ryan",
    title: "Ryan Reynolds",
    category: "Freelancer",
    website_link: "/editor?templateId=temp-ryan",
    thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    tags: ["copywriter", "creative", "vibrant"],
    style: "creative",
    popularity: 85,
    profession: "Creative Copywriter",
    first_letter_match: "R",
    is_trending: false,
    price: 1339
  },
  {
    id: "temp-tara",
    title: "Tara Sharma",
    category: "Personal Branding",
    website_link: "/editor?templateId=temp-tara",
    thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    tags: ["growth", "glassmorphism", "influence"],
    style: "glassmorphism",
    popularity: 89,
    profession: "Digital Strategist",
    first_letter_match: "T",
    is_trending: true,
    price: 2061
  },
  {
    id: "temp-ethan",
    title: "Ethan Hunt",
    category: "Developer",
    website_link: "/editor?templateId=temp-ethan",
    thumbnail: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    tags: ["security", "bold", "terminal"],
    style: "bold",
    popularity: 90,
    profession: "Security Consultant",
    first_letter_match: "E",
    is_trending: false,
    price: 3003
  },
  {
    id: "temp-kinetic",
    title: "Kinetic Typography",
    category: "Designer",
    website_link: "/editor?templateId=temp-kinetic",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80",
    tags: ["kinetic", "typography", "bold", "expressive"],
    style: "kinetic",
    popularity: 99,
    profession: "Creative Director",
    first_letter_match: "K",
    is_trending: true,
    price: 4500
  },
  {
    id: "temp-organic",
    title: "Anti-Grid Organic",
    category: "Designer",
    website_link: "/editor?templateId=temp-organic",
    thumbnail: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=400&q=80",
    tags: ["organic", "fluid", "earthy", "anti-grid"],
    style: "organic",
    popularity: 95,
    profession: "Digital Artist",
    first_letter_match: "A",
    is_trending: true,
    price: 3200
  },
  {
    id: "temp-retro",
    title: "90s Retro Maximalist",
    category: "Developer",
    website_link: "/editor?templateId=temp-retro",
    thumbnail: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=400&q=80",
    tags: ["retro", "90s", "maximalist", "vibrant", "indie"],
    style: "retro",
    popularity: 97,
    profession: "Indie Game Dev",
    first_letter_match: "9",
    is_trending: true,
    price: 2800
  },
  {
    id: "temp-depth",
    title: "Immersive 3D Depth",
    category: "Developer",
    website_link: "/editor?templateId=temp-depth",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80",
    tags: ["3d", "depth", "spatial", "glassmorphism"],
    style: "depth",
    popularity: 98,
    profession: "Frontend Architect",
    first_letter_match: "I",
    is_trending: true,
    price: 4900
  },
  {
    id: "temp-editorial",
    title: "Earthy Editorial",
    category: "Photographer",
    website_link: "/editor?templateId=temp-editorial",
    thumbnail: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80",
    tags: ["editorial", "magazine", "earthy", "elegant"],
    style: "editorial",
    popularity: 94,
    profession: "Fashion Photographer",
    first_letter_match: "E",
    is_trending: true,
    price: 3800
  }
];

export const MOCK_TEMPLATES: Template[] = BASE_TEMPLATES;

export const DEFAULT_PORTFOLIO_CONTENT: Record<string, PortfolioData> = {
  Developer: {
    name: "Alex Morgan",
    profession: "Full Stack Developer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    bio: "Building high-performance web experiences with React, Next.js, and TypeScript.",
    about: "I am a passionate Full Stack Developer with 5+ years of experience designing and engineering clean, performant, and reliable web applications. I specialize in backend architecture and fluid frontend interfaces.",
    theme: {
      accent: "#6366f1",
      background: "light",
      fontFamily: "Inter",
      spacing: "medium"
    },
    skills: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "GraphQL", "Docker"],
    projects: [
      {
        id: "proj-1",
        title: "SaaS Analytics Engine",
        description: "A real-time metrics aggregator and visualizer showing 100k events/sec.",
        tech: ["Next.js", "TypeScript", "ClickHouse", "D3.js"],
        link: "https://github.com",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "proj-2",
        title: "Cryptocurrency Gateway",
        description: "Decentralized automated micro-payment network with gas-optimized execution.",
        tech: ["Solidity", "React", "Hardhat", "Ethers.js"],
        link: "https://github.com",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80"
      }
    ],
    experience: [
      {
        id: "exp-1",
        role: "Senior Software Engineer",
        company: "Vercel Inc.",
        duration: "2024 - Present",
        description: "Engineered rendering middleware optimizations and developed template integrations.",
        logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&h=150&q=80"
      },
      {
        id: "exp-2",
        role: "Full Stack Engineer",
        company: "Stripe",
        duration: "2021 - 2024",
        description: "Designed core developer SDK components and improved payment flow conversions.",
        logo: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=150&h=150&q=80"
      }
    ],
    education: [
      {
        id: "edu-1",
        degree: "B.S. in Computer Science",
        school: "Stanford University",
        year: "2017 - 2021",
        logo: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=150&h=150&q=80"
      }
    ],
    testimonials: [
      {
        id: "test-1",
        name: "Sarah Connor",
        role: "CTO",
        company: "Cyberdyne Systems",
        content: "Alex is an absolute wizard. They took our slow, legacy React app and transformed it into a blazing-fast Next.js experience. Highly recommended!",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
      },
      {
        id: "test-2",
        name: "Marcus Aurelius",
        role: "Product VP",
        company: "Rome Tech",
        content: "Working with Alex was a breath of fresh air. They don't just write robust code; they actually understand product strategy and user onboarding.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
      }
    ],
    contact: {
      email: "alex@example.com",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      phone: "+1 (555) 234-5678",
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
      dribbble: "https://dribbble.com",
      youtube: "https://youtube.com",
      tiktok: "https://tiktok.com"
    }
  },
  Designer: {
    name: "Sarah Johnson",
    profession: "Lead UI/UX & Motion Designer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    bio: "Creating magical user interfaces, fluid animations, and robust design systems.",
    about: "I combine logic with aesthetics to craft modern digital products that feel premium and tactile. My expertise stretches from micro-animations to large-scale mobile applications.",
    theme: {
      accent: "#a855f7",
      background: "light",
      fontFamily: "Outfit",
      spacing: "relaxed"
    },
    skills: ["Figma", "After Effects", "Framer Motion", "UI Design", "3D Blender", "Webflow", "Design Tokens"],
    projects: [
      {
        id: "proj-1",
        title: "Glassmorphism UI Kit",
        description: "A premium Tailwind and Figma kit downloaded by 12,000+ creators globally.",
        tech: ["Figma", "Tailwind CSS", "React"],
        link: "https://figma.com",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "proj-2",
        title: "Cosmic Travel App",
        description: "Full end-to-end design and interaction prototype for a commercial spaceflight booking platform.",
        tech: ["Figma", "Prototyping", "3D Asset Modeling"],
        link: "https://dribbble.com",
        image: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&w=600&q=80"
      }
    ],
    experience: [
      {
        id: "exp-1",
        role: "Lead Interactive Designer",
        company: "Framer",
        duration: "2023 - Present",
        description: "Crafting beautiful website templates, components, and interactive marketing designs.",
        logo: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=150&h=150&q=80"
      },
      {
        id: "exp-2",
        role: "UI Designer",
        company: "Apple",
        duration: "2020 - 2023",
        description: "Collaborated on system design upgrades for iOS widgets and lockscreen experiences.",
        logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&h=150&q=80"
      }
    ],
    education: [
      {
        id: "edu-1",
        degree: "B.A. in Interactive Design",
        school: "Rhode Island School of Design",
        year: "2016 - 2020",
        logo: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=150&h=150&q=80"
      }
    ],
    testimonials: [
      {
        id: "test-1",
        name: "Elena Rostova",
        role: "Founder",
        company: "Luminary Labs",
        content: "Sarah has an incredible eye for detail. The motion design and transitions she crafted for our landing page literally doubled our conversion rates!",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
      },
      {
        id: "test-2",
        name: "Kenji Sato",
        role: "Design Lead",
        company: "Sora Studios",
        content: "Sarah is more than just a designer. She designed a cohesive brand identity and a scalable Figma design system that our engineering team absolutely loves.",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
      }
    ],
    contact: {
      email: "sarah@example.com",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      phone: "+1 (555) 876-5432",
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
      dribbble: "https://dribbble.com",
      youtube: "https://youtube.com",
      tiktok: "https://tiktok.com"
    }
  }
};

// Generates fallback content based on name, profession, and style
export function generatePortfolioContent(name: string, profession: string, style: string): PortfolioData {
  const normalizedProf = profession.toLowerCase();
  let base: PortfolioData;

  if (normalizedProf.includes("design") || normalizedProf.includes("ui") || normalizedProf.includes("ux")) {
    base = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_CONTENT.Designer));
  } else {
    base = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_CONTENT.Developer));
  }

  // Override details
  base.name = name;
  base.profession = profession;
  base.bio = `Creating stunning experiences as a ${profession}. Personal portfolio generated by SS Creatives.`;
  base.about = `Hello! I am ${name}, a ${profession}. I focus on delivering top-tier solutions that blend exceptional design values with robust implementations.`;
  
  if (style === 'minimal') {
    base.theme.background = 'light';
    base.theme.fontFamily = 'Playfair Display';
    base.theme.accent = '#09090b';
  } else if (style === 'creative') {
    base.theme.accent = '#ec4899';
    base.theme.fontFamily = 'Outfit';
  } else if (style === 'glassmorphism') {
    base.theme.accent = '#06b6d4';
    base.theme.fontFamily = 'Outfit';
  } else if (style === '3d' || style === 'depth') {
    base.theme.accent = '#8b5cf6';
    base.theme.fontFamily = 'Outfit';
    base.theme.background = style === 'depth' ? 'dark' : 'light';
  } else if (style === 'kinetic') {
    base.theme.accent = '#ef4444';
    base.theme.fontFamily = 'Inter';
    base.theme.background = 'dark';
  } else if (style === 'organic') {
    base.theme.accent = '#84cc16';
    base.theme.fontFamily = 'Playfair Display';
    base.theme.background = 'light';
  } else if (style === 'retro') {
    base.theme.accent = '#facc15';
    base.theme.fontFamily = 'Roboto Mono';
    base.theme.background = 'light';
  } else if (style === 'editorial') {
    base.theme.accent = '#b45309';
    base.theme.fontFamily = 'Playfair Display';
    base.theme.background = 'light';
  }

  return base;
}
