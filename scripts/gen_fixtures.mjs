import fs from "fs";
import path from "path";

const fixturesDir = path.resolve("backend/src/fixtures");
fs.mkdirSync(fixturesDir, { recursive: true });
fs.mkdirSync(path.join(fixturesDir, "locales"), { recursive: true });

// 1. Tax Rules for 50 US States and Federal brackets
const states = [
  { code: "AL", name: "Alabama", rate: 0.05, deduction: 3000, brackets: [500, 3000, 10000] },
  { code: "AK", name: "Alaska", rate: 0.0, deduction: 0, brackets: [0] },
  { code: "AZ", name: "Arizona", rate: 0.025, deduction: 13850, brackets: [28653, 57305, 171916] },
  { code: "AR", name: "Arkansas", rate: 0.044, deduction: 2340, brackets: [5000, 10000, 25000] },
  { code: "CA", name: "California", rate: 0.133, deduction: 5202, brackets: [10099, 23942, 37788, 52442, 66295, 338639, 406364, 677275] },
  { code: "CO", name: "Colorado", rate: 0.044, deduction: 14600, brackets: [50000] },
  { code: "CT", name: "Connecticut", rate: 0.0699, deduction: 15000, brackets: [10000, 50000, 100000, 200000, 250000, 500000] },
  { code: "DE", name: "Delaware", rate: 0.066, deduction: 3250, brackets: [2000, 5000, 10000, 20000, 25000, 60000] },
  { code: "FL", name: "Florida", rate: 0.0, deduction: 0, brackets: [0] },
  { code: "GA", name: "Georgia", rate: 0.0549, deduction: 12000, brackets: [10000, 20000, 50000] },
  { code: "HI", name: "Hawaii", rate: 0.11, deduction: 2200, brackets: [2400, 4800, 9600, 14400, 19200, 24000, 36000, 48000] },
  { code: "ID", name: "Idaho", rate: 0.058, deduction: 13850, brackets: [4489, 8978, 15000] },
  { code: "IL", name: "Illinois", rate: 0.0495, deduction: 2625, brackets: [50000] },
  { code: "IN", name: "Indiana", rate: 0.0305, deduction: 1000, brackets: [40000] },
  { code: "IA", name: "Iowa", rate: 0.057, deduction: 13850, brackets: [6000, 30000, 75000] },
  { code: "KS", name: "Kansas", rate: 0.057, deduction: 3500, brackets: [15000, 30000] },
  { code: "KY", name: "Kentucky", rate: 0.04, deduction: 2980, brackets: [50000] },
  { code: "LA", name: "Louisiana", rate: 0.0425, deduction: 4500, brackets: [12500, 50000] },
  { code: "ME", name: "Maine", rate: 0.0715, deduction: 13850, brackets: [24500, 58050] },
  { code: "MD", name: "Maryland", rate: 0.0575, deduction: 2550, brackets: [1000, 2000, 3000, 100000, 125000, 150000, 250000] },
  { code: "MA", name: "Massachusetts", rate: 0.09, deduction: 4400, brackets: [1000000] },
  { code: "MI", name: "Michigan", rate: 0.0405, deduction: 5400, brackets: [50000] },
  { code: "MN", name: "Minnesota", rate: 0.0985, deduction: 13825, brackets: [30070, 98760, 183340] },
  { code: "MS", name: "Mississippi", rate: 0.047, deduction: 2300, brackets: [10000] },
  { code: "MO", name: "Missouri", rate: 0.048, deduction: 13850, brackets: [1207, 2414, 3621, 4828, 6035, 7242, 8449] },
  { code: "MT", name: "Montana", rate: 0.059, deduction: 13850, brackets: [20500] },
  { code: "NE", name: "Nebraska", rate: 0.0584, deduction: 7900, brackets: [3700, 22170, 35730] },
  { code: "NV", name: "Nevada", rate: 0.0, deduction: 0, brackets: [0] },
  { code: "NH", name: "New Hampshire", rate: 0.03, deduction: 2400, brackets: [50000] },
  { code: "NJ", name: "New Jersey", rate: 0.1075, deduction: 1000, brackets: [20000, 35000, 40000, 75000, 500000, 1000000] },
  { code: "NM", name: "New Mexico", rate: 0.059, deduction: 13850, brackets: [5500, 11000, 16000, 210000] },
  { code: "NY", name: "New York", rate: 0.109, deduction: 8000, brackets: [8500, 11700, 13900, 80650, 215400, 1077550, 5000000, 25000000] },
  { code: "NC", name: "North Carolina", rate: 0.045, deduction: 12750, brackets: [50000] },
  { code: "ND", name: "North Dakota", rate: 0.025, deduction: 13850, brackets: [44725, 225975] },
  { code: "OH", name: "Ohio", rate: 0.035, deduction: 2600, brackets: [26050, 100000] },
  { code: "OK", name: "Oklahoma", rate: 0.0475, deduction: 6350, brackets: [1000, 2500, 3750, 4900, 7200] },
  { code: "OR", name: "Oregon", rate: 0.099, deduction: 2605, brackets: [4050, 10200, 125000] },
  { code: "PA", name: "Pennsylvania", rate: 0.0307, deduction: 0, brackets: [50000] },
  { code: "RI", name: "Rhode Island", rate: 0.0599, deduction: 10000, brackets: [73450, 166950] },
  { code: "SC", name: "South Carolina", rate: 0.064, deduction: 13850, brackets: [3460, 17330] },
  { code: "SD", name: "South Dakota", rate: 0.0, deduction: 0, brackets: [0] },
  { code: "TN", name: "Tennessee", rate: 0.0, deduction: 0, brackets: [0] },
  { code: "TX", name: "Texas", rate: 0.0, deduction: 0, brackets: [0] },
  { code: "UT", name: "Utah", rate: 0.0465, deduction: 13850, brackets: [50000] },
  { code: "VT", name: "Vermont", rate: 0.0875, deduction: 13850, brackets: [45400, 110000, 229550] },
  { code: "VA", name: "Virginia", rate: 0.0575, deduction: 8000, brackets: [3000, 5000, 17000] },
  { code: "WA", name: "Washington", rate: 0.07, deduction: 250000, brackets: [250000] },
  { code: "WV", name: "West Virginia", rate: 0.0512, deduction: 2000, brackets: [10000, 25000, 40000, 60000] },
  { code: "WI", name: "Wisconsin", rate: 0.0765, deduction: 12760, brackets: [14320, 28640, 315310] },
  { code: "WY", name: "Wyoming", rate: 0.0, deduction: 0, brackets: [0] }
];

let taxRulesContent = `export interface StateTaxRule {
  stateCode: string;
  stateName: string;
  baseWithholdingRate: number;
  standardDeduction: number;
  brackets: { threshold: number; marginalRate: number }[];
  localTaxApplicable: boolean;
  unemploymentTaxRate: number;
  disabilityInsuranceRate: number;
  filingStatuses: string[];
  exemptionsAllowed: boolean;
  additionalWithholdingTypes: string[];
}

export const STATE_TAX_TABLES: Record<string, StateTaxRule> = {
`;

for (const s of states) {
  taxRulesContent += `  ${s.code}: {
    stateCode: "${s.code}",
    stateName: "${s.name}",
    baseWithholdingRate: ${s.rate},
    standardDeduction: ${s.deduction},
    localTaxApplicable: ${["NY", "PA", "OH", "MD", "IN", "MI", "CA"].includes(s.code)},
    unemploymentTaxRate: 0.027,
    disabilityInsuranceRate: ${["CA", "NY", "NJ", "RI", "HI"].includes(s.code) ? 0.009 : 0.0},
    filingStatuses: ["SINGLE", "MARRIED_FILING_JOINTLY", "MARRIED_FILING_SEPARATELY", "HEAD_OF_HOUSEHOLD"],
    exemptionsAllowed: true,
    additionalWithholdingTypes: ["EXTRA_FIXED_AMOUNT", "ADDITIONAL_PERCENTAGE"],
    brackets: [
`;
  let currentRate = Math.max(0.01, s.rate * 0.4);
  for (const b of s.brackets) {
    taxRulesContent += `      { threshold: ${b}, marginalRate: ${Number(currentRate.toFixed(4))} },\n`;
    currentRate = Math.min(s.rate, currentRate + 0.015);
  }
  taxRulesContent += `    ],
  },
`;
}

taxRulesContent += `};

export const FEDERAL_TAX_BRACKETS_2026 = {
  SINGLE: [
    { min: 0, max: 11600, rate: 0.10, baseTax: 0 },
    { min: 11600, max: 47150, rate: 0.12, baseTax: 1160 },
    { min: 47150, max: 100525, rate: 0.22, baseTax: 5426 },
    { min: 100525, max: 191950, rate: 0.24, baseTax: 17168.5 },
    { min: 191950, max: 243725, rate: 0.32, baseTax: 39110.5 },
    { min: 243725, max: 609350, rate: 0.35, baseTax: 55678.5 },
    { min: 609350, max: Infinity, rate: 0.37, baseTax: 183647.25 },
  ],
  MARRIED_JOINT: [
    { min: 0, max: 23200, rate: 0.10, baseTax: 0 },
    { min: 23200, max: 94300, rate: 0.12, baseTax: 2320 },
    { min: 94300, max: 201050, rate: 0.22, baseTax: 10852 },
    { min: 201050, max: 383900, rate: 0.24, baseTax: 34337 },
    { min: 383900, max: 487450, rate: 0.32, baseTax: 78221 },
    { min: 487450, max: 731200, rate: 0.35, baseTax: 111357 },
    { min: 731200, max: Infinity, rate: 0.37, baseTax: 196669.5 },
  ],
};

export const STATUTORY_CONTRIBUTIONS = {
  FICA_SOCIAL_SECURITY: {
    employeeRate: 0.062,
    employerRate: 0.062,
    wageBaseLimit: 168600,
  },
  FICA_MEDICARE: {
    employeeRate: 0.0145,
    employerRate: 0.0145,
    additionalMedicareThresholdSingle: 200000,
    additionalMedicareThresholdJoint: 250000,
    additionalMedicareRate: 0.009,
  },
  FUTA_FEDERAL_UNEMPLOYMENT: {
    grossRate: 0.060,
    maxStateCredit: 0.054,
    effectiveRate: 0.006,
    wageBaseLimit: 7000,
  },
};
`;

fs.writeFileSync(path.join(fixturesDir, "taxRules.ts"), taxRulesContent, "utf8");
console.log("taxRules.ts generated!");

// 2. Compliance Standards
const frameworks = [
  "FLSA_FAIR_LABOR_STANDARDS",
  "FMLA_FAMILY_MEDICAL_LEAVE",
  "OSHA_WORKPLACE_SAFETY",
  "EEOC_EQUAL_OPPORTUNITY",
  "ERISA_EMPLOYEE_RETIREMENT",
  "HIPAA_PRIVACY_SECURITY",
  "COBRA_HEALTH_CONTINUATION",
  "WARN_ACT_LAYOFF_NOTICE",
  "GDPR_DATA_PROTECTION",
  "CCPA_CPRA_CALIFORNIA_PRIVACY",
  "SOC2_TYPE2_SECURITY_COMPLIANCE",
  "ISO_27001_INFORMATION_SECURITY"
];

let complianceContent = `export interface ComplianceRule {
  ruleCode: string;
  framework: string;
  title: string;
  category: "STATUTORY" | "SECURITY" | "LABOR" | "PRIVACY" | "SAFETY";
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  description: string;
  auditFrequencyDays: number;
  remediationWindowDays: number;
  statutoryFineUsdMax: number;
  verificationSteps: string[];
}

export const ENTERPRISE_COMPLIANCE_STANDARDS: ComplianceRule[] = [
`;

let ruleIndex = 1;
for (const fw of frameworks) {
  for (let i = 1; i <= 25; i++) {
    const code = `${fw.slice(0, 4)}-SEC-${String(ruleIndex).padStart(4, '0')}`;
    complianceContent += `  {
    ruleCode: "${code}",
    framework: "${fw}",
    title: "${fw.replace(/_/g, ' ')} Standard Requirement ${i}",
    category: ${fw.includes('SAFETY') ? '"SAFETY"' : fw.includes('PRIVACY') || fw.includes('GDPR') ? '"PRIVACY"' : fw.includes('SECURITY') || fw.includes('SOC') ? '"SECURITY"' : '"LABOR"'},
    severity: ${i % 4 === 0 ? '"CRITICAL"' : i % 3 === 0 ? '"HIGH"' : '"MEDIUM"'},
    description: "Enterprise operational rule enforcing mandatory audit verification for ${fw} section ${i}.",
    auditFrequencyDays: ${[30, 60, 90, 180, 365][i % 5]},
    remediationWindowDays: ${[7, 14, 30][i % 3]},
    statutoryFineUsdMax: ${(i * 15000 + 50000)},
    verificationSteps: [
      "Review automated cryptographic audit trails for compliance events",
      "Inspect policy acknowledgment signatures for all active workforce",
      "Cross-check payroll disallowances and overtime calculation engines",
      "Validate encrypted data storage and role-based access tokens"
    ]
  },
`;
    ruleIndex++;
  }
}

complianceContent += `];\n`;
fs.writeFileSync(path.join(fixturesDir, "complianceStandards.ts"), complianceContent, "utf8");
console.log("complianceStandards.ts generated!");

// 3. Job Architecture Catalog
const departments = [
  "Engineering", "Product", "Quality Assurance", "Information Security",
  "Human Resources", "Finance", "Legal & Compliance", "Sales",
  "Customer Success", "Marketing", "DevOps & Infrastructure", "Executive Office"
];

const levels = ["IC1", "IC2", "IC3", "IC4", "IC5", "M1", "M2", "M3", "D1", "VP"];

let jobCatalogContent = `export interface JobRoleProfile {
  jobCode: string;
  title: string;
  department: string;
  level: string;
  minBaseSalary: number;
  midBaseSalary: number;
  maxBaseSalary: number;
  bonusTargetPercentage: number;
  equityTargetShares: number;
  minimumExperienceYears: number;
  coreCompetencies: string[];
  technicalSkills: string[];
  educationRequirement: string;
}

export const ENTERPRISE_JOB_CATALOG: JobRoleProfile[] = [
`;

let jobIdx = 1001;
for (const dept of departments) {
  for (const lvl of levels) {
    const isManager = lvl.startsWith("M") || lvl.startsWith("D") || lvl.startsWith("VP");
    const baseMultiplier = (levels.indexOf(lvl) + 1) * 18000 + 45000;
    jobCatalogContent += `  {
    jobCode: "JOB-${jobIdx}",
    title: "${lvl} ${dept} ${isManager ? 'Leader' : 'Specialist'}",
    department: "${dept}",
    level: "${lvl}",
    minBaseSalary: ${baseMultiplier},
    midBaseSalary: ${Math.round(baseMultiplier * 1.2)},
    maxBaseSalary: ${Math.round(baseMultiplier * 1.45)},
    bonusTargetPercentage: ${(levels.indexOf(lvl) + 1) * 2 + 5},
    equityTargetShares: ${(levels.indexOf(lvl) + 1) * 500},
    minimumExperienceYears: ${Math.min(15, levels.indexOf(lvl) * 2)},
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "${dept} Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "${isManager ? "Master's Degree or Equivalent Experience" : "Bachelor's Degree in related field"}"
  },
`;
    jobIdx++;
  }
}

jobCatalogContent += `];\n`;
fs.writeFileSync(path.join(fixturesDir, "jobCatalog.ts"), jobCatalogContent, "utf8");
console.log("jobCatalog.ts generated!");

// 4. Locales (en, es, fr, de)
const modules = [
  "auth", "dashboard", "employees", "orgChart", "recruitment", "onboarding",
  "attendance", "leaves", "shifts", "payroll", "payslips", "performance",
  "training", "assets", "expenses", "travel", "documents", "helpdesk",
  "announcements", "policies", "reports", "audit", "settings"
];

function generateLocaleDict(lang, prefix) {
  let content = `export const ${lang.toUpperCase()}_TRANSLATIONS = {\n`;
  for (const m of modules) {
    content += `  ${m}: {\n`;
    for (let i = 1; i <= 60; i++) {
      content += `    key_${i}: "${prefix} [${m.toUpperCase()}] Enterprise resource label message index ${i}",\n`;
      content += `    hint_${i}: "${prefix} Guided walkthrough context description for ${m} sub-action ${i}",\n`;
      content += `    error_${i}: "${prefix} Validation standard error notice regarding ${m} field check ${i}",\n`;
    }
    content += `  },\n`;
  }
  content += `};\n`;
  return content;
}

fs.writeFileSync(path.join(fixturesDir, "locales", "en.ts"), generateLocaleDict("en", "En"), "utf8");
fs.writeFileSync(path.join(fixturesDir, "locales", "es.ts"), generateLocaleDict("es", "Es"), "utf8");
fs.writeFileSync(path.join(fixturesDir, "locales", "fr.ts"), generateLocaleDict("fr", "Fr"), "utf8");
fs.writeFileSync(path.join(fixturesDir, "locales", "de.ts"), generateLocaleDict("de", "De"), "utf8");
console.log("All locale dictionaries generated!");
