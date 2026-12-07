export interface JobRoleProfile {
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
  {
    jobCode: "JOB-1001",
    title: "IC1 Engineering Specialist",
    department: "Engineering",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Engineering Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1002",
    title: "IC2 Engineering Specialist",
    department: "Engineering",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Engineering Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1003",
    title: "IC3 Engineering Specialist",
    department: "Engineering",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Engineering Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1004",
    title: "IC4 Engineering Specialist",
    department: "Engineering",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Engineering Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1005",
    title: "IC5 Engineering Specialist",
    department: "Engineering",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Engineering Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1006",
    title: "M1 Engineering Leader",
    department: "Engineering",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Engineering Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1007",
    title: "M2 Engineering Leader",
    department: "Engineering",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Engineering Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1008",
    title: "M3 Engineering Leader",
    department: "Engineering",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Engineering Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1009",
    title: "D1 Engineering Leader",
    department: "Engineering",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Engineering Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1010",
    title: "VP Engineering Leader",
    department: "Engineering",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Engineering Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1011",
    title: "IC1 Product Specialist",
    department: "Product",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Product Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1012",
    title: "IC2 Product Specialist",
    department: "Product",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Product Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1013",
    title: "IC3 Product Specialist",
    department: "Product",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Product Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1014",
    title: "IC4 Product Specialist",
    department: "Product",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Product Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1015",
    title: "IC5 Product Specialist",
    department: "Product",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Product Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1016",
    title: "M1 Product Leader",
    department: "Product",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Product Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1017",
    title: "M2 Product Leader",
    department: "Product",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Product Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1018",
    title: "M3 Product Leader",
    department: "Product",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Product Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1019",
    title: "D1 Product Leader",
    department: "Product",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Product Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1020",
    title: "VP Product Leader",
    department: "Product",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Product Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1021",
    title: "IC1 Quality Assurance Specialist",
    department: "Quality Assurance",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Quality Assurance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1022",
    title: "IC2 Quality Assurance Specialist",
    department: "Quality Assurance",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Quality Assurance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1023",
    title: "IC3 Quality Assurance Specialist",
    department: "Quality Assurance",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Quality Assurance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1024",
    title: "IC4 Quality Assurance Specialist",
    department: "Quality Assurance",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Quality Assurance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1025",
    title: "IC5 Quality Assurance Specialist",
    department: "Quality Assurance",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Quality Assurance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1026",
    title: "M1 Quality Assurance Leader",
    department: "Quality Assurance",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Quality Assurance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1027",
    title: "M2 Quality Assurance Leader",
    department: "Quality Assurance",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Quality Assurance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1028",
    title: "M3 Quality Assurance Leader",
    department: "Quality Assurance",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Quality Assurance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1029",
    title: "D1 Quality Assurance Leader",
    department: "Quality Assurance",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Quality Assurance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1030",
    title: "VP Quality Assurance Leader",
    department: "Quality Assurance",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Quality Assurance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1031",
    title: "IC1 Information Security Specialist",
    department: "Information Security",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Information Security Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1032",
    title: "IC2 Information Security Specialist",
    department: "Information Security",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Information Security Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1033",
    title: "IC3 Information Security Specialist",
    department: "Information Security",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Information Security Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1034",
    title: "IC4 Information Security Specialist",
    department: "Information Security",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Information Security Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1035",
    title: "IC5 Information Security Specialist",
    department: "Information Security",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Information Security Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1036",
    title: "M1 Information Security Leader",
    department: "Information Security",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Information Security Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1037",
    title: "M2 Information Security Leader",
    department: "Information Security",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Information Security Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1038",
    title: "M3 Information Security Leader",
    department: "Information Security",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Information Security Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1039",
    title: "D1 Information Security Leader",
    department: "Information Security",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Information Security Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1040",
    title: "VP Information Security Leader",
    department: "Information Security",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Information Security Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1041",
    title: "IC1 Human Resources Specialist",
    department: "Human Resources",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Human Resources Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1042",
    title: "IC2 Human Resources Specialist",
    department: "Human Resources",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Human Resources Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1043",
    title: "IC3 Human Resources Specialist",
    department: "Human Resources",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Human Resources Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1044",
    title: "IC4 Human Resources Specialist",
    department: "Human Resources",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Human Resources Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1045",
    title: "IC5 Human Resources Specialist",
    department: "Human Resources",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Human Resources Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1046",
    title: "M1 Human Resources Leader",
    department: "Human Resources",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Human Resources Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1047",
    title: "M2 Human Resources Leader",
    department: "Human Resources",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Human Resources Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1048",
    title: "M3 Human Resources Leader",
    department: "Human Resources",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Human Resources Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1049",
    title: "D1 Human Resources Leader",
    department: "Human Resources",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Human Resources Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1050",
    title: "VP Human Resources Leader",
    department: "Human Resources",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Human Resources Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1051",
    title: "IC1 Finance Specialist",
    department: "Finance",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Finance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1052",
    title: "IC2 Finance Specialist",
    department: "Finance",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Finance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1053",
    title: "IC3 Finance Specialist",
    department: "Finance",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Finance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1054",
    title: "IC4 Finance Specialist",
    department: "Finance",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Finance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1055",
    title: "IC5 Finance Specialist",
    department: "Finance",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Finance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1056",
    title: "M1 Finance Leader",
    department: "Finance",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Finance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1057",
    title: "M2 Finance Leader",
    department: "Finance",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Finance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1058",
    title: "M3 Finance Leader",
    department: "Finance",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Finance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1059",
    title: "D1 Finance Leader",
    department: "Finance",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Finance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1060",
    title: "VP Finance Leader",
    department: "Finance",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Finance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1061",
    title: "IC1 Legal & Compliance Specialist",
    department: "Legal & Compliance",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Legal & Compliance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1062",
    title: "IC2 Legal & Compliance Specialist",
    department: "Legal & Compliance",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Legal & Compliance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1063",
    title: "IC3 Legal & Compliance Specialist",
    department: "Legal & Compliance",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Legal & Compliance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1064",
    title: "IC4 Legal & Compliance Specialist",
    department: "Legal & Compliance",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Legal & Compliance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1065",
    title: "IC5 Legal & Compliance Specialist",
    department: "Legal & Compliance",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Legal & Compliance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1066",
    title: "M1 Legal & Compliance Leader",
    department: "Legal & Compliance",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Legal & Compliance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1067",
    title: "M2 Legal & Compliance Leader",
    department: "Legal & Compliance",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Legal & Compliance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1068",
    title: "M3 Legal & Compliance Leader",
    department: "Legal & Compliance",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Legal & Compliance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1069",
    title: "D1 Legal & Compliance Leader",
    department: "Legal & Compliance",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Legal & Compliance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1070",
    title: "VP Legal & Compliance Leader",
    department: "Legal & Compliance",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Legal & Compliance Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1071",
    title: "IC1 Sales Specialist",
    department: "Sales",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Sales Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1072",
    title: "IC2 Sales Specialist",
    department: "Sales",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Sales Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1073",
    title: "IC3 Sales Specialist",
    department: "Sales",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Sales Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1074",
    title: "IC4 Sales Specialist",
    department: "Sales",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Sales Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1075",
    title: "IC5 Sales Specialist",
    department: "Sales",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Sales Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1076",
    title: "M1 Sales Leader",
    department: "Sales",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Sales Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1077",
    title: "M2 Sales Leader",
    department: "Sales",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Sales Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1078",
    title: "M3 Sales Leader",
    department: "Sales",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Sales Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1079",
    title: "D1 Sales Leader",
    department: "Sales",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Sales Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1080",
    title: "VP Sales Leader",
    department: "Sales",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Sales Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1081",
    title: "IC1 Customer Success Specialist",
    department: "Customer Success",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Customer Success Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1082",
    title: "IC2 Customer Success Specialist",
    department: "Customer Success",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Customer Success Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1083",
    title: "IC3 Customer Success Specialist",
    department: "Customer Success",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Customer Success Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1084",
    title: "IC4 Customer Success Specialist",
    department: "Customer Success",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Customer Success Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1085",
    title: "IC5 Customer Success Specialist",
    department: "Customer Success",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Customer Success Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1086",
    title: "M1 Customer Success Leader",
    department: "Customer Success",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Customer Success Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1087",
    title: "M2 Customer Success Leader",
    department: "Customer Success",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Customer Success Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1088",
    title: "M3 Customer Success Leader",
    department: "Customer Success",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Customer Success Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1089",
    title: "D1 Customer Success Leader",
    department: "Customer Success",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Customer Success Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1090",
    title: "VP Customer Success Leader",
    department: "Customer Success",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Customer Success Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1091",
    title: "IC1 Marketing Specialist",
    department: "Marketing",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Marketing Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1092",
    title: "IC2 Marketing Specialist",
    department: "Marketing",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Marketing Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1093",
    title: "IC3 Marketing Specialist",
    department: "Marketing",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Marketing Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1094",
    title: "IC4 Marketing Specialist",
    department: "Marketing",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Marketing Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1095",
    title: "IC5 Marketing Specialist",
    department: "Marketing",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Marketing Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1096",
    title: "M1 Marketing Leader",
    department: "Marketing",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Marketing Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1097",
    title: "M2 Marketing Leader",
    department: "Marketing",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Marketing Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1098",
    title: "M3 Marketing Leader",
    department: "Marketing",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Marketing Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1099",
    title: "D1 Marketing Leader",
    department: "Marketing",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Marketing Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1100",
    title: "VP Marketing Leader",
    department: "Marketing",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Marketing Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1101",
    title: "IC1 DevOps & Infrastructure Specialist",
    department: "DevOps & Infrastructure",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "DevOps & Infrastructure Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1102",
    title: "IC2 DevOps & Infrastructure Specialist",
    department: "DevOps & Infrastructure",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "DevOps & Infrastructure Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1103",
    title: "IC3 DevOps & Infrastructure Specialist",
    department: "DevOps & Infrastructure",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "DevOps & Infrastructure Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1104",
    title: "IC4 DevOps & Infrastructure Specialist",
    department: "DevOps & Infrastructure",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "DevOps & Infrastructure Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1105",
    title: "IC5 DevOps & Infrastructure Specialist",
    department: "DevOps & Infrastructure",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "DevOps & Infrastructure Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1106",
    title: "M1 DevOps & Infrastructure Leader",
    department: "DevOps & Infrastructure",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "DevOps & Infrastructure Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1107",
    title: "M2 DevOps & Infrastructure Leader",
    department: "DevOps & Infrastructure",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "DevOps & Infrastructure Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1108",
    title: "M3 DevOps & Infrastructure Leader",
    department: "DevOps & Infrastructure",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "DevOps & Infrastructure Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1109",
    title: "D1 DevOps & Infrastructure Leader",
    department: "DevOps & Infrastructure",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "DevOps & Infrastructure Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1110",
    title: "VP DevOps & Infrastructure Leader",
    department: "DevOps & Infrastructure",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "DevOps & Infrastructure Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1111",
    title: "IC1 Executive Office Specialist",
    department: "Executive Office",
    level: "IC1",
    minBaseSalary: 63000,
    midBaseSalary: 75600,
    maxBaseSalary: 91350,
    bonusTargetPercentage: 7,
    equityTargetShares: 500,
    minimumExperienceYears: 0,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Executive Office Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1112",
    title: "IC2 Executive Office Specialist",
    department: "Executive Office",
    level: "IC2",
    minBaseSalary: 81000,
    midBaseSalary: 97200,
    maxBaseSalary: 117450,
    bonusTargetPercentage: 9,
    equityTargetShares: 1000,
    minimumExperienceYears: 2,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Executive Office Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1113",
    title: "IC3 Executive Office Specialist",
    department: "Executive Office",
    level: "IC3",
    minBaseSalary: 99000,
    midBaseSalary: 118800,
    maxBaseSalary: 143550,
    bonusTargetPercentage: 11,
    equityTargetShares: 1500,
    minimumExperienceYears: 4,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Executive Office Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1114",
    title: "IC4 Executive Office Specialist",
    department: "Executive Office",
    level: "IC4",
    minBaseSalary: 117000,
    midBaseSalary: 140400,
    maxBaseSalary: 169650,
    bonusTargetPercentage: 13,
    equityTargetShares: 2000,
    minimumExperienceYears: 6,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Executive Office Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1115",
    title: "IC5 Executive Office Specialist",
    department: "Executive Office",
    level: "IC5",
    minBaseSalary: 135000,
    midBaseSalary: 162000,
    maxBaseSalary: 195750,
    bonusTargetPercentage: 15,
    equityTargetShares: 2500,
    minimumExperienceYears: 8,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Executive Office Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Bachelor's Degree in related field"
  },
  {
    jobCode: "JOB-1116",
    title: "M1 Executive Office Leader",
    department: "Executive Office",
    level: "M1",
    minBaseSalary: 153000,
    midBaseSalary: 183600,
    maxBaseSalary: 221850,
    bonusTargetPercentage: 17,
    equityTargetShares: 3000,
    minimumExperienceYears: 10,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Executive Office Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1117",
    title: "M2 Executive Office Leader",
    department: "Executive Office",
    level: "M2",
    minBaseSalary: 171000,
    midBaseSalary: 205200,
    maxBaseSalary: 247950,
    bonusTargetPercentage: 19,
    equityTargetShares: 3500,
    minimumExperienceYears: 12,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Executive Office Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1118",
    title: "M3 Executive Office Leader",
    department: "Executive Office",
    level: "M3",
    minBaseSalary: 189000,
    midBaseSalary: 226800,
    maxBaseSalary: 274050,
    bonusTargetPercentage: 21,
    equityTargetShares: 4000,
    minimumExperienceYears: 14,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Executive Office Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1119",
    title: "D1 Executive Office Leader",
    department: "Executive Office",
    level: "D1",
    minBaseSalary: 207000,
    midBaseSalary: 248400,
    maxBaseSalary: 300150,
    bonusTargetPercentage: 23,
    equityTargetShares: 4500,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Executive Office Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
  {
    jobCode: "JOB-1120",
    title: "VP Executive Office Leader",
    department: "Executive Office",
    level: "VP",
    minBaseSalary: 225000,
    midBaseSalary: 270000,
    maxBaseSalary: 326250,
    bonusTargetPercentage: 25,
    equityTargetShares: 5000,
    minimumExperienceYears: 15,
    coreCompetencies: [
      "Cross-functional communication and executive presentation",
      "Strategic roadmap execution and timeline stewardship",
      "Enterprise security protocol compliance and data hygiene",
      "Continuous performance improvement and stakeholder empathy"
    ],
    technicalSkills: [
      "Executive Office Domain Expertise",
      "Modern Workflow Tools",
      "Analytical Decision Making",
      "RESTful API & Cloud Architectures"
    ],
    educationRequirement: "Master's Degree or Equivalent Experience"
  },
];
