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
  },
  {
    "src": "/images/blog/career-options/career-after-bcom-other-than-ca-and-mba/career-after-bcom-other-than-ca-and-mba-at-a-glance-summary.webp",
    "auditIndex": 18,
    "kicker": "AFTER BCOM",
    "title": "Routes beyond CA and MBA",
    "intro": "Choose the work, check the runway and build proof.",
    "kind": "grid",
    "items": [
      [
        "Public exams",
        "Bank PO, SSC CGL, UPSC",
        "Check the current notice, syllabus and preparation time."
      ],
      [
        "Skill-first work",
        "Analysis or marketing",
        "Build a project that shows a role-specific skill."
      ],
      [
        "Professional routes",
        "CS, CMA, actuarial science",
        "Compare entry rules and the exam commitment."
      ],
      [
        "Teaching and research",
        "Postgraduate study and NET",
        "Verify the current eligibility for the role."
      ],
      [
        "Ownership",
        "Insurance, family business, venture",
        "Test customer demand and the financial runway."
      ]
    ],
    "end": "Choose a skill layer and make its value visible."
  },
  {
    "src": "/images/blog/career-options/career-after-bcom-other-than-ca-and-mba/career-after-bcom-other-than-ca-and-mba-comparison-career-after-bcom-other.webp",
    "auditIndex": 19,
    "kicker": "WORK AND ENTRY",
    "title": "Eleven routes after BCom",
    "intro": "Compare the work and the entry commitment.",
    "kind": "rows",
    "items": [
      [
        "Ownership",
        "Insurance or family business",
        "Build client trust or show that you can manage operating numbers."
      ],
      [
        "Ownership",
        "New venture",
        "Test one offer with a defined customer group."
      ],
      [
        "Marketing",
        "Digital marketing",
        "Show a campaign brief and measured results."
      ],
      [
        "Risk",
        "Actuarial science",
        "Test your interest in probability and the exam ladder."
      ],
      [
        "Costing",
        "CMA",
        "Explore internal cost analysis and the qualification route."
      ],
      [
        "Governance",
        "Company secretary",
        "Check law, compliance and structured training."
      ],
      [
        "Analytics",
        "Data analyst",
        "Show a SQL or dashboard project."
      ],
      [
        "Business analysis",
        "Business analyst",
        "Explain a problem, your analysis and the decision it informs."
      ],
      [
        "Public exam",
        "Bank PO or SSC CGL",
        "Read the relevant notice and posting requirements."
      ],
      [
        "Public administration",
        "UPSC civil services",
        "Plan for the preparation time and financial runway."
      ],
      [
        "Teaching",
        "MCom and UGC NET",
        "Check current postgraduate and examination eligibility."
      ]
    ],
    "end": "Entry requirements vary by role and awarding body."
  },
  {
    "src": "/images/blog/career-options/career-after-bcom-other-than-ca-and-mba/career-after-bcom-other-than-ca-and-mba-linear-mcom-plus-ugc-net.webp",
    "auditIndex": 20,
    "kicker": "TEACHING AND RESEARCH",
    "title": "A postgraduate route to NET",
    "intro": "MCom is one route toward Commerce teaching or research.",
    "kind": "flow",
    "items": [
      [
        "Postgraduate study",
        "Build the subject foundation",
        "Review the current UGC NET eligibility rules and recognised qualifications."
      ],
      [
        "Exam preparation",
        "Prepare for Commerce",
        "Use the current syllabus and examination notice."
      ],
      [
        "Career applications",
        "Check each opening",
        "Teaching and research posts may have further requirements."
      ]
    ],
    "end": "Choose this route when teaching or research is the intended work."
  },
  {
    "src": "/images/blog/career-options/career-after-bcom-other-than-ca-and-mba/career-after-bcom-other-than-ca-and-mba-asymmetrical-cma-actuarial-science-lighter.webp",
    "auditIndex": 21,
    "kicker": "PROFESSIONAL ROUTES",
    "title": "Three qualifications, three kinds of work",
    "intro": "Compare the work as well as the exam commitment.",
    "kind": "rows",
    "items": [
      [
        "Company secretary",
        "Governance and compliance",
        "Check ICSI’s current Executive entry and Professional programme rules."
      ],
      [
        "CMA",
        "Costing and internal finance",
        "Check ICMAI’s Intermediate and Final route and training requirements."
      ],
      [
        "Actuarial science",
        "Probability and business risk",
        "Review the actuarial body’s current entry, subject and experience rules."
      ]
    ],
    "end": "None of these routes removes the need for sustained study."
  },
  {
    "src": "/images/blog/career-options/career-after-bcom-other-than-ca-and-mba/career-after-bcom-other-than-ca-and-mba-linear-insurance-family-business-entrepreneurship.webp",
    "auditIndex": 22,
    "kicker": "OWNERSHIP",
    "title": "Three different ownership starts",
    "intro": "Build a useful skill around a real customer need.",
    "kind": "flow",
    "items": [
      [
        "Insurance",
        "Earn client trust",
        "Learn the product and explain it accurately to the people you serve."
      ],
      [
        "Family business",
        "Know the weekly numbers",
        "Work across finance, sales or operations and track an outcome."
      ],
      [
        "New venture",
        "Test repeat demand",
        "Try one offer with one customer group before expanding."
      ]
    ],
    "end": "Ownership offers room to grow and carries no guaranteed income."
  },
  {
    "src": "/images/blog/career-options/career-after-bcom-other-than-ca-and-mba/career-after-bcom-other-than-ca-and-mba-comparison-salary-reality-side-side.webp",
    "auditIndex": 23,
    "kicker": "PAY EVIDENCE",
    "title": "Compare like with like",
    "intro": "A salary figure needs a stage and a pay basis.",
    "kind": "grid",
    "items": [
      [
        "Pay basis",
        "CTC, gross or in-hand",
        "Allowances and deductions change take-home pay."
      ],
      [
        "Career stage",
        "Fresher or experienced",
        "Compare roles at similar levels of responsibility."
      ],
      [
        "Entry cost",
        "Time, exams and training",
        "Include the cost and time needed to reach the role."
      ],
      [
        "Local context",
        "City and employer",
        "Check current postings and the official notice."
      ]
    ],
    "end": "Record the source and date alongside each figure."
  },
  {
    "src": "/images/blog/career-options/career-after-civil-engineering-in-india/civil-career-proof-route-map.webp",
    "auditIndex": 24,
    "kicker": "CIVIL ENGINEERING",
    "title": "Turn a skill into proof",
    "intro": "Build a sample a practitioner can review.",
    "kind": "rows",
    "items": [
      [
        "BIM",
        "Coordinated model",
        "Practise Revit coordination and include a clash log."
      ],
      [
        "Structural design",
        "Reviewed model",
        "Show a calculation or model and explain its checks."
      ],
      [
        "Costing",
        "Measured BOQ",
        "Prepare a quantity take-off and tender note."
      ],
      [
        "Site work",
        "Site record",
        "Document a schedule or coordination issue."
      ],
      [
        "GATE or ESE",
        "Exam plan",
        "Keep mock results and check current notices."
      ],
      [
        "Civil data",
        "Reviewable analysis",
        "Use Python or SQL on a civil-engineering dataset."
      ]
    ],
    "end": "A work sample demonstrates skill without promising a job."
  },
  {
    "src": "/images/blog/career-options/career-after-civil-engineering-in-india/civil-ese-written-qualified-2026.webp",
    "auditIndex": 25,
    "kicker": "UPSC ESE · JULY 2026",
    "title": "Written-qualified candidates by branch",
    "intro": "Counts from the published ESE Main roll-number list.",
    "kind": "bars",
    "items": [
      [
        "Civil",
        "646",
        ""
      ],
      [
        "Electronics & Telecom",
        "299",
        ""
      ],
      [
        "Mechanical",
        "213",
        ""
      ],
      [
        "Electrical",
        "182",
        ""
      ]
    ],
    "end": "These candidates qualified for interview. The counts are not vacancies or selection odds."
  },
  {
    "src": "/images/blog/career-options/career-after-civil-engineering-in-india/civil-ai-task-exposure-map.webp",
    "auditIndex": 26,
    "kicker": "TASK EXPOSURE",
    "title": "Where civil work is shifting",
    "intro": "Routine output and accountable decisions need different checks.",
    "kind": "flow",
    "items": [
      [
        "More exposed",
        "Routine documentation",
        "Drafting, document control and manual quantity estimates can be assisted by tools."
      ],
      [
        "Changing tasks",
        "Interpret the flags",
        "A drone may flag an issue; an engineer evaluates it. A schedule tool can surface risks."
      ],
      [
        "Human accountability",
        "Own the decision",
        "Safety sign-off, site coordination and client delivery require professional responsibility."
      ]
    ],
    "end": "Task exposure does not predict the disappearance of a whole role."
  },
  {
    "src": "/images/blog/career-options/career-after-civil-engineering-in-india/civil-course-fee-budget-benchmark.webp",
    "auditIndex": 27,
    "kicker": "ILLUSTRATIVE BUDGET",
    "title": "Test the fee against the budget",
    "intro": "Example family education budget of ₹5 lakh.",
    "kind": "stats",
    "items": [
      [
        "₹50,000",
        "10% working benchmark",
        "Leave room for a laptop, practice time and a reserve."
      ],
      [
        "₹1,00,000",
        "20% caution point",
        "Ask for course-specific evidence and compare the full route cost."
      ],
      [
        "₹5,00,000",
        "Total budget",
        "Include living costs, exams and the time before paid work."
      ]
    ],
    "end": "Illustration only. The right budget depends on the household."
  },
  {
    "src": "/images/blog/career-options/career-in-finance-vs-accounting-india/career-in-finance-vs-accounting-india-at-a-glance-summary.webp",
    "auditIndex": 28,
    "kicker": "FINANCE VS ACCOUNTING",
    "title": "Two kinds of work",
    "intro": "The daily tasks and entry requirements differ.",
    "kind": "pairs",
    "items": [
      [
        "Finance",
        "Forecast and decide",
        "Model what could happen and explain a choice. Analyst roles often ask for evidence of skills and interview performance."
      ],
      [
        "Accounting",
        "Record and verify",
        "Check transactions, reporting and controls. CA and CMA routes include exams and training."
      ]
    ],
    "end": "Compare the work, entry gate and time commitment."
  },
  {
    "src": "/images/blog/career-options/career-in-finance-vs-accounting-india/career-in-finance-vs-accounting-india-asymmetrical-short-answer-career-finance.webp",
    "auditIndex": 29,
    "kicker": "CAREER TRADE-OFF",
    "title": "Choose the trade-off you can live with",
    "intro": "Entry routes carry different costs.",
    "kind": "pairs",
    "items": [
      [
        "Finance",
        "Earlier analyst entry",
        "Some analyst roles have no licensing exam, but competition can be broad."
      ],
      [
        "Accounting",
        "Credential-led route",
        "CA or CMA preparation takes time and financial runway. The credential matters for specific roles."
      ]
    ],
    "end": "Test the daily work before comparing the headline pay."
  },
  {
    "src": "/images/blog/career-options/career-in-finance-vs-accounting-india/career-in-finance-vs-accounting-india-comparison-entry-paths-exams-actually.webp",
    "auditIndex": 30,
    "kicker": "ENTRY ROUTES",
    "title": "What does each path ask of you?",
    "intro": "The role determines the evidence or credential to check.",
    "kind": "rows",
    "items": [
      [
        "Finance",
        "Analyst or FP&A",
        "Show spreadsheet models, budgets and decision support."
      ],
      [
        "Finance",
        "Banking or research",
        "Prepare a model and clear pitch for competitive interviews."
      ],
      [
        "Finance",
        "Financial planning",
        "Check the current FPSB India credential pathway where relevant."
      ],
      [
        "Accounting",
        "Chartered accountant",
        "ICAI exams and practical training under the current scheme."
      ],
      [
        "Accounting",
        "Cost accountant",
        "ICMAI exams develop costing and internal decision support."
      ],
      [
        "Accounting",
        "Junior accounts",
        "Show bookkeeping, accounting software and GST basics for the role."
      ]
    ],
    "end": "Confirm credential rules with the awarding body."
  },
  {
    "src": "/images/blog/career-options/career-in-finance-vs-accounting-india/career-in-finance-vs-accounting-india-comparison-side-has-more-real.webp",
    "auditIndex": 31,
    "kicker": "MARKET MAP",
    "title": "Same employers, different proof",
    "intro": "Role names can overlap within a shared employer.",
    "kind": "rows",
    "items": [
      [
        "Analysis",
        "FP&A or audit",
        "Forecasts and budgets differ from checking rules and evidence."
      ],
      [
        "Markets",
        "Banking or reporting",
        "Valuation and pitches differ from accurate reporting and close."
      ],
      [
        "Controls",
        "Risk or compliance",
        "Both need judgement about evidence, controls and interpretation."
      ],
      [
        "Overlap",
        "GCC teams",
        "Finance, audit, tax, risk and analytics may share systems and data."
      ]
    ],
    "end": "More openings do not automatically mean easier entry."
  },
  {
    "src": "/images/blog/career-options/career-in-finance-vs-accounting-india/career-in-finance-vs-accounting-india-linear-use-checkpoint-protocol-before.webp",
    "auditIndex": 32,
    "kicker": "DECISION CHECK",
    "title": "Four questions before choosing",
    "intro": "A salary chart cannot answer these for you.",
    "kind": "flow",
    "items": [
      [
        "Daily work",
        "Forecast or verify?",
        "Would you rather model choices or check records and evidence?"
      ],
      [
        "Runway",
        "Can you fund the route?",
        "Estimate study, exam and living costs before paid work."
      ],
      [
        "Market",
        "Who asks for this skill?",
        "Read current openings for the role you want."
      ],
      [
        "Change",
        "Where does judgement stay?",
        "Identify routine tasks that may change and the decisions people still own."
      ]
    ],
    "end": "Use the answers to choose a small test of the work."
  },
  {
    "src": "/images/blog/career-options/career-in-finance-vs-accounting-india/career-in-finance-vs-accounting-india-mistakes-mistakes-avoid-making-decision.webp",
    "auditIndex": 33,
    "kicker": "FIELD GUIDE",
    "title": "Replace the shortcut with a test",
    "intro": "Reputation and headline salaries leave out the work.",
    "kind": "pairs",
    "items": [
      [
        "CA sounds respected",
        "Try a practice paper",
        "Notice the kind of accounting work and study involved."
      ],
      [
        "Banking pay looks huge",
        "Check role-specific offers",
        "Compare the stage, fixed pay, variable pay and hours."
      ],
      [
        "Bookkeeping feels safe",
        "Test the actual tasks",
        "Try a reconciliation and see whether analysis or advisory work fits better."
      ]
    ],
    "end": "Compare work, cost and runway against your constraints."
  },
  {
    "src": "/images/blog/career-options/career-in-home-science/career-in-home-science-at-a-glance-summary.webp",
    "auditIndex": 34,
    "kicker": "HOME SCIENCE",
    "title": "Six routes, six kinds of work",
    "intro": "Specialisation shapes the daily work.",
    "kind": "grid",
    "items": [
      [
        "Food and nutrition",
        "Dietetics or food products",
        "Compare clinical nutrition with production and quality work."
      ],
      [
        "Child development",
        "Early learning",
        "Explore age-specific learning and development settings."
      ],
      [
        "Textile and apparel",
        "Materials and design",
        "Work with fabric construction, testing and design."
      ],
      [
        "Public programmes",
        "Nutrition and welfare",
        "Check role-specific eligibility for extension work."
      ],
      [
        "Hospitality",
        "Catering and operations",
        "Build experience in service and operational responsibility."
      ],
      [
        "Independent work",
        "Practice or a label",
        "Test demand and the costs of serving clients."
      ]
    ],
    "end": "Choose the work you want to learn and practise."
  },
  {
    "src": "/images/blog/career-options/career-in-home-science/career-in-home-science-stat-career-home-science-real.webp",
    "auditIndex": 35,
    "kicker": "HOME SCIENCE",
    "title": "How tracks develop",
    "intro": "This is a qualitative map of work, not a salary scale.",
    "kind": "flow",
    "items": [
      [
        "Food science",
        "From production to process skill",
        "Build experience in quality work, then explore product development or leadership."
      ],
      [
        "Dietetics",
        "From supervised cases to a niche",
        "Hospital or wellness experience can support a focused practice."
      ],
      [
        "Textile and apparel",
        "From materials to design work",
        "Document samples and client work before pursuing a design lead role or label."
      ]
    ],
    "end": "Progress depends on deeper skill, stronger proof and the scope of the role."
  },
  {
    "src": "/images/blog/career-options/career-in-home-science/career-in-home-science-comparison-real-pay-track-entry.webp",
    "auditIndex": 36,
    "kicker": "TRACK COMPARISON",
    "title": "Compare the work before the label",
    "intro": "Check entry requirements and the next piece of evidence.",
    "kind": "rows",
    "items": [
      [
        "Food science",
        "Production and quality",
        "Show knowledge of a product or process."
      ],
      [
        "Dietetics",
        "Hospital or wellness",
        "Build supervised case experience and a clear niche."
      ],
      [
        "Textile design",
        "Fabric and apparel",
        "Make a portfolio clients can assess."
      ],
      [
        "Child development",
        "Early learning",
        "Check age-specific practice and training."
      ],
      [
        "Public programmes",
        "Nutrition and child welfare",
        "Verify state rules and selection methods."
      ],
      [
        "Hospitality",
        "Catering and service",
        "Build operational responsibility through experience."
      ]
    ],
    "end": "Check current course recognition before enrolling."
  },
  {
    "src": "/images/blog/career-options/career-in-home-science/career-in-home-science-self-dietetics-clinical-nutrition-slow.webp",
    "auditIndex": 37,
    "kicker": "DIETETICS",
    "title": "Two ways to build the work",
    "intro": "Institution-led and practice-led routes need different proof.",
    "kind": "pairs",
    "items": [
      [
        "Institution-led",
        "Build clinical experience",
        "Start with recognised training and supervised cases, then take on greater responsibility."
      ],
      [
        "Practice-led",
        "Develop a clear service",
        "Choose a niche, build trust through useful guidance and earn repeat work. Income is not guaranteed."
      ]
    ],
    "end": "Stay within your training and professional competence."
  },
  {
    "src": "/images/blog/career-options/career-in-home-science/career-in-home-science-linear-textile-apparel-design-craft.webp",
    "auditIndex": 38,
    "kicker": "TEXTILE AND APPAREL",
    "title": "From material knowledge to portfolio",
    "intro": "Make the process visible to a future employer or client.",
    "kind": "flow",
    "items": [
      [
        "Understand",
        "Study the material",
        "Learn fibres, construction, dyeing and printing."
      ],
      [
        "Make and test",
        "Create usable samples",
        "Check fit, finish and how the material behaves."
      ],
      [
        "Document",
        "Show the decisions",
        "Record the process and changes you made."
      ],
      [
        "Build a portfolio",
        "Organise the evidence",
        "Make the strongest samples easy to assess."
      ],
      [
        "Find a market",
        "Choose the next setting",
        "Join a team, serve clients or test a label."
      ]
    ],
    "end": "A portfolio shows how you work."
  },
  {
    "src": "/images/blog/career-options/career-in-home-science/career-in-home-science-comparison-extension-education-government-nutrition.webp",
    "auditIndex": 39,
    "kicker": "PUBLIC NUTRITION",
    "title": "Related mission, different roles",
    "intro": "Recruitment rules vary by state, post and notice.",
    "kind": "rows",
    "items": [
      [
        "Anganwadi worker or helper",
        "State-specific school requirements",
        "Check the local notice, duties and honorarium."
      ],
      [
        "Anganwadi supervisor",
        "Degree or state-specific route",
        "Verify the current selection method and eligibility."
      ],
      [
        "Child Development Project Officer",
        "Graduate recruitment route",
        "Check the recruiting authority’s eligibility notice."
      ],
      [
        "FSSAI technical officer",
        "Notice-specific qualification",
        "Verify the current exam, role and pay level."
      ]
    ],
    "end": "Use the latest official notice before planning around a post."
  },
  {
    "src": "/images/blog/career-options/is-investment-banking-a-good-career/is-investment-banking-a-good-career-at-a-glance-summary.webp",
    "auditIndex": 40,
    "kicker": "INVESTMENT BANKING",
    "title": "A verdict needs five lenses",
    "intro": "The salary headline is only one part of the trade.",
    "kind": "grid",
    "items": [
      [
        "Pay",
        "Read the whole offer",
        "Bank tier and deal-linked bonuses change total compensation."
      ],
      [
        "Hours",
        "Compare two weeks",
        "A live deal can make a deadline-led week more intense."
      ],
      [
        "AI",
        "Check the task mix",
        "Routine drafting can shift while judgement remains important."
      ],
      [
        "Fit",
        "Set a time horizon",
        "Name the promotion or exit you are working toward."
      ],
      [
        "Upside",
        "Build transferable judgement",
        "Sector depth and client trust can travel across roles."
      ]
    ],
    "end": "Ask about a typical week, a live-deal week and the exit plan."
  },
  {
    "src": "/images/blog/career-options/is-investment-banking-a-good-career/is-investment-banking-a-good-career-comparison-real-pay-analyst.webp",
    "auditIndex": 41,
    "kicker": "COMPENSATION ANATOMY",
    "title": "Pay changes with responsibility",
    "intro": "Read stage, firm tier and variable pay together.",
    "kind": "rows",
    "items": [
      [
        "Analyst",
        "Base plus bonus",
        "Deal flow and firm tier influence variable compensation."
      ],
      [
        "Associate",
        "Broader deal work",
        "Ask how the bonus mix changes with responsibility."
      ],
      [
        "Vice president",
        "Client and team scope",
        "Origination and delivery responsibility affect the comparison."
      ],
      [
        "Director or SVP",
        "Deal-dependent pay",
        "Bonus or carry-linked elements may apply."
      ],
      [
        "Managing director",
        "Wide variation",
        "A title does not guarantee a particular payout."
      ]
    ],
    "end": "Use dated offers and role-specific ranges when budgeting."
  },
  {
    "src": "/images/blog/career-options/is-investment-banking-a-good-career/is-investment-banking-a-good-career-stat-100-hour-week-nobody.webp",
    "auditIndex": 42,
    "kicker": "WORKLOAD REALITY",
    "title": "Pressure rises with the deal cycle",
    "intro": "Illustrative rhythm of work, not a measured hours scale.",
    "kind": "flow",
    "items": [
      [
        "Baseline",
        "Deadline-led work",
        "Junior work can be intense even between live deals."
      ],
      [
        "Live deal",
        "Pressure can rise",
        "Rest and predictable time can become harder to protect."
      ],
      [
        "Close",
        "Workload may ease",
        "Team practices and the next transaction still matter."
      ],
      [
        "Time-box",
        "Review the plan",
        "Name the exit or promotion you want and when to reassess."
      ]
    ],
    "end": "Ask about both a typical week and a live-deal week."
  },
  {
    "src": "/images/blog/career-options/is-investment-banking-a-good-career/is-investment-banking-a-good-career-decision-already-automating-investment-banking.webp",
    "auditIndex": 43,
    "kicker": "TASKS AND JUDGEMENT",
    "title": "AI changes the task mix",
    "intro": "Routine assembly can speed up while people remain accountable.",
    "kind": "pairs",
    "items": [
      [
        "Search documents",
        "Check evidence",
        "Tools can surface issues. A person judges relevance and checks the source."
      ],
      [
        "Draft pitch materials",
        "Explain the deal",
        "Review assumptions and ensure the narrative matches the evidence."
      ],
      [
        "Assemble standard models",
        "Own the analysis",
        "Check inputs, challenge outputs and coordinate the team."
      ]
    ],
    "end": "Build verification, deal logic and client communication."
  },
  {
    "src": "/images/blog/career-options/is-investment-banking-a-good-career/is-investment-banking-a-good-career-comparison-who-should-think-twice.webp",
    "auditIndex": 44,
    "kicker": "FIT CHECK",
    "title": "Who should think twice?",
    "intro": "Set each expectation beside the work it requires.",
    "kind": "pairs",
    "items": [
      [
        "The pay headline alone",
        "Ask about intensity",
        "Compare the offer with the hours and live-deal pressure."
      ],
      [
        "One credential opens every door",
        "Build more evidence",
        "Expect modelling, outreach and multiple credible entry routes."
      ],
      [
        "A predictable schedule",
        "Check team practices",
        "Transactions create deadline-led work. Ask about staffing and time off."
      ],
      [
        "Technical modelling only",
        "Consider client work",
        "Judgement, communication and relationships also matter."
      ]
    ],
    "end": "Keep the pay and the trade-offs in the same decision."
  },
  {
    "src": "/images/blog/career-options/is-investment-banking-a-good-career/is-investment-banking-a-good-career-linear-use-checkpoint-protocol-before.webp",
    "auditIndex": 45,
    "kicker": "BEFORE COMMITTING",
    "title": "Four checks on investment banking fit",
    "intro": "Test the route before anchoring on a salary headline.",
    "kind": "grid",
    "items": [
      [
        "Your fit",
        "Can the workload fit?",
        "Consider health, energy and the work you enjoy."
      ],
      [
        "Your situation",
        "Can you fund entry?",
        "Include preparation and the time before placement."
      ],
      [
        "Job market",
        "Which firm tier?",
        "Check the roles and employers you are targeting."
      ],
      [
        "Task changes",
        "Where can you add judgement?",
        "Build client trust and the ability to review tool output."
      ]
    ],
    "end": "Answer workload and entry-cost questions first."
  },
  {
    "src": "/images/blog/government-jobs/ssc-vs-bank-exams-which-to-prepare-india/ssc-vs-bank-exams-which-to-prepare-india-asymmetrical-short-answer-ssc-bank.webp",
    "auditIndex": 52,
    "kicker": "SSC OR BANK",
    "title": "No universal winner",
    "intro": "Compare the daily work and the preparation route.",
    "kind": "pairs",
    "items": [
      [
        "SSC exams",
        "Department variety",
        "Check the specific post, posting conditions and work schedule."
      ],
      [
        "Bank exams",
        "Banking responsibilities",
        "Compare the offer with customer-facing work, targets and posting conditions."
      ]
    ],
    "end": "Choose the daily work and preparation demands you can sustain."
  },
  {
    "src": "/images/blog/government-jobs/ssc-vs-bank-exams-which-to-prepare-india/ssc-vs-bank-exams-which-to-prepare-india-comparison-pay-career-growth-compared.webp",
    "auditIndex": 53,
    "kicker": "PAY AND GROWTH",
    "title": "Compare pay with the role",
    "intro": "Basic pay alone leaves out allowances, postings and progression.",
    "kind": "rows",
    "items": [
      [
        "SSC CGL",
        "Post-specific pay level",
        "Check the current notification, allowances and department."
      ],
      [
        "SSC CHSL",
        "Post-specific pay level",
        "Compare eligibility, duties and promotion paths."
      ],
      [
        "IBPS PO",
        "Bank officer route",
        "Check the current pay scale and posting conditions."
      ],
      [
        "SBI PO",
        "Bank officer route",
        "Read the current recruitment notice and compensation terms."
      ]
    ],
    "end": "Compare work, posting and growth alongside pay."
  },
  {
    "src": "/images/blog/study-abroad/foreign-degree-vs-india-degree-value-job-market/foreign-degree-vs-india-degree-value-in-job-market-at-a-glance-summary.webp",
    "auditIndex": 54,
    "kicker": "DEGREE VALUE",
    "title": "When a foreign degree adds access",
    "intro": "Test the hiring channel before paying a premium.",
    "kind": "flow",
    "items": [
      [
        "Target sector",
        "Identify the hiring filter",
        "Does the role rely on a school pipeline, research training or a portfolio?"
      ],
      [
        "Specific university",
        "Check the programme",
        "Look for relevant alumni and outcomes in the role you want."
      ],
      [
        "Added access",
        "Name the difference",
        "Identify a lab, recruiting channel or market you could not reach as easily."
      ]
    ],
    "end": "Price the access against a strong domestic option."
  },
  {
    "src": "/images/blog/study-abroad/foreign-degree-vs-india-degree-value-job-market/foreign-degree-vs-india-degree-value-in-job-market-sector-pipeline.webp",
    "auditIndex": 55,
    "kicker": "HIRING CHANNELS",
    "title": "Where school networks can matter",
    "intro": "The value depends on the specific programme and role.",
    "kind": "grid",
    "items": [
      [
        "Consulting",
        "Target-school recruiting",
        "Check the firm’s campus recruiting and alumni channel."
      ],
      [
        "Investment banking",
        "School and internship pipeline",
        "Trace access to front-office internships and hiring."
      ],
      [
        "Technology R&D",
        "Lab and adviser fit",
        "Check research training and the lab’s work."
      ],
      [
        "Academia",
        "Research record",
        "Compare doctoral or postdoctoral fit and eligibility."
      ]
    ],
    "end": "A specific school and role matter more than the country label."
  },
  {
    "src": "/images/blog/study-abroad/foreign-degree-vs-india-degree-value-job-market/foreign-degree-vs-india-degree-value-in-job-market-hiring-signal-comparison.webp",
    "auditIndex": 56,
    "kicker": "SHORTLIST SIGNALS",
    "title": "What employers may test first",
    "intro": "The degree’s influence varies with the role.",
    "kind": "rows",
    "items": [
      [
        "IT and product",
        "Projects and technical tests",
        "Show coding, design or product decisions."
      ],
      [
        "Sales and operations",
        "Targets and track record",
        "Demonstrate communication and relevant results."
      ],
      [
        "Government and PSU",
        "Eligibility and exams",
        "Verify recognition or equivalence for the notice."
      ],
      [
        "Small businesses",
        "Immediate role fit",
        "Compare practical skills, referrals and pay expectations."
      ],
      [
        "Consulting, banking, R&D",
        "Programme fit",
        "Check the specific recruiting or research channel."
      ]
    ],
    "end": "Evidence and eligibility lead many shortlists."
  },
  {
    "src": "/images/blog/study-abroad/foreign-degree-vs-india-degree-value-job-market/foreign-degree-vs-india-degree-value-in-job-market-skills-first-evidence.webp",
    "auditIndex": 57,
    "unit": "%",
    "max": 100,
    "kicker": "SURVEY CONTEXT",
    "title": "Skills-first hiring changes the calculation",
    "intro": "Business Standard reported an Indeed survey in February 2025.",
    "kind": "bars",
    "items": [
      [
        "Indian employers adopting skills-first hiring",
        "80",
        "Reported share in the survey, not a hiring guarantee."
      ]
    ],
    "end": "A possible screen is degree eligibility, then work sample and interview. Survey fieldwork ran Dec 2024–Jan 2025."
  },
  {
    "src": "/images/blog/study-abroad/foreign-degree-vs-india-degree-value-job-market/foreign-degree-vs-india-degree-value-in-job-market-before-you-pay-filter.webp",
    "auditIndex": 58,
    "kicker": "BEFORE YOU PAY",
    "title": "Five checks before borrowing",
    "intro": "Compare the access and full cost with a domestic option.",
    "kind": "flow",
    "items": [
      [
        "Regulated role",
        "Check recognition",
        "Verify licensing and degree equivalence first."
      ],
      [
        "Target sector",
        "Read job ads",
        "Ask recent hires what the shortlist actually requires."
      ],
      [
        "University fit",
        "Trace outcomes",
        "Look for alumni in the role and programme-specific evidence."
      ],
      [
        "Added access",
        "Name the channel",
        "Identify the lab, employer pipeline or market the programme adds."
      ],
      [
        "Total cost",
        "Compare the full route",
        "Include tuition, living costs, borrowing and time before income."
      ]
    ],
    "end": "Treat the article’s 10% budget figure as a planning heuristic."
  }
];
for(const d of designs) for(const mobile of [false,true]) {
  const r=render(d,mobile);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${r.width}" height="${r.height}"><rect width="100%" height="100%" fill="#f5f1e7"/>${r.svg}</svg>`;
  const file=path.join(root,d.src.slice(1)).replace(/\.webp$/,mobile?'-mobile.webp':'.webp');
  await sharp(Buffer.from(svg)).resize({width:r.width*2}).webp({quality:85,effort:6}).toFile(file);
}
