import sharp from 'sharp';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {render} from './create-pharmacy-explainers.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public');
export const designs=[
  {
    "kicker": "ACTUARIAL WORKFORCE",
    "title": "Read the workforce figures by date",
    "intro": "A headcount and a future target answer different questions.",
    "kind": "stats",
    "items": [
      [
        "761",
        "Qualified actuaries · March 2025",
        "Reported by the Ministry of Finance in a Rajya Sabha answer."
      ],
      [
        "25,000",
        "2030 target · stated in 2023",
        "A conference target for the professional base, not a count of open jobs."
      ]
    ],
    "end": "Check current insurance, reinsurance and analytics vacancies separately.",
    "route": "/blog/career-options/actuarial-science-careers/",
    "src": "/images/blog/career-options/actuarial-science-careers/actuarial-demand-signals.webp",
    "mobile": "/images/blog/career-options/actuarial-science-careers/actuarial-demand-signals-mobile.webp"
  },
  {
    "kicker": "UPSC · TWO COHORTS",
    "title": "Keep the exam cohorts separate",
    "intro": "The 2025 overall process and 2022 optional results describe different groups.",
    "kind": "stats",
    "items": [
      [
        "5,76,793",
        "CSE 2025 · appeared in Prelims",
        "9,37,876 applied."
      ],
      [
        "14,161",
        "CSE 2025 · qualified for Mains",
        "2,736 qualified for the personality test."
      ],
      [
        "958",
        "CSE 2025 · recommended",
        "This is a cross-stage count, not an optional-subject pass rate."
      ],
      [
        "8 of 54",
        "English Literature · CSE Main 2022",
        "14.8% of those who appeared with the optional were recommended."
      ]
    ],
    "end": "A small historical cohort cannot predict your own result.",
    "route": "/blog/career-options/career-after-ba-english-literature-india/",
    "src": "/images/blog/career-options/career-after-ba-english-literature-india/career-after-ba-english-literature-india-comparison-civil-services-upsc-state.webp",
    "mobile": "/images/blog/career-options/career-after-ba-english-literature-india/career-after-ba-english-literature-india-comparison-civil-services-upsc-state-mobile.webp"
  },
  {
    "kicker": "UPSC · TWO COHORTS",
    "title": "Keep the exam cohorts separate",
    "intro": "The 2025 overall process and 2022 optional results describe different groups.",
    "kind": "stats",
    "items": [
      [
        "5,76,793",
        "CSE 2025 · appeared in Prelims",
        "9,37,876 applied."
      ],
      [
        "14,161",
        "CSE 2025 · qualified for Mains",
        "2,736 qualified for the personality test."
      ],
      [
        "958",
        "CSE 2025 · recommended",
        "This is a cross-stage count, not an optional-subject pass rate."
      ],
      [
        "38 of 636",
        "History · CSE Main 2022",
        "6.0% of those who appeared with the optional were recommended."
      ]
    ],
    "end": "The optional result is historical evidence, not a forecast.",
    "route": "/blog/career-options/career-after-ba-history-india/",
    "src": "/images/blog/career-options/career-after-ba-history-india/career-after-ba-history-india-comparison-civil-services-upsc-state.webp",
    "mobile": "/images/blog/career-options/career-after-ba-history-india/career-after-ba-history-india-comparison-civil-services-upsc-state-mobile.webp"
  },
  {
    "kicker": "VETERINARY PRACTICE",
    "title": "Compare the setting and the work",
    "intro": "Both routes use veterinary training with different daily demands.",
    "kind": "pairs",
    "items": [
      [
        "Livestock practice",
        "Work across farms",
        "Consider herd health, travel, animal handling and communication with owners."
      ],
      [
        "Companion-animal practice",
        "Work in a clinic",
        "Consider consultations, diagnostic work, surgery support and follow-up conversations."
      ],
      [
        "Before choosing",
        "Observe the workload",
        "Ask practitioners about hours, equipment, supervision and the local caseload."
      ]
    ],
    "end": "Compare the actual role and setting before choosing a placement.",
    "route": "/blog/career-options/is-veterinary-a-good-career/",
    "src": "/images/blog/career-options/is-veterinary-a-good-career/is-veterinary-a-good-career-asymmetrical-livestock-medicine-pet-practice.webp",
    "mobile": "/images/blog/career-options/is-veterinary-a-good-career/is-veterinary-a-good-career-asymmetrical-livestock-medicine-pet-practice-mobile.webp"
  },
  {
    "kicker": "JUNIOR DEVELOPER EVIDENCE",
    "title": "Show what you can do today",
    "intro": "Hiring signals are more useful when tied to a concrete sample.",
    "kind": "pairs",
    "items": [
      [
        "Entry hiring",
        "Ship a small feature",
        "Show a working change, tests and the decisions you made."
      ],
      [
        "Skills screen",
        "Explain the fundamentals",
        "Discuss data structures, debugging and trade-offs in your own project."
      ],
      [
        "AI fluency",
        "Review generated code",
        "Check correctness and security, then explain what you changed and why."
      ]
    ],
    "end": "Use current vacancies to check which skills a particular employer tests.",
    "route": "/blog/ai-future/software-developer-career-future-with-ai-india/",
    "src": "/images/blog/ai-future/software-developer-career-future-with-ai-india/software-developer-career-future-with-ai-india-comparison-honest-junior-developer-picture.webp",
    "mobile": "/images/blog/ai-future/software-developer-career-future-with-ai-india/software-developer-career-future-with-ai-india-comparison-honest-junior-developer-picture-mobile.webp"
  },
  {
    "kicker": "CAREER EXPERIMENT",
    "title": "Test a direction before committing",
    "intro": "A short experiment can answer a specific question about fit.",
    "kind": "flow",
    "items": [
      [
        "Choose",
        "Pick a realistic task",
        "Select a task from a role you are considering."
      ],
      [
        "Produce",
        "Finish one output",
        "Set a small deadline and make a sample someone can review."
      ],
      [
        "Review",
        "Notice the friction",
        "Ask for feedback and record which parts held your attention."
      ],
      [
        "Decide",
        "Continue or adjust",
        "Use the evidence to choose the next experiment."
      ]
    ],
    "end": "Keep the test affordable and reversible.",
    "route": "/blog/career-guidance/how-to-plan-your-career-path-after-graduation-india/",
    "src": "/images/blog/career-guidance/plan-after-graduation/test.webp",
    "mobile": "/images/blog/career-guidance/plan-after-graduation/test-mobile.webp"
  },
  {
    "kicker": "BIOTECH POLICY · INDIA",
    "title": "Separate announcements from spending",
    "intro": "Policy, outlay, investment and payments measure different things.",
    "kind": "stats",
    "max": 200,
    "unit": " bn USD",
    "items": [
      [
        "2024",
        "BioE3 policy approved",
        "The Cabinet approved the biomanufacturing policy in August 2024."
      ],
      [
        "₹10,000 crore",
        "Biopharma SHAKTI outlay",
        "Announced for five years in the 2026–27 budget."
      ],
      [
        "₹46,744 crore",
        "Pharma PLI investment",
        "Cumulative investment by 30 June 2026. The scheme outlay is ₹15,000 crore."
      ],
      [
        "₹6,662 crore",
        "Pharma PLI incentives paid",
        "Cumulative disbursement by 30 June 2026. This differs from investment."
      ]
    ],
    "end": "Look for funded facilities and live roles before inferring hiring demand.",
    "route": "/blog/career-options/biotechnology-career-scope-and-future/",
    "src": "/images/blog/career-options/biotechnology-career-scope-and-future/biotechnology-career-scope-and-future-stat-policy-money-behind-hiring.webp",
    "mobile": "/images/blog/career-options/biotechnology-career-scope-and-future/biotechnology-career-scope-and-future-stat-policy-money-behind-hiring-mobile.webp"
  },
  {
    "kicker": "ENGLISH LITERATURE ROUTES",
    "title": "Follow the work that uses close reading",
    "intro": "The same degree can support different kinds of work.",
    "kind": "grid",
    "items": [
      [
        "Text and publishing",
        "Edit and verify",
        "Test an editing sample against a publication brief."
      ],
      [
        "Communication",
        "Write for an audience",
        "Compare an internal message with task-based product documentation."
      ],
      [
        "Teaching",
        "Check qualifications",
        "Read the current requirements for the level you want to teach."
      ],
      [
        "Public service",
        "Check the exam route",
        "Verify eligibility and test your preparation plan before committing."
      ]
    ],
    "end": "Compare entry requirements and a first work sample for each route.",
    "route": "/blog/career-options/career-after-ba-english-literature-india/",
    "src": "/images/blog/career-options/career-after-ba-english-literature-india/career-after-ba-english-literature-india-at-a-glance-summary.webp",
    "mobile": "/images/blog/career-options/career-after-ba-english-literature-india/career-after-ba-english-literature-india-at-a-glance-summary-mobile.webp"
  },
  {
    "kicker": "BSC COMPUTER SCIENCE",
    "title": "Match the route to its entry test",
    "intro": "Private hiring and formal recruitment can use different gates.",
    "kind": "pairs",
    "items": [
      [
        "Private software",
        "Show a working project",
        "Compare role descriptions, coding tests and the evidence you can demonstrate."
      ],
      [
        "Further study",
        "Check programme entry",
        "Review MCA, MSc or M.Tech prerequisites, curriculum and costs."
      ],
      [
        "Public recruitment",
        "Read the notice",
        "Confirm the degree, exam and application rules for the specific post."
      ]
    ],
    "end": "Choose the next step around the gap between your evidence and the target role.",
    "route": "/blog/career-options/career-after-bsc-computer-science/",
    "src": "/images/blog/career-options/career-after-bsc-computer-science/career-after-bsc-computer-science-at-a-glance-summary.webp",
    "mobile": "/images/blog/career-options/career-after-bsc-computer-science/career-after-bsc-computer-science-at-a-glance-summary-mobile.webp"
  },
  {
    "kicker": "ELECTRICAL ENGINEERING",
    "title": "Group routes by the work involved",
    "intro": "Compare daily tasks, entry rules and evidence of skill.",
    "kind": "grid",
    "items": [
      [
        "Public systems",
        "Check recruitment",
        "Explore utilities, railways and PSUs using current notices."
      ],
      [
        "Energy and infrastructure",
        "Study the system",
        "Compare grid integration, protection and project engineering."
      ],
      [
        "Product work",
        "Test a component",
        "Explore EV drives, controls, embedded systems or VLSI."
      ],
      [
        "Further study",
        "Name the gap",
        "Check whether a specialisation supports a specific technical or research goal."
      ]
    ],
    "end": "Build a small project aligned with the role you want to investigate.",
    "route": "/blog/career-options/career-after-electrical-engineering-in-india/",
    "src": "/images/blog/career-options/career-after-electrical-engineering-in-india/career-after-electrical-engineering-in-india-at-a-glance-summary.webp",
    "mobile": "/images/blog/career-options/career-after-electrical-engineering-in-india/career-after-electrical-engineering-in-india-at-a-glance-summary-mobile.webp"
  },
  {
    "kicker": "RENEWABLE ENERGY WORK",
    "title": "Follow the grid and project decisions",
    "intro": "Three work areas connect generation to reliable supply.",
    "kind": "flow",
    "items": [
      [
        "Grid integration",
        "Check network effects",
        "Study load flow, protection and monitoring at the connection point."
      ],
      [
        "Project engineering",
        "Coordinate delivery",
        "Review design, commissioning and site interfaces."
      ],
      [
        "Storage",
        "Manage the battery interface",
        "Check control, safety and how stored energy is dispatched."
      ]
    ],
    "end": "Choose one stage and build a supervised simulation or project sample.",
    "route": "/blog/career-options/career-after-electrical-engineering-in-india/",
    "src": "/images/blog/career-options/career-after-electrical-engineering-in-india/career-after-electrical-engineering-in-india-diagram-renewable-grid-system-flow.webp",
    "mobile": "/images/blog/career-options/career-after-electrical-engineering-in-india/career-after-electrical-engineering-in-india-diagram-renewable-grid-system-flow-mobile.webp"
  },
  {
    "kicker": "PAY EVIDENCE",
    "title": "Compare pay on the same basis",
    "intro": "Different sources report different kinds of compensation.",
    "kind": "pairs",
    "items": [
      [
        "Public recruitment",
        "Read the pay notice",
        "Separate basic pay, allowances and posting conditions."
      ],
      [
        "Private engineering",
        "Compare current offers",
        "Match role, experience, location and fixed versus variable pay."
      ],
      [
        "Postgraduate study",
        "Check programme outcomes",
        "Review fees, time out of work and role-specific placement evidence."
      ]
    ],
    "end": "Record the source and year before comparing any figures.",
    "route": "/blog/career-options/career-after-electrical-engineering-in-india/",
    "src": "/images/blog/career-options/career-after-electrical-engineering-in-india/career-after-electrical-engineering-in-india-comparison-salary-reality-path-forum.webp",
    "mobile": "/images/blog/career-options/career-after-electrical-engineering-in-india/career-after-electrical-engineering-in-india-comparison-salary-reality-path-forum-mobile.webp"
  },
  {
    "kicker": "BIOTECH AFTER CLASS 12",
    "title": "Check the subject rules for each course",
    "intro": "PCB, PCM and PCMB can lead to different admission options.",
    "kind": "pairs",
    "items": [
      [
        "PCB",
        "Check biology routes",
        "Review the biology and chemistry requirements of each programme."
      ],
      [
        "PCM",
        "Check technical routes",
        "Some engineering programmes require mathematics and specific entrance results."
      ],
      [
        "PCMB",
        "Compare the full list",
        "Having both subjects can widen options. Check each institution’s rules."
      ]
    ],
    "end": "Use the current admission notice for the exact course and exam.",
    "route": "/blog/career-options/career-in-biotechnology-after-12th/",
    "src": "/images/blog/career-options/career-in-biotechnology-after-12th/career-in-biotechnology-after-12th-comparison-12th-stream-actually-qualifies.webp",
    "mobile": "/images/blog/career-options/career-in-biotechnology-after-12th/career-in-biotechnology-after-12th-comparison-12th-stream-actually-qualifies-mobile.webp"
  },
  {
    "kicker": "PSYCHOLOGY ENTRY RULES",
    "title": "Check the route for the work",
    "intro": "Qualifications and registration depend on the role.",
    "kind": "pairs",
    "items": [
      [
        "Clinical psychology",
        "Verify RCI approval",
        "Check the current approved programme and Central Rehabilitation Register requirements."
      ],
      [
        "Applied roles",
        "Read employer requirements",
        "Counselling, HR and UX roles have different training and evidence expectations."
      ],
      [
        "Research and teaching",
        "Check academic rules",
        "Review the postgraduate, fellowship or appointment requirements for the position."
      ]
    ],
    "end": "Consult current RCI and employer rules before enrolling.",
    "route": "/blog/career-options/career-in-psychology-india-salary-scope/",
    "src": "/images/blog/career-options/career-in-psychology-india-salary-scope/career-in-psychology-india-salary-scope-comparison-real-degree-path-registration.webp",
    "mobile": "/images/blog/career-options/career-in-psychology-india-salary-scope/career-in-psychology-india-salary-scope-comparison-real-degree-path-registration-mobile.webp"
  },
  {
    "kicker": "TEACHING PAY · 2026",
    "title": "Compare pay definitions first",
    "intro": "These teaching references use different measures. Corporate offers need a role-specific comparison.",
    "kind": "stats",
    "items": [
      [
        "₹35,400",
        "KVS PRT · starting basic per month",
        "TGT ₹44,900 and PGT ₹47,600. Allowances are additional."
      ],
      [
        "₹25,000",
        "Private teachers · under 5 years",
        "Staffroom self-reported monthly median."
      ],
      [
        "₹37,000",
        "Private teachers · 5–15 years",
        "Monthly median in the same survey of 1,198 teachers."
      ],
      [
        "Corporate offer",
        "Compare fixed and variable pay",
        "Match function, experience, city and benefits in the offer."
      ]
    ],
    "end": "Basic pay and self-reported earnings are different measures.",
    "route": "/blog/career-options/teaching-vs-corporate-career-india-which-to-choose/",
    "src": "/images/blog/career-options/teaching-vs-corporate-career-india-which-to-choose/teaching-vs-corporate-career-india-which-to-choose-comparison-income-trajectory-teaching-corporate.webp",
    "mobile": "/images/blog/career-options/teaching-vs-corporate-career-india-which-to-choose/teaching-vs-corporate-career-india-which-to-choose-comparison-income-trajectory-teaching-corporate-mobile.webp"
  }
];

for(const d of designs)for(const mobile of [false,true]){
 const r=render(d,mobile),svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+r.width+'" height="'+r.height+'"><rect width="100%" height="100%" fill="#f5f1e7"/>'+r.svg+'</svg>';
 await sharp(Buffer.from(svg)).resize({width:r.width*2}).webp({quality:85,effort:6}).toFile(path.join(root,(mobile?d.mobile:d.src).slice(1)));
}
