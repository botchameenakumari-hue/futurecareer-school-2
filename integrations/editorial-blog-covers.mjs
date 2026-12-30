import { educationCoverKey } from './editorial-education-topics.mjs';
import { studyCoverKey } from './editorial-study-topics.mjs';
import { newCoverDescriptions, reviewedCoverKey } from './editorial-cover-topics.mjs';
/** Editorial cover selection for older generated blog packs. Artwork is shared
 * only across closely related subjects. Article-specific covers take priority. */
const covers = {
  ...newCoverDescriptions,
  semiconductor: 'A sapphire silicon wafer, inspection lamp and die layout on a cleanroom table',
  'cloud-infrastructure': 'A server rack, fiber cables and a network map in a bright operations room',
  'fashion-merchandising': 'Fabric swatches, a paper garment pattern and shears on a fashion studio table',
  'film-production': 'A film reel, splicing tools and editing strips beneath a work lamp',
  publishing: 'Blank proof sheets with red editing marks, a print roller and a bound book on a publisher’s desk',
  'interview-cyber': 'A laptop terminal beside servers with status lights and patch cables',
  'interview-testing': 'A laptop test screen, checklist and stopwatch on a workbench',  'interview-hospitality': 'A sunlit hotel reception with a brass bell and reservation book',
  'interview-logistics': 'Shipping containers and a route map at a warehouse dispatch desk',
  'interview-recruitment': 'Candidate folders and interview notes on a hiring desk',  engineering: 'Mechanical drawings, a caliper and a turbine model on a drafting table',
  medicine: 'A microscope and specimen slides on a laboratory bench',
  finance: 'An open ledger and calculator on a finance desk',
  humanities: 'Books and archive folders in a sunlit reading room',
  software: 'A laptop and circuit components on a software workbench',
  design: 'A sketchbook, camera and print samples on a design desk',
  business: 'A shop counter with parcels and a clipboard',
  aviation: 'A model aircraft and navigation charts overlooking a runway',
  college: 'A university courtyard with stone steps and books',
  'public-service': 'A civic building seen from a study desk with books',
  freelance: 'A tablet, notebook and client parcel in an independent studio',
  abroad: 'A globe and travel booklet beside a train window',
  interviews: 'A leather folio and chair in a sunlit interview room',
  skills: 'An open notebook and practical tools on a worktable',
  guidance: 'A branching garden path seen from above',
  workplace: 'A meeting table overlooking a city skyline',
  analytics: 'A data display and notebook beside a desk lamp',
  architecture: 'A building model, set square and rolled architectural plans',
  bioscience: 'Botanical specimens and glass vessels on a research bench',
  law: 'A brass balance and bound law books in a court library',
};
const topicRules = [
  ['architecture', /architect|urban-planning|gis-mapping|civil-engineering|cad-and-drafting|construction-management|interior-design/],
  ['bioscience', /biotechnolog|biochemistry|botany|zoology|genomic|genetics|bioinformatics|marine-biotech|fisheries|agri-business|agriculture/],
  ['medicine', /medical|nursing|pharmac|physiotherapy|clinical|health-science|healthcare|audiology|therapy|radiography|nutrition|neuroscience|paramedical|hospital/],
  ['analytics', /data-scien|data-analyst|business-analytics|business-analyst|business-intelligence|statistics|statistical|machine-learning|artificial-intelligence|decision-science/],
  ['software', /software|computer-science|computer-and-data|programming|coding|cloud|cyber|ethical-hacking|web-develop|embedded|vlsi|semiconductor|telecom|network-engineer|python|java-or|sql-skills|iot|erp-and-business/],
  ['aviation', /aviation|aircraft|airport|air-traffic|cabin-crew|aeronautical/],
  ['engineering', /engineering|engineer|mechatronics|manufacturing|instrumentation|industrial-automation|electrical-power|petroleum|renewable-energy/],
  ['law', /law-|legal|judicial|lawyer|criminology|compliance|taxation-and-transfer/],
  ['finance', /finance|financial|banking|accounting|accountant|commerce|bcom|acca|cfa|chartered-account|wealth-management|investment|stock-market|insurance|taxation|ca-as-a-career/],
  ['design', /design|animation|film|photography|graphic|fashion|jewellery|fine-arts|music|radio-jockey|voice-over|content-writing|copywriting|advertising|social-media|digital-marketing|editing-proofreading/],
  ['public-service', /government|upsc|ssc-|public-policy|civil-services|judicial-services|psu-|ugc-net|jrf-|defence-personnel/],
  ['freelance', /freelanc|solopreneur|independent-consult|start-a-business|startup|business-ideas|monetize-your-skills|family-business/],
  ['abroad', /study-abroad|studying-abroad|overseas-study|universities-abroad|foreign-universit/],
  ['business', /business|management|mba|marketing|sales-|human-resources|hr-|operations|logistics|supply-chain|retail|entrepreneur|e-commerce|ecommerce|consulting|product-manager/],
  ['interviews', /interview|job-search|job-offer|placement|salary-negotiation|resume|cv-|first-job/],
  ['skills', /skills|skill-|learn-|learning|aptitude|reasoning|communication|time-management|problem-solving/],
  ['college', /college|degree|university|graduat|courses|admission|after-12th|after-10th|class-12|class-10/],
];
const categoryCovers = {
  'ai-future':'analytics','career-change':'guidance','career-guidance':'guidance',
  'college-degrees':'college','freelancing-business':'freelance','government-jobs':'public-service',
  interviews:'interviews','job-search':'interviews','linkedin-networking':'workplace',
  'medical-careers':'medicine',parents:'college',resume:'interviews', 'salary-growth':'finance',
  'skill-roadmaps':'skills',skills:'skills','stream-selection':'college','study-abroad':'abroad',
  'portfolio-proof-of-work':'skills',
};
// Reviewed interview covers use the work of the profession as the subject.
const interviewCovers = {
  "why-did-you-choose-accounting-as-a-career-interview-answer-india": [
    "interview-accounting",
    "An open ledger, calculator and pencil on a wooden desk."
  ],
  "why-did-you-choose-ca-as-a-career-interview-answer-india": [
    "interview-accounting",
    "A ruled ledger and calculator sit beside a pencil and brass ruler."
  ],
  "why-did-you-choose-civil-engineering-as-a-career-interview-answer-india": [
    "interview-civil",
    "A bridge pier and exposed reinforcement appear above a structural drawing."
  ],
  "why-did-you-choose-cyber-security-as-a-career-interview-answer-india": [
    "interview-cyber",
    "A server rack and laptop in a dark equipment room."
  ],
  "why-did-you-choose-data-science-as-a-career-interview-answer-india": [
    "interview-data",
    "A scatter plot and printed charts sit beside a pencil."
  ],
  "why-did-you-choose-graphic-design-as-a-career-interview-answer-india": [
    "interview-design",
    "Printed geometric color studies and a ruler on a design desk."
  ],
  "why-did-you-choose-nursing-as-a-career-interview-answer-india": [
    "interview-nursing",
    "Folded nursing scrubs and a stethoscope beside a hospital window."
  ],
  "why-did-you-choose-law-as-a-career-interview-answer-india": [
    "interview-law",
    "An open law book and notes in a wood-panelled library."
  ],
  "why-did-you-choose-software-testing-or-qa-as-a-career-interview-answer-india": [
    "interview-testing",
    "A laptop interface beside a testing checklist and stopwatch."
  ],
  "why-did-you-choose-technical-writing-as-a-career-interview-answer-india": [
    "interview-writing",
    "An illustrated technical manual and a ruled notebook with a pencil."
  ]
};
const furtherInterviewCovers = {
  "why-did-you-choose-bpo-as-a-career-interview-answer-india": "bpo",
  "why-did-you-choose-business-analyst-as-a-career-interview-answer-india": "data-work",
  "why-did-you-choose-business-development-as-a-career-interview-answer-india": "workplace",
  "why-did-you-choose-business-management-as-a-career-interview-answer-india": "workplace",
  "why-did-you-choose-international-business-as-a-career-interview-answer-india": "workplace",
  "why-did-you-choose-sales-as-a-career-interview-answer-india": "workplace",
  "why-did-you-choose-finance-as-a-career-interview-answer-india": "finance",
  "why-did-you-choose-digital-marketing-as-a-career-interview-answer-india": "design",
  "why-did-you-choose-hotel-management-as-a-career-interview-answer-india": "interview-hospitality",
  "why-did-you-choose-logistics-as-a-career-interview-answer-india": "interview-logistics",
  "why-did-you-choose-mechanical-engineering-as-a-career-interview-answer-india": "engineering",
  "why-did-you-choose-pharmacy-as-a-career-interview-answer-india": "medicine",
  "why-did-you-choose-pharmacovigilance-as-a-career-interview-answer-india": "medicine",
  "why-did-you-choose-project-management-as-a-career-interview-answer-india": "work-planning",
  "why-did-you-choose-real-estate-as-a-career-interview-answer-india": "architecture",
  "why-did-you-choose-hr-as-a-career-interview-answer-india": "interview-recruitment",
  "why-did-you-choose-recruitment-as-a-career-interview-answer-india": "interview-recruitment",
  "why-did-you-choose-salesforce-as-a-career-interview-answer-india": "software",
  "why-did-you-choose-sap-as-a-career-interview-answer-india": "software",
  "why-did-you-choose-teaching-as-a-career-interview-answer-india": "teaching"
};
export function editorialBlogCover(category, slug) {
  if (category === 'interviews' && Object.hasOwn(interviewCovers, slug)) {
    const [key, alt] = interviewCovers[slug];
    const base = '/images/blog/editorial-covers/' + key;
    return { key, src: base + '.webp', social: base + '-social.jpg', alt, width: 720, height: 1080 };
  }
  if (category === 'career-change' && slug === 'it-to-non-it-career-switch-india') {
    const base = '/images/blog/editorial-covers/it-to-non-it';
    return {
      key: 'it-to-non-it', src: base + '.webp', social: base + '-social.jpg',
      alt: 'A lesson notebook lies open beside a closed laptop, showing knowledge put to work beyond the screen.',
      width: 768, height: 1152
    };
  }
  if (category === 'career-change' && slug === 'career-plateau-how-to-break-through-india') {
    const base = '/images/blog/editorial-covers/career-plateau';
    return {
      key: 'career-plateau', src: base + '.webp', social: base + '-social.jpg',
      alt: 'An open project plan rests on a stack of repeated workbooks, illustrating a shift in scope.',
      width: 768, height: 1152
    };
  }
  if (category === 'career-change' && slug === 'how-to-switch-from-service-company-to-product-company') {
    const base = '/images/blog/editorial-covers/service-to-product';
    return {
      key: 'service-to-product', src: base + '.webp', social: base + '-social.jpg',
      alt: 'A hand places a code component into a software interface beside technical plans.',
      width: 768, height: 1152
    };
  }
  if (category === 'interviews' && Object.hasOwn(furtherInterviewCovers, slug)) {
    const key = furtherInterviewCovers[slug];
    const base = '/images/blog/editorial-covers/' + key;
    const extra = {
      'interview-hospitality': 'A brass bell and reservation book at a hotel reception desk.',
      'interview-logistics': 'Shipping containers and a route map at a warehouse dispatch desk.',
      'interview-recruitment': 'Candidate portfolios and interview notes on a hiring desk.'
    };
    const large = key.startsWith('interview-') || Object.hasOwn(newCoverDescriptions, key);
    return { key, src: base + '.webp', social: base + '-social.jpg', alt: extra[key] || covers[key], width: large ? 720 : 512, height: large ? 1080 : 768 };
  }
  const reviewed = studyCoverKey(category, slug) || educationCoverKey(category, slug) || reviewedCoverKey(category, slug);
  if (reviewed && covers[reviewed]) {
    const base = '/images/blog/editorial-covers/' + reviewed;
    const large = Object.hasOwn(newCoverDescriptions, reviewed)
      || reviewed.startsWith('interview-')
      || ['semiconductor', 'cloud-infrastructure', 'fashion-merchandising', 'film-production', 'publishing'].includes(reviewed);
    return { key: reviewed, src: base + '.webp', social: base + '-social.jpg', alt: covers[reviewed], width: large ? 720 : 512, height: large ? 1080 : 768 };
  }
  let key;
  // Subject-specific exceptions avoid misleading broad keyword matches.
  if (/except-engineering-and-medical/.test(slug)) key = 'college';
  else if (/graphic-fashion-interior-design/.test(slug)) key = 'design';
  else if (/business-administration-careers-in-healthcare|mba-in-healthcare|mba-in-pharmaceutical/.test(slug)) key = 'workplace';
  else if (category === 'career-options') {
    key = topicRules.find(([, pattern]) => pattern.test(slug))?.[0] || 'guidance';
    if (key === 'business' && /mba|management|strategy|consulting|business-analyst/.test(slug) && !/retail|e-commerce|ecommerce|supply-chain/.test(slug)) key = 'workplace';
  } else if (['career-change', 'career-guidance', 'skill-roadmaps', 'skills', 'college-degrees'].includes(category)) {
    const subject = topicRules.slice(0, 9).find(([, pattern]) => pattern.test(slug))?.[0];
    key = subject || categoryCovers[category];
  } else key = categoryCovers[category];
  if (!key || !covers[key]) return null;
  const base = '/images/blog/editorial-covers/' + key;
  return { key, src: base + '.webp', social: base + '-social.jpg', alt: covers[key], width: 512, height: 768 };
}
