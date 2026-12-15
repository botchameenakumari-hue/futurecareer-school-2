import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from './create-pharmacy-explainers.mjs';

// Reviewed article-specific diagrams. Both outputs are raster WebP files.
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
export const designs=[
  {
    "src": "/images/blog/ai-future/generative-ai-career-path-india/generative-ai-career-path-india-at-a-glance-summary.webp",
    "kicker": "GENERATIVE AI CAREERS",
    "title": "Five lanes into generative AI work",
    "intro": "Choose the work first, then learn the tools.",
    "kind": "grid",
    "items": [
      [
        "LLM applications",
        "Build product features",
        "Connect model APIs to a feature; track errors, speed and cost."
      ],
      [
        "Retrieval and adaptation",
        "Ground answers",
        "Retrieve trusted documents and adapt a model when the task warrants it."
      ],
      [
        "Product and implementation",
        "Pilot a workflow",
        "Choose a useful feature and test it with the people who will use it."
      ],
      [
        "Safety and evaluation",
        "Test before release",
        "Find unreliable or unsafe outputs and measure changes."
      ],
      [
        "Creative AI",
        "Edit the output",
        "Work with image, video, voice or text and check it against the brief."
      ]
    ],
    "end": "Build a result someone else can inspect."
  },
  {
    "src": "/images/blog/ai-future/generative-ai-career-path-india/generative-ai-career-path-india-vs-classical-ml.webp",
    "kicker": "ROLE COMPARISON",
    "title": "Classical ML and generative AI",
    "intro": "The shared label covers different daily work.",
    "kind": "pairs",
    "items": [
      [
        "Core question",
        "Prediction or generation?",
        "Classical ML predicts or classifies. Generative systems produce content for a task."
      ],
      [
        "Main work",
        "Model or application?",
        "Train and evaluate a predictive model, or integrate a model into a dependable workflow."
      ],
      [
        "Proof to show",
        "Measure the result",
        "Show a baseline for prediction, or grounded answers and failure tests for an application."
      ]
    ],
    "end": "Generative applications add integration, retrieval and model-limit checks."
  },
  {
    "src": "/images/blog/ai-future/generative-ai-career-path-india/generative-ai-career-path-india-tools-by-task.webp",
    "kicker": "TOOL MAP",
    "title": "Learn the job before the tool",
    "intro": "An LLM product needs connected work.",
    "kind": "flow",
    "items": [
      [
        "Model access",
        "Choose the right access",
        "Hosted APIs, open models or local inference differ in privacy, cost and task fit."
      ],
      [
        "Retrieval and orchestration",
        "Connect evidence",
        "Chunk and retrieve documents, then connect the steps that use them."
      ],
      [
        "Evaluation and safety",
        "Test the behaviour",
        "Use test sets, adversarial prompts and logs to measure whether changes help."
      ],
      [
        "Creative work",
        "Work from a brief",
        "Edit image, video or voice output and check consent and consistency."
      ]
    ],
    "end": "Learn one pattern through a working result."
  },
  {
    "src": "/images/blog/ai-future/generative-ai-career-path-india/generative-ai-career-path-india-entry-route.webp",
    "kicker": "ENTRY ROUTE",
    "title": "From current skill to GenAI work",
    "intro": "Build one narrow lane and test it.",
    "kind": "flow",
    "items": [
      [
        "Choose a lane",
        "Start from existing strengths",
        "Code can lead to LLM apps; analysis to retrieval or evaluation; creative work to media."
      ],
      [
        "Learn the pieces",
        "Pick the relevant tools",
        "Practise APIs and prompts, test design or controllable creative output."
      ],
      [
        "Ship a project",
        "Use a real brief",
        "Publish a working result using real documents or a defined creative task."
      ],
      [
        "Test failure",
        "Document the limits",
        "Show where it breaks, what you measured and what you changed."
      ],
      [
        "Enter a nearby role",
        "Look for an adjacent opening",
        "An internship, contract or existing software, content or support role can be a starting point."
      ]
    ],
    "end": "A working project with an honest failure note makes the next move clearer."
  },
  {
    "src": "/images/blog/ai-future/generative-ai-career-path-india/generative-ai-career-path-india-portfolio-proof.webp",
    "kicker": "PORTFOLIO PROOF",
    "title": "What a project should prove",
    "intro": "Show the result and the weakness you addressed.",
    "kind": "pairs",
    "items": [
      [
        "RAG assistant",
        "Grounded answers",
        "Use a real document set and show how the assistant handles missing evidence."
      ],
      [
        "Evaluation write-up",
        "A measured comparison",
        "Define a quality rule and compare results against it."
      ],
      [
        "Creative campaign",
        "Consistent output",
        "Show how your editing decisions kept the work on brief."
      ],
      [
        "Agent workflow",
        "A handled failure",
        "Demonstrate a realistic failure and how the workflow recovers."
      ]
    ],
    "end": "Include a live link, decisions, tests and remaining failures."
  },
  {
    "src": "/images/blog/ai-future/what-to-do-if-your-job-is-replaced-by-ai-india/what-to-do-if-your-job-is-replaced-by-ai-india-chronological-week-one.webp",
    "kicker": "FIRST WEEK",
    "title": "Stabilise the next seven days",
    "intro": "Start with the facts of your exit.",
    "kind": "flow",
    "items": [
      [
        "Confirm exit terms",
        "Get documents in writing",
        "Check the relieving letter, final settlement, notice pay and gratuity details."
      ],
      [
        "List money due",
        "Record expected dates",
        "Check provident fund, severance and leave encashment."
      ],
      [
        "Protect your runway",
        "Calculate essential costs",
        "Pause optional spending and compare available savings with monthly essentials."
      ],
      [
        "Contact useful people",
        "Ask for specific help",
        "Reach out to someone who can refer, advise or help you assess the next step."
      ]
    ],
    "end": "Confirm the numbers before committing to a course or career switch."
  },
  {
    "src": "/images/blog/ai-future/what-to-do-if-your-job-is-replaced-by-ai-india/what-to-do-if-your-job-is-replaced-by-ai-india-chronological-financial-triage-before-anything.webp",
    "kicker": "MONEY FIRST",
    "title": "Calculate usable runway",
    "intro": "Separate confirmed money from possible support.",
    "kind": "rows",
    "items": [
      [
        "Runway",
        "Savings plus confirmed severance",
        "Divide usable funds by essential monthly spending to estimate months of runway."
      ],
      [
        "Debt",
        "Compare monthly cost",
        "Prioritise expensive debt while keeping essential payments current."
      ],
      [
        "Health cover",
        "Check continuity",
        "Ask about portability before employer cover ends."
      ],
      [
        "Benefits",
        "Verify eligibility",
        "If you contributed to ESIC, check ABVKY eligibility before counting support."
      ]
    ],
    "end": "Update the calculation as payment dates and costs become clear."
  },
  {
    "src": "/images/blog/ai-future/what-to-do-if-your-job-is-replaced-by-ai-india/what-to-do-if-your-job-is-replaced-by-ai-india-skill-gap-audit-map.webp",
    "kicker": "SKILL-GAP AUDIT",
    "title": "Map the work before learning",
    "intro": "Separate the task from the judgement it needs.",
    "kind": "flow",
    "items": [
      [
        "Start with outputs",
        "Name what the work produces",
        "In support, product knowledge and de-escalation matter alongside typing."
      ],
      [
        "Separate the tasks",
        "Identify human judgement",
        "Routine replies can be repeated; context, trust and uncertain calls need review."
      ],
      [
        "Test a tool",
        "Use real work",
        "Mark outputs that need human edits and record why."
      ],
      [
        "Name transferable skills",
        "Collect evidence",
        "Document communication, domain knowledge and process discipline."
      ]
    ],
    "end": "Choose training around the gap you can demonstrate."
  },
  {
    "src": "/images/blog/ai-future/what-to-do-if-your-job-is-replaced-by-ai-india/what-to-do-if-your-job-is-replaced-by-ai-india-stay-or-switch-decision.webp",
    "kicker": "DIRECTION TEST",
    "title": "Is the role shrinking or changing?",
    "intro": "The answer changes the next experiment.",
    "kind": "pairs",
    "items": [
      [
        "Tasks are changing",
        "Stay and move up",
        "Keep domain knowledge and test work involving review, oversight or client trust when demand remains."
      ],
      [
        "The category is shrinking",
        "Test a pivot",
        "Carry proven skills into a new role and allow for a longer financial runway."
      ]
    ],
    "end": "Test a project or vacancy before committing to a full switch."
  },
  {
    "src": "/images/blog/ai-future/what-to-do-if-your-job-is-replaced-by-ai-india/what-to-do-if-your-job-is-replaced-by-ai-india-linear-reskilling-pathways-actually-exist.webp",
    "kicker": "RESKILLING",
    "title": "Choose the support you need",
    "intro": "Four routes offer different levels of structure.",
    "kind": "grid",
    "items": [
      [
        "Free self-study",
        "Courses and a project",
        "Useful when money is tight and you can manage your own schedule."
      ],
      [
        "Subsidised programmes",
        "Verify the track",
        "Check current content and outcomes for the specific programme before enrolling."
      ],
      [
        "Employer training",
        "Access depends on the role",
        "Internal training may be available through your employer or a partner."
      ],
      [
        "Paid mentoring",
        "Deadlines and feedback",
        "Consider this when self-study has stalled. Verify recent outcomes before paying."
      ]
    ],
    "end": "Compare support, time and cost against the skill you need."
  },
  {
    "src": "/images/blog/career-options/ca-vs-law-which-career-to-choose-india/ca-law-work-routes.webp",
    "kicker": "CA OR LAW",
    "title": "Compare the daily work",
    "intro": "Both fields meet in tax and company matters.",
    "kind": "pairs",
    "items": [
      [
        "Chartered accountancy",
        "Accounting, audit and tax",
        "Work with books, returns and advisory tasks. Early training includes articleship with a practising firm."
      ],
      [
        "Law",
        "Reading, writing and argument",
        "Work with contracts, filings and cases. Chambers or firm internships expose you to practice."
      ],
      [
        "Shared ground",
        "Tax and company matters",
        "Overlap exists, but the training and daily skills differ."
      ]
    ],
    "end": "Try a small task from each field before choosing."
  },
  {
    "src": "/images/blog/career-options/ca-vs-law-which-career-to-choose-india/ca-law-small-tests.webp",
    "kicker": "LOW-COST TEST",
    "title": "Try the work and notice the fit",
    "intro": "Use a small sample before paying for coaching.",
    "kind": "flow",
    "items": [
      [
        "CA task",
        "Match sample accounts",
        "Build a trial balance. Notice whether careful numerical work holds your attention."
      ],
      [
        "Law task",
        "Read a clause or case note",
        "Explain the reasoning in plain words. Notice whether close reading suits you."
      ],
      [
        "Shared task",
        "Read a tax notice",
        "Explain what it asks for and whether the overlap interests you."
      ],
      [
        "Practitioner check",
        "Ask about daily work",
        "Talk to someone in each field about the work after exams and training."
      ]
    ],
    "end": "A small test offers a clue about fit, not a prediction of success."
  },
  {
    "src": "/images/blog/career-options/ca-vs-law-which-career-to-choose-india/ca-law-budget-threshold.webp",
    "kicker": "ILLUSTRATIVE BUDGET",
    "title": "Set fees beside the family budget",
    "intro": "Example education budget of ₹5 lakh. Actual course fees vary.",
    "kind": "stats",
    "items": [
      [
        "₹50,000",
        "10% of the budget",
        "A starting target for the main course. Keep room for tools, practice and a reserve."
      ],
      [
        "₹1,00,000",
        "20% of the budget",
        "Pause for course-specific evidence about outcomes and the full cost."
      ],
      [
        "₹5,00,000",
        "The full budget",
        "Include living costs, exams and the time before paid work."
      ]
    ],
    "end": "These are planning thresholds, not quoted fees."
  },
  {
    "src": "/images/blog/career-options/career-after-bcom-in-india/bcom-paths-field-guide.webp",
    "kicker": "AFTER BCOM",
    "title": "Four route families",
    "intro": "Start with entry rules, then test the work.",
    "kind": "grid",
    "items": [
      [
        "Professional qualifications",
        "CA, CS and CMA",
        "Check the institute’s entry rules and try a sample paper."
      ],
      [
        "Postgraduate study",
        "MBA, MCom or academics",
        "Check the role goal, eligibility and total cost."
      ],
      [
        "Public-sector selection",
        "Bank PO and SSC CGL",
        "Read the current notice and syllabus."
      ],
      [
        "Skill-first work",
        "Accounting, analytics or operations",
        "Make a sample for the role you want."
      ]
    ],
    "end": "A degree can open a route. Work samples help demonstrate readiness."
  },
  {
    "src": "/images/blog/career-options/career-after-bcom-in-india/bcom-professional-course-entry-rules.webp",
    "kicker": "ENTRY RULES",
    "title": "Three professional routes after BCom",
    "intro": "Confirm the current institute rules before registration.",
    "kind": "rows",
    "items": [
      [
        "CA Intermediate",
        "Commerce graduates: 55%",
        "ICAI also lists 60% for other graduates or postgraduates under direct entry."
      ],
      [
        "CS Executive",
        "Graduate entry rules differ",
        "Check ICSI’s current direct-registration conditions and exclusions."
      ],
      [
        "CMA Intermediate",
        "Recognised degree route",
        "ICMAI lists degree entry with subject exclusions. Check the current eligibility rules."
      ]
    ],
    "end": "Direct entry does not waive later exams or training."
  },
  {
    "src": "/images/blog/career-options/career-after-bcom-in-india/bcom-postgraduate-or-work-matrix.webp",
    "kicker": "POSTGRADUATE FORK",
    "title": "Choose by the work ahead",
    "intro": "A degree helps when it adds evidence for a role.",
    "kind": "pairs",
    "items": [
      [
        "MBA",
        "Management-track goal",
        "Check fees, placement roles and outcomes for the relevant cohort."
      ],
      [
        "MCom",
        "Deeper commerce study",
        "Verify subject choices, university rules and eligibility for the exams you plan to take."
      ],
      [
        "Work",
        "Income and practice",
        "Check actual tasks, location and pay. Build a role-specific sample."
      ]
    ],
    "end": "Compare costs and outcomes for one target role."
  },
  {
    "src": "/images/blog/career-options/career-after-bcom-in-india/bcom-fit-to-proof-route.webp",
    "kicker": "DECISION TEST",
    "title": "Four checks, then three proofs",
    "intro": "Use evidence before committing years or tuition.",
    "kind": "flow",
    "items": [
      [
        "Work fit",
        "Would the tasks suit you?",
        "Try a small version of the work."
      ],
      [
        "Household runway",
        "Can you fund the route?",
        "Estimate study time and living costs before paid work."
      ],
      [
        "Live demand",
        "Are roles or notices open?",
        "Check current eligibility and vacancies."
      ],
      [
        "Role tasks",
        "What does the role involve?",
        "Identify the tools, decisions and outputs."
      ],
      [
        "Make a sample",
        "Produce a first proof",
        "Try a mock paper, dashboard or campaign brief."
      ],
      [
        "Explain the fit",
        "Name the reason and cost",
        "Describe the work you want and the resources it takes."
      ],
      [
        "Ask a practitioner",
        "Find the gaps",
        "Ask what is missing from your sample."
      ]
    ],
    "end": "Test the top option before making a long commitment."
  },
  {
    "src": "/images/blog/career-options/career-after-bcom-in-india/bcom-payback-evidence-checklist.webp",
    "kicker": "COST AND EVIDENCE",
    "title": "Build the whole cost",
    "intro": "One fee rarely describes the full route.",
    "kind": "grid",
    "items": [
      [
        "Costs",
        "Beyond tuition",
        "Include exams, materials, travel, living costs and borrowing."
      ],
      [
        "Time",
        "Before paid work",
        "Estimate study time and whether you can earn while preparing."
      ],
      [
        "Role evidence",
        "Check current demand",
        "Read postings, eligibility and dated programme outcomes by role."
      ],
      [
        "Pay basis",
        "Compare like with like",
        "Separate fixed and variable pay, total CTC and monthly take-home by location."
      ]
    ],
    "end": "Ask for a dated source before comparing costs and outcomes."
  }
];
for(const d of designs) for(const mobile of [false,true]) {
  const r=render(d,mobile);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${r.width}" height="${r.height}"><rect width="100%" height="100%" fill="#f5f1e7"/>${r.svg}</svg>`;
  const file=path.join(root,d.src.slice(1)).replace(/\.webp$/,mobile?'-mobile.webp':'.webp');
  await sharp(Buffer.from(svg)).resize({width:r.width*2}).webp({quality:85,effort:6}).toFile(file);
}
