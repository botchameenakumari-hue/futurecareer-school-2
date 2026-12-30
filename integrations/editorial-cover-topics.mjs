/** Reviewed subject assignments for articles that previously fell back to a garden path.
 * Only exact slugs are shared. Unreviewed routes retain their existing selection.
 */
export const newCoverDescriptions = {
  'placement-report': 'A pencil circles the middle of a placement distribution on a college report',
  'degree-choice': 'Three illustrated course prospectuses lie beside an admissions sheet',
  'trade-training': 'A caliper, gear and copper coil rest on a technical drawing in a workshop',
  'subject-choice': 'A geometry compass and pressed plant specimen lie in an open exercise book',
  'family-guidance': 'A student and two adults discuss an open notebook at a home table',
  communication: 'A microphone and an open notebook sit beside a sound recorder',
  'data-work': 'A calculator and pencil rest on a ruled sheet with charts',
  collaboration: 'Two colleagues arrange paper prototypes at a shared studio table',
  'work-planning': 'A paper calendar with coloured schedule strips lies beside a ruler',
  'study-practice': 'An open textbook rests on a reading stand in a library alcove',
  'course-costs': 'College prospectuses, a calculator and a fee statement lie on a stone desk',
  'field-science': 'A terrain map, compass and rock cores on a field table',
  sports: 'A cricket bat and training equipment beside an athletics track',
  languages: 'An interpreter’s headset and notebooks overlooking a conference room',
  teaching: 'An open lesson book and teaching models in a classroom',
  'behavioural-science': 'Observation notebooks and overlapping research sketches on a desk',
  salon: 'Hair shears, brushes and colour samples at a salon station',
  astronomy: 'A telescope beneath the open dome of an observatory',
  wildlife: 'A wading bird and field notebook beside a wetland',
  forensics: 'A magnifying lamp examining a fingerprint slide in a laboratory',
  'skilled-trades': 'Insulated tools and a machined component on a workshop bench',
  'accessible-work': 'An adjustable worktable and clear wheelchair space in a studio',
  culinary: 'A plated dish, herbs and cookware in a professional kitchen',
  wellness: 'A yoga mat, blanket and blocks in a sunlit practice studio',
  'remote-work': 'A home workspace with a laptop and headset beside an open window',
  'return-to-work': 'An open portfolio, calendar and work bag beside a doorway',
  physics: 'A prism and optical instruments on a laboratory bench',
  mathematics: 'A compass and straightedge drawing geometric curves',
  safety: 'A hard hat, gloves and fire extinguisher beside a factory walkway',
  tourism: 'A travel planner’s desk overlooking an Indian railway platform',
  bpo: 'A headset and monitor at a contact-centre workstation',
  'colour-vision': 'Colour and texture swatches on a designer’s workbench',
  'visual-access': 'Fingertips reading a tactile braille display',
  'accessible-communication': 'Two colleagues discussing a shared visual display in a studio',
};

const assignments = {
  'career-options': {
    languages: ['anthropology-and-linguistics-careers-india','translation-interpretation-and-foreign-language-careers-india'],
    salon: ['beauty-makeup-hair-and-salon-careers-india'],
    'behavioural-science': ['behavioural-science-career-options-india','career-options-for-pcb-with-psychology','market-research-and-consumer-insights-careers-india','sociology-career-options-india'],
    design: ['career-in-public-relations-india','career-options-for-creative-people-india','is-youtube-a-good-career-in-india'],
    humanities: ['career-in-research-for-humanities-students-india','philosophy-career-options-india','is-archaeology-a-good-career-in-india'],
    architecture: ['career-options-after-b-arch-india','is-real-estate-a-good-career-in-india'],
    medicine: ['career-options-after-b-pharm-india','career-options-after-d-pharm-and-m-pharm-india','career-options-after-neet','public-health-and-epidemiology-careers-india'],
    college: ['career-options-after-ma-in-india','pcm-career-options-with-salary'],
    'return-to-work': ['career-options-for-housewives-and-stay-at-home-mothers-india'],
    physics: ['career-options-after-msc-physics-india'],
    mathematics: ['mathematics-career-options','careers-for-people-who-struggle-with-maths-india'],
    'accessible-work': ['career-options-for-students-with-disabilities-india','career-options-for-students-with-locomotor-disability-india'],
    'visual-access': ['career-options-for-blind-and-low-vision-students-india'],
    'colour-vision': ['colour-blindness-and-career-choice-india'],
    'accessible-communication': ['career-options-for-deaf-and-hard-of-hearing-students-india'],
    'field-science': ['environmental-science-career-options','geography-career-options','geology-career-options-india'],
    teaching: ['careers-for-people-who-love-to-teach-india','is-teaching-a-good-career-in-india'],
    sports: ['careers-in-cricket-and-other-sports-for-players-academies-trials-and-a-backup-plan-india','is-fitness-training-a-good-career-in-india','physical-education-career-options','sports-careers-other-than-playing-india','sports-science-and-exercise-careers-india'],
    forensics: ['detective-and-private-investigation-careers-india','forensic-science-career-options'],
    wildlife: ['careers-for-people-who-love-animals-and-wildlife-beyond-veterinary-india'],
    finance: ['economics-career-options-india','is-fintech-a-good-career-in-india'],
    astronomy: ['is-astronomy-a-good-career-in-india'],
    culinary: ['is-culinary-arts-and-chef-a-good-career-in-india'],
    software: ['is-game-development-a-good-career-in-india','is-it-a-good-career-in-india','is-sap-a-good-career-in-india'],
    engineering: ['is-robotics-a-good-career-in-india'],
    safety: ['fire-safety-and-hse-careers-india'],
    'skilled-trades': ['iti-and-skilled-trades-careers-india'],
    'public-service': ['ngo-and-social-sector-careers-india'],
    wellness: ['yoga-and-wellness-careers-india'],
    bpo: ['is-bpo-a-good-career-in-india'],
    tourism: ['travel-and-tourism-career-india','careers-that-involve-travel-india'],
    bioscience: ['homeopathy-unani-naturopathy-and-ayush-careers-beyond-bams-india','career-options-in-science'],
  },
  'career-change': {
    software: ['career-switch-tips-for-it-professionals-india','legacy-technology-professionals-mainframe-cobol-oracle-and-older-stack-moving-forward-india'],
    'return-to-work': ['rebuild-career-after-layoff-india','return-to-work-after-career-break-india'],
    'remote-work': ['switch-to-remote-work-career-india'],
    teaching: ['teacher-switching-to-corporate-training-or-business-roles-india'],
    design: ['sales-to-marketing-career-switch-india'],
    skills: ['upskilling-for-career-change-india'],
  },
  'career-guidance': {
    'behavioural-science': ['career-guidance-questionnaire-for-students-how-to-design-and-use-india'],
    college: ['career-options-after-failing-12th-india','career-plan-for-college-students-first-year-to-final-year-india','confused-about-your-career-after-graduation-how-to-decide-step-by-step-india','i-am-confused-about-my-career-after-10th','what-to-do-after-failing-degree-subjects-or-having-backlogs-india'],
    workplace: ['career-planning-and-career-development-in-organisations-explained-india','problems-graduates-face-in-the-first-year-of-work-and-how-to-handle-them-india'],
    teaching: ['how-to-run-a-career-guidance-session-or-seminar-for-students-india','how-to-set-up-a-career-guidance-cell-in-a-school-or-college-india','role-of-teachers-in-career-guidance-india','science-olympiads-and-talent-exams-career-value-and-how-to-prepare-india'],
    languages: ['emcee-script-and-invitation-for-a-career-guidance-programme-india','essay-or-speech-on-choosing-a-career-india','how-to-write-a-report-on-a-career-guidance-programme-in-school-india'],
    'public-service': ['government-career-guidance-services-and-portals-india'],
    skills: ['how-to-choose-a-career-based-on-your-skills-india'],
    interviews: ['how-to-ask-someone-for-career-advice-india'],
  },
};

// Reviewed cross-category matches for subjects that previously used a broad cover.
const crossCategoryCovers = {
  "tourism": [
    "career-options/mba-in-hospitality-tourism-and-aviation-management-careers-india"
  ],
  "software": [
    "college-degrees/computer-courses-for-ca-law-pharmacy-and-mba-students-india",
    "career-options/technical-support-and-application-support-engineer-career-path-india",
    "college-degrees/sap-and-erp-courses-for-non-it-arts-and-engineering-students-india",
    "college-degrees/free-ai-courses-for-engineering-and-high-school-students-india",
    "college-degrees/ai-courses-for-commerce-and-arts-students-india",
    "college-degrees/bca-for-arts-and-commerce-students-india",
    "skills/skills-required-for-web-and-mobile-app-developers-india",
    "skills/online-certification-courses-for-cse-students-india-skills-and-pay",
    "freelancing-business/typing-and-data-entry-work-in-india-what-is-real-and-what-is-a-scam"
  ],
  "workplace": [
    "college-degrees/mba-options-for-bca-computer-science-commerce-and-medical-graduates-india",
    "career-options/mba-for-engineers-moving-into-management-mechanical-civil-electrical-india",
    "career-options/sales-engineer-application-engineer-and-technical-sales-careers-india",
    "skills/skills-required-for-a-consulting-career-india",
    "skills/skills-required-for-business-development-executive-india",
    "skills/business-acumen-and-management-skills-india",
    "college-degrees/mba-finance-vs-marketing-india",
    "career-options/engineering-career-progression-from-graduate-trainee-to-manager-india"
  ],
  "placement-report": [
    "salary-growth/salary-by-degree"
  ],
  "degree-choice": [
    "college-degrees/bba-vs-bcom-india-which-to-choose-after-12th",
    "college-degrees/cfa-vs-mba-finance-which-path-india"
  ],
  "design": [
    "skills/content-marketing-vs-seo-career-india",
    "skills/graphic-design-vs-ui-ux-design-career-india",
    "skills/how-long-does-it-take-to-learn-digital-marketing-india",
    "skills/skills-required-for-digital-marketing-india",
    "skills/digital-marketing-vs-data-analytics-career-india",
    "career-options/mba-marketing-career-path-india",
    "freelancing-business/content-creator-income-india",
    "freelancing-business/creator-economy-india-career-opportunities"
  ],
  "data-work": [
    "skills/how-to-find-which-skills-are-in-demand-in-india",
    "career-options/career-objective-for-mba-freshers-india"
  ],
  "teaching": [
    "skills/skills-for-teacher-resume-fresher-india",
    "career-options/education-administration-and-school-management-careers-india",
    "career-options/teaching-career-after-mba-india",
    "freelancing-business/how-to-start-a-skill-training-centre-india-what-to-check-first"
  ],
  "behavioural-science": [
    "skills/skills-required-for-psychology-careers-india",
    "skills/how-to-improve-decision-making-skills-india",
    "skills/stress-and-coping-skills-for-students-and-freshers-india"
  ],
  "communication": [
    "skills/personality-development-course-for-students-india",
    "skills/professional-etiquette-and-business-attire-in-the-workplace-india",
    "skills/key-skills-for-hr-fresher-india"
  ],
  "architecture": [
    "career-options/careers-for-people-with-strong-visual-and-spatial-skills-india",
    "career-options/mba-in-real-estate-and-infrastructure-management-careers-india"
  ],
  "field-science": [
    "skills/green-skills-and-green-jobs-india"
  ],
  "public-service": [
    "skills/skills-required-for-history-and-political-science-careers-india",
    "skills/skill-india-nsdc-and-government-skill-programmes-india",
    "career-options/mba-in-rural-management-and-development-careers-india"
  ],
  "work-planning": [
    "skills/skills-required-for-logistics-and-supply-chain-careers-india"
  ],
  "languages": [
    "career-options/sound-engineering-and-audio-production-careers-india",
    "skills/how-to-build-vocabulary-skills-english-india"
  ],
  "interview-hospitality": [
    "career-options/hotel-management-career-india-scope-and-salary"
  ],
  "return-to-work": [
    "career-options/mba-after-career-break-or-gap-india"
  ],
  "guidance": [
    "career-options/mba-for-career-switchers-india"
  ],
  "bioscience": [
    "career-options/mba-in-agribusiness-career-paths-india"
  ],
  "engineering": [
    "career-options/mba-in-energy-and-power-management-careers-india"
  ],
  "medicine": [
    "career-options/mba-in-healthcare-and-hospital-management-careers-india",
    "career-options/mba-in-pharmaceutical-management-career-india"
  ],
  "humanities": [
    "career-options/research-and-phd-career-after-an-mba-india"
  ],
  "analytics": [
    "career-options/risk-management-and-business-continuity-careers-india",
    "career-options/domain-specific-business-analyst-careers-banking-insurance-healthcare-and-retail-india"
  ],
  "study-practice": [
    "career-options/career-goals-essay-for-mba-admission-india"
  ],
  "subject-choice": [
    "career-options/pcb-career-options-other-than-medical",
    "college-degrees/hotel-management-and-nursing-courses-for-commerce-students-india"
  ],
  "interview-logistics": [
    "freelancing-business/import-export-business-in-india-careers-and-how-to-start"
  ],
  "business": [
    "freelancing-business/business-ideas-for-students",
    "freelancing-business/business-plan-for-students-simple-one-page-india",
    "freelancing-business/family-business-vs-job-vs-startup-india",
    "freelancing-business/starting-a-business-vs-job-india-which-is-better"
  ],
  "skills": [
    "skills/how-to-improve-email-writing-skills-for-work-india",
    "skills/how-to-improve-writing-skills-india"
  ],
  "interview-cyber": [
    "career-options/is-ethical-hacking-a-good-career-in-india",
    "skills/skills-required-for-cyber-security-careers-india"
  ],
  "interview-testing": [
    "skills/skills-required-for-software-testing-careers-india"
  ],
  "semiconductor": [
    "career-options/vlsi-chip-design-and-semiconductor-careers-india"
  ],
  "cloud-infrastructure": [
    "career-options/is-cloud-engineer-a-good-career-in-india",
    "skill-roadmaps/cloud-computing-career-skills-india",
    "career-options/telecom-and-5g-career-options-india"
  ],
  "fashion-merchandising": [
    "career-options/fashion-business-and-merchandising-careers-india",
    "career-options/career-objective-for-graphic-fashion-interior-design-freshers"
  ],
  "film-production": [
    "career-options/film-and-video-production-careers-india"
  ],
  "publishing": [
    "career-options/editing-proofreading-and-publishing-careers-india",
    "career-options/is-content-writing-a-good-career-in-india",
    "career-options/content-writing-vs-copywriting-career-india"
  ]
};

const byRoute = new Map();
for (const [key, routes] of Object.entries(crossCategoryCovers)) {
  for (const route of routes) byRoute.set(route, key);
}
for (const [category, groups] of Object.entries(assignments)) {
  for (const [key, slugs] of Object.entries(groups)) {
    for (const slug of slugs) {
      const route = category + '/' + slug;
      if (byRoute.has(route)) throw new Error('Duplicate editorial cover assignment: ' + route);
      byRoute.set(route, key);
    }
  }
}
export function reviewedCoverKey(category, slug) {
  return byRoute.get(category + '/' + slug);
}
