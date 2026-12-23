export type Intent =
  | "latestProjects"
  | "demoLinks"
  | "invoiceChecker"
  | "careerPilot"
  | "iimbxHelpdesk"
  | "aivoa"
  | "n100"
  | "bluestock"
  | "devflow"
  | "devflowTech"
  | "devflowHow"
  | "dpiGovernance"
  | "dpiGovernanceTech"
  | "dpiGovernanceHow"
  | "resume"
  | "github"
  | "linkedin"
  | "contact"
  | "skills"
  | "education"
  | "experience"
  | "targetRoles"
  | "certifications"
  | "interview"
  | "general";

export function classifyIntent(message: string): Intent {
  const text = message.toLowerCase();

  // Latest / general projects overview
  if (/(latest projects|recent projects|new projects|explore projects|what projects|show.*projects|list.*projects)/i.test(text)) {
    return "latestProjects";
  }

  // Specific new projects
  if (/(invoice checker|the invoice that almost got paid|council invoice|\binvoice\b)/i.test(text)) {
    return "invoiceChecker";
  }

  if (/(careerpilot|career pilot|career copilot|pgvector)/i.test(text)) {
    return "careerPilot";
  }

  if (/(iimbx|course helpdesk|dpm-101|helpdesk chatbot)/i.test(text)) {
    return "iimbxHelpdesk";
  }

  if (/(aivoa|complaint management|pharmaguard|\bcapa\b)/i.test(text)) {
    return "aivoa";
  }

  // DevFlow specific questions
  if (/(what technologies does devflow use|devflow technologies|devflow tech|devflow stack)/i.test(text)) {
    return "devflowTech";
  }

  if (/(how does devflow work|how devflow works)/i.test(text)) {
    return "devflowHow";
  }

  if (/(devflow|code review platform)/i.test(text)) {
    return "devflow";
  }

  // DPI Governance AI specific questions
  if (/(what technologies are used in dpi|what technologies does dpi|dpi governance technologies|dpi governance tech|dpi tech stack)/i.test(text)) {
    return "dpiGovernanceTech";
  }

  if (/(how does dpi.*work|how dpi.*works)/i.test(text)) {
    return "dpiGovernanceHow";
  }

  if (/(dpi governance|governance ai|digital public infrastructure|\bdpi\b)/i.test(text)) {
    return "dpiGovernance";
  }

  if (/(bluestock.*capstone|mutual fund|\bnav\b|mfapi|portfolio optimization)/i.test(text)) {
    return "bluestock";
  }

  if (/(n100|financial intelligence|finance project|company analysis|stock analysis|stock screener)/i.test(text)) {
    return "n100";
  }

  if (/(live demo|demo link|deployed|deployment|frontend url)/i.test(text)) {
    return "demoLinks";
  }

  if (/(resume|cv)/i.test(text)) {
    return "resume";
  }

  if (/(certificat|power bi|pl-300|achievement|ambassador|amazon ml|nexus)/i.test(text)) {
    return "certifications";
  }

  if (/(github|repository|repositories|repo|source code)/i.test(text)) {
    return "github";
  }

  if (/(linkedin|professional profile)/i.test(text)) {
    return "linkedin";
  }

  if (/(contact|email|phone)/i.test(text)) {
    return "contact";
  }

  if (/(target role|looking for|open to|availability|sde intern|software engineer intern)/i.test(text)) {
    return "targetRoles";
  }

  if (/(skill|technology|tech stack|technologies|language)/i.test(text)) {
    return "skills";
  }

  if (/(education|college|university|degree|study|cgpa)/i.test(text)) {
    return "education";
  }

  if (/(experience|internship|cyber security|xpertintern|cyberous|bluestock|work)/i.test(text)) {
    return "experience";
  }

  if (/(hire|strength|weakness|introduce|interview|recruiter summary|best project)/i.test(text)) {
    return "interview";
  }

  return "general";
}
