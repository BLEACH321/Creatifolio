import { MOCK_TEMPLATES, Template, PortfolioData, generatePortfolioContent } from "../utils/mockTemplates";

const TEMPLATES_KEY = "ss_creatives_templates";
const USER_PORTFOLIOS_KEY = "ss_creatives_user_portfolios";

// Populate local storage with default templates if empty or outdated
function initializeDatabase() {
  if (typeof window === "undefined") return;
  
  const existing = window.localStorage.getItem(TEMPLATES_KEY);
  if (!existing) {
    window.localStorage.setItem(TEMPLATES_KEY, JSON.stringify(MOCK_TEMPLATES));
  } else {
    try {
      const parsed = JSON.parse(existing);
      // Clean old procedurally generated templates bloat (>100 templates) or mismatch in size
      if (Array.isArray(parsed) && (parsed.length > 100 || parsed.length !== MOCK_TEMPLATES.length)) {
        window.localStorage.setItem(TEMPLATES_KEY, JSON.stringify(MOCK_TEMPLATES));
      }
    } catch (e) {
      window.localStorage.setItem(TEMPLATES_KEY, JSON.stringify(MOCK_TEMPLATES));
    }
  }
}

export function getTemplates(): Template[] {
  initializeDatabase();
  if (typeof window === "undefined") return MOCK_TEMPLATES;
  
  try {
    const listStr = window.localStorage.getItem(TEMPLATES_KEY);
    return listStr ? JSON.parse(listStr) : MOCK_TEMPLATES;
  } catch (e) {
    return MOCK_TEMPLATES;
  }
}

export function saveTemplates(templates: Template[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TEMPLATES_KEY, JSON.stringify(templates));
}

export function addTemplate(template: Omit<Template, 'id' | 'popularity'>): Template {
  const templates = getTemplates();
  const newTemplate: Template = {
    ...template,
    id: `temp-${Date.now()}`,
    popularity: 50
  };
  templates.push(newTemplate);
  saveTemplates(templates);
  return newTemplate;
}

export function updateTemplate(updated: Template): Template {
  const templates = getTemplates();
  const idx = templates.findIndex(t => t.id === updated.id);
  if (idx !== -1) {
    templates[idx] = updated;
    saveTemplates(templates);
  }
  return updated;
}

export function deleteTemplate(id: string) {
  const templates = getTemplates();
  const filtered = templates.filter(t => t.id !== id);
  saveTemplates(filtered);
}

// User portfolios database
export interface UserPortfolio {
  id: string;
  templateId: string;
  subdomain: string;
  customDomain?: string;
  isPublished: boolean;
  seoTitle: string;
  seoDescription: string;
  portfolioData: PortfolioData;
  updatedAt: string;
}

export function getUserPortfolios(): UserPortfolio[] {
  if (typeof window === "undefined") return [];
  try {
    const portfolios = window.localStorage.getItem(USER_PORTFOLIOS_KEY);
    return portfolios ? JSON.parse(portfolios) : [];
  } catch (e) {
    return [];
  }
}

export function saveUserPortfolio(portfolio: UserPortfolio): UserPortfolio {
  if (typeof window === "undefined") return portfolio;
  const list = getUserPortfolios();
  const idx = list.findIndex(p => p.id === portfolio.id);
  if (idx !== -1) {
    list[idx] = { ...portfolio, updatedAt: new Date().toISOString() };
  } else {
    list.push({ ...portfolio, id: portfolio.id || `port-${Date.now()}`, updatedAt: new Date().toISOString() });
  }
  window.localStorage.setItem(USER_PORTFOLIOS_KEY, JSON.stringify(list));
  return portfolio;
}

export function deleteUserPortfolio(id: string) {
  if (typeof window === "undefined") return;
  const list = getUserPortfolios();
  const filtered = list.filter(p => p.id !== id);
  window.localStorage.setItem(USER_PORTFOLIOS_KEY, JSON.stringify(filtered));
}

// Recommendation algorithm
export function recommendTemplates(name: string, profession: string, style: 'minimal' | 'modern' | 'creative' | 'bold' | 'glassmorphism' | ''): Template[] {
  const templates = getTemplates();
  if (!name && !profession && !style) return templates;

  const firstLetter = name ? name.trim().charAt(0).toUpperCase() : '';
  
  // Categorize first letter match style
  // 'A' -> Modern/Creative, 'S' -> Minimal/Professional
  let letterPreferredStyle = '';
  if (['A', 'C', 'E', 'G', 'I', 'K', 'M', 'O', 'Q', 'S', 'U', 'W', 'Y'].includes(firstLetter)) {
    letterPreferredStyle = 'modern';
  } else {
    letterPreferredStyle = 'minimal';
  }

  return templates.map(template => {
    let score = 0;
    
    // 1. Matches first letter archetype
    if (template.first_letter_match === firstLetter) score += 40;
    
    // 2. Matches template style with first letter preferred style
    if (template.style === letterPreferredStyle) score += 20;

    // 3. Matches direct user-selected style
    if (style && template.style === style) score += 30;

    // 4. Matches profession
    if (profession && template.profession.toLowerCase() === profession.toLowerCase()) score += 50;
    
    // 5. Matches category partial tags
    if (profession && template.tags.some(tag => tag.toLowerCase().includes(profession.toLowerCase()))) score += 15;

    return { template, score };
  })
  .sort((a, b) => b.score - a.score || b.template.popularity - a.template.popularity)
  .map(item => item.template);
}

// Mock AI resume parser
export function parseResumeText(text: string): Partial<PortfolioData> {
  const lines = text.split("\n");
  
  // Try to find Name
  let name = "Alex Smith";
  const nameLine = lines.find(l => l.toLowerCase().includes("resume") || l.toLowerCase().includes("curriculum vitae"));
  if (nameLine) {
    const cleanName = nameLine.replace(/(resume|curriculum vitae)/gi, "").trim();
    if (cleanName.length > 2) name = cleanName;
  } else if (lines[0] && lines[0].length < 30) {
    name = lines[0].trim();
  }

  // Try to find Profession
  let profession = "Full Stack Engineer";
  const keywordProfession = ["developer", "designer", "architect", "analyst", "photographer", "engineer", "student", "consultant", "manager"];
  for (const line of lines) {
    const matched = keywordProfession.find(keyword => line.toLowerCase().includes(keyword));
    if (matched && line.length < 50) {
      profession = line.trim();
      break;
    }
  }

  // Try to extract Skills
  const skills: string[] = [];
  const skillsHeader = lines.findIndex(l => l.toLowerCase().includes("skill") || l.toLowerCase().includes("technolog"));
  if (skillsHeader !== -1) {
    // Take elements in the next 3 lines
    for (let i = 1; i <= 4; i++) {
      const line = lines[skillsHeader + i];
      if (line && !line.toLowerCase().includes("experience") && !line.toLowerCase().includes("work")) {
        const parsed = line.split(/[.,|•]/).map(s => s.trim()).filter(s => s.length > 1 && s.length < 25);
        skills.push(...parsed);
      }
    }
  }

  const finalSkills = skills.length > 0 ? Array.from(new Set(skills)).slice(0, 10) : ["React", "Next.js", "TypeScript", "Tailwind CSS", "Git"];

  // Mock auto-generated experience
  const experience = [
    {
      id: "exp-1",
      role: `Senior ${profession}`,
      company: "Stellar Cloud Co",
      duration: "2023 - Present",
      description: "Led development of scalable web architecture and redesigned frontend styling guidelines."
    },
    {
      id: "exp-2",
      role: `${profession}`,
      company: "Innovative Tech Labs",
      duration: "2020 - 2023",
      description: "Managed client portfolio builds and reduced component load latencies."
    }
  ];

  // Auto generate AI bio
  const bio = `Creative and forward-thinking ${profession} focused on detail, accessibility, and high performance. Powered by AI and custom-crafted details.`;

  return {
    name,
    profession,
    bio,
    skills: finalSkills,
    experience
  };
}

// Mock AI bio generator
export function generateAIBio(name: string, profession: string, tone: 'professional' | 'creative' | 'casual' | 'futuristic'): string {
  const templates = {
    professional: `Experienced ${profession} with a proven record of translating design vision into production-ready platforms. Committed to engineering excellence and user satisfaction.`,
    creative: `Digital wizard and ${profession} pushing the boundaries of digital canvas. I weave custom visual aesthetics with fluid interfaces to make digital spaces memorable.`,
    casual: `Hey, I'm ${name}! A ${profession} who loves building neat interfaces, drinking dark roast coffee, and making web applications feel delightful and straightforward.`,
    futuristic: `Quantum ${profession} architecting immersive pathways in the cloud. Blending cybernetic design languages with neural performance grids to build the next web era.`
  };
  return templates[tone] || templates.professional;
}
