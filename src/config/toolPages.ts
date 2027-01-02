// Free tools: the parent for every calculator, planner, checker and tool-style test.
// The hub at /tools/ (src/pages/tools/index.astro) and the sitemap read this file.
// Decision record: docs/tools-parent-page-decision-2027-01-02.md
//
// MOVED_TOOL_PAGES are tool pages that used to live under /blog/<category>/<slug>/. They still use
// BlogPostLayout (section="tools") and keep their dates here, so the visible date, the schema and
// the sitemap agree. Old URLs redirect permanently (src/pages/blog/[category]/[slug]/index.astro).

export type ToolTopicId = 'after-school' | 'study' | 'costs' | 'career' | 'job' | 'money' | 'skills' | 'freelance' | 'business' | 'counsellors';

export const TOOL_TOPICS: { id: ToolTopicId; title: string; intro: string }[] = [
  { id: 'after-school', title: 'Choosing a stream, course or career route', intro: 'Find courses and entrance exams that fit your subjects, and build a guidance booklet from your own answers.' },
  { id: 'study', title: 'Marks, grades and study plans', intro: 'Convert CGPA, work out the marks you still need and plan your study weeks.' },
  { id: 'costs', title: 'College costs, loans and scholarships', intro: 'See the full cost of a course, the EMI on a loan and how long the money takes to come back.' },
  { id: 'career', title: 'Career decisions and first steps', intro: 'Test a direction before you commit, prepare for internships and turn real work into proof.' },
  { id: 'job', title: 'Salary, offers and notice period', intro: 'Understand your in-hand pay, a hike, your benefits and the dates and money when you change jobs.' },
  { id: 'money', title: 'Savings and financial freedom', intro: 'Check how far your savings go and how many years your plan needs.' },
  { id: 'skills', title: 'Skills and AI', intro: 'Check which skill pays for your time and whether AI is really saving you hours.' },
  { id: 'freelance', title: 'Freelancing and pricing', intro: 'Set your rate, price projects and retainers, and see how many clients you need.' },
  { id: 'business', title: 'Running a small business', intro: 'Check break-even, margins and whether the business can run without you.' },
  { id: 'counsellors', title: 'For counsellors, teachers and mentors', intro: 'Forms and worksheets to use with students.' },
];

export type MovedToolPage = {
  categorySlug: string;
  slug: string;
  title: string;
  description: string;
  publishedAtISO: string;
  updatedAtISO?: string;
  readTimeMinutes?: number;
};

export const MOVED_TOOL_PAGES: MovedToolPage[] = [
  {
    categorySlug: 'skills',
    slug: 'skill-return-on-time-calculator',
    title: "Skill Return on Time Calculator: Is It Worth Your Hours?",
    description:
      "Free skill return on time calculator. Count learning, selling and working hours, see what each hour really returns, and compare two skills.",
    publishedAtISO: '2026-12-29',
    readTimeMinutes: 7,
  },
  {
    categorySlug: 'skills',
    slug: 'skill-vs-degree-return-calculator',
    title: "Skill vs Degree Return Calculator: Which Pays Sooner?",
    description:
      "Free skill vs degree return calculator for India. Compare money left after fees, loan interest and lost income, and see when a degree catches up.",
    publishedAtISO: '2026-12-29',
    readTimeMinutes: 5,
  },
  {
    categorySlug: 'skills',
    slug: 'high-income-skill-test-free',
    title: "High Income Skill Test (Free): What Is Holding Your Pay Back",
    description:
      "Free high income skill test. Check one skill for reliability, proof, buyers, price, delivery time and AI risk, and get the next step that raises pay.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'skills',
    slug: 'skill-stack-generator-for-career',
    title: "Skill Stack Generator: Build a Career Combination",
    description:
      "Build a skill stack in three slots: a core skill, a way to reach buyers and a multiplier. Turn it into one sentence you can test on a buyer.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'emergency-fund-calculator-for-freelancers-india',
    title: "Emergency Fund Calculator for Freelancers in India",
    description:
      "How big should a freelance emergency fund be? Set it from costs, income swings, client share and payment delay, and plan what to set aside.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'effective-hourly-rate-calculator-freelance',
    title: "Effective Hourly Rate Calculator for Freelance Jobs",
    description:
      "Count selling, revisions, admin and payment chasing to see what each freelance job really paid an hour, and which hours to cut first.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 5,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'freelance-hourly-rate-calculator-india',
    title: "Freelance Hourly Rate Calculator India: Find Your Floor",
    description:
      "Calculate your freelance hourly floor in rupees from living costs, business costs, tax money and sellable hours. Test a package price against it.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'freelancer-pipeline-tracker',
    title: "Freelancer Pipeline Tracker: Will Next Month's Money Arrive?",
    description:
      "Free freelancer pipeline tracker: list each job from enquiry to payment, see booked, overdue and quoted money, and your gap for the next 30 days.",
    publishedAtISO: '2026-12-30',
    readTimeMinutes: 7,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'retainer-pricing-calculator-india',
    title: "Retainer Pricing Calculator India: Set a Fair Monthly Fee",
    description:
      "Set a monthly retainer fee from real hours and costs, see what extra requests do to your hourly pay, and copy a clear agreement outline.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'break-even-calculator-for-small-service-business',
    title: "Break even calculator for small service business: jobs a month",
    description:
      "Break even calculator for small service business: enter costs, price, your pay and hours. See jobs needed a month, if they fit and your maximum loss.",
    publishedAtISO: '2026-12-27',
    readTimeMinutes: 6,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'how-to-price-a-project-calculator',
    title: "How to Price a Project: Calculator With Three Quote Levels",
    description:
      "Price a project from all the hours, costs and risk, check it against what the result is worth, and copy a clear quote with advance and revisions.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'presumptive-taxation-44ada-calculator-for-freelancers',
    title: "Presumptive Taxation 44ADA Calculator for Freelancers (2026-27)",
    description:
      "Presumptive taxation 44ADA calculator for freelancers, updated for section 58: check your limit, estimate tax for 2026-27 and see what to set aside.",
    publishedAtISO: '2026-12-29',
    readTimeMinutes: 6,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'freelancer-capacity-planner',
    title: "Freelancer Capacity Planner: How Many Clients Can I Handle?",
    description:
      "Freelancer capacity planner: see how many clients you can handle from your real weekly hours, current work, a heavy week and a 70% planning limit.",
    publishedAtISO: '2026-12-30',
    readTimeMinutes: 6,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'value-based-pricing-calculator-for-service',
    title: "Value Based Pricing Calculator for a Service",
    description:
      "Enter what the problem costs a client, the share you can fix and your hours. See a price range above your floor and well below the value.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 5,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'monthly-income-goal-to-clients-needed-calculator',
    title: "Income Goal Calculator: How Many Clients Do You Need?",
    description:
      "Turn a monthly income goal into clients needed. Includes monthly retainers, one-off jobs, clients who leave, tax, slow months and the hours you have.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'niche-selection-test-for-freelancers',
    title: "Niche Selection Test for Freelancers: Compare Three",
    description:
      "Score up to three freelance niches on pain, spending, reach, knowledge and staying power, then get a ten conversation test for the best one.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 5,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'client-profitability-calculator',
    title: "Client Profitability Calculator: What Each Client Pays an Hour",
    description:
      "Free client profitability calculator. Rank clients by pay per real hour, including calls, revisions and chasing payment, and see which to keep or reprice.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'client-concentration-risk-calculator',
    title: "Client Concentration Risk Calculator: Are You Too Reliant?",
    description:
      "Free client concentration risk calculator for freelancers and small firms. See your biggest client share, months of cover and what it takes to fix it.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'freelancing-business',
    slug: 'discount-request-reply-generator',
    title: "Discount Request Reply Generator: Trade, Do Not Just Cut",
    description:
      "Free discount request reply generator: see what a price cut costs you for each hour, then copy a polite reply that asks for something in return.",
    publishedAtISO: '2026-12-29',
    readTimeMinutes: 6,
  },
  {
    categorySlug: 'ai-future',
    slug: 'ai-checking-time-calculator',
    title: "Is AI Saving Me Time? Checking Time Calculator",
    description:
      "Test whether AI saves you time once briefing, checking and fixing are counted. Compare up to three real tasks and decide which to hand over.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'business-ownership',
    slug: 'subcontracting-margin-calculator-freelance',
    title: "Subcontracting Margin Calculator for Freelancers: Real Profit",
    description:
      "Subcontracting margin calculator for freelance work: count their fee, your checking hours, rework and late client payment to see what you really keep.",
    publishedAtISO: '2026-12-30',
    readTimeMinutes: 7,
  },
  {
    categorySlug: 'business-ownership',
    slug: 'month-off-test-for-business-owners',
    title: "Month Off Test for Business Owners: Can You Leave?",
    description:
      "Month off test for business owners: check who covers delivery, money and decisions while you are away, what pays you, and how to build up from one day.",
    publishedAtISO: '2026-12-30',
    readTimeMinutes: 7,
  },
  {
    categorySlug: 'business-ownership',
    slug: 'business-scalability-test-free',
    title: "Business Scalability Test Free: Can It Double?",
    description:
      "Business scalability test free: double your orders on paper and see hours, profit, cash and what breaks first. No sign-up, and figures stay with you.",
    publishedAtISO: '2026-12-30',
    readTimeMinutes: 6,
  },
  {
    categorySlug: 'business-ownership',
    slug: 'paid-workshop-pricing-calculator',
    title: "Paid Workshop Pricing Calculator: Seat Price and Break-Even",
    description:
      "Paid workshop pricing calculator: enter your hours, costs and likely paid seats to get a lowest seat price, a group fee and your break-even point.",
    publishedAtISO: '2026-12-30',
    readTimeMinutes: 7,
  },
  {
    categorySlug: 'job-search',
    slug: 'notice-period-last-working-day-calculator',
    title: "Last working day calculator: notice period in days or months",
    description:
      "Last working day calculator for your notice period: days or months, resignation day counted or not, leave set-off. Get your date and an email to HR.",
    publishedAtISO: '2026-12-27',
    readTimeMinutes: 5,
  },
  {
    categorySlug: 'job-search',
    slug: 'notice-period-buyout-calculator-india',
    title: "Notice period buyout calculator India: use the formula in your own letter",
    description:
      "Notice period buyout calculator for India: basic or gross pay, notice days, days served and leave. See the formula and copy an early release request.",
    publishedAtISO: '2026-12-27',
    readTimeMinutes: 5,
  },
  {
    categorySlug: 'job-search',
    slug: 'total-work-experience-calculator',
    title: "Total work experience calculator: several jobs, overlaps and gaps",
    description:
      "Total work experience calculator for several jobs: overlapping dates count once, gaps are listed, and you get years, months, days and a resume line.",
    publishedAtISO: '2026-12-27',
    readTimeMinutes: 5,
  },
  {
    categorySlug: 'salary-growth',
    slug: 'salary-hike-percentage-calculator',
    title: "Salary Hike Percentage Calculator: Headline vs Fixed Pay",
    description:
      "Use this salary hike percentage calculator to see your headline hike, fixed-pay hike, monthly fixed difference before tax and the CTC to ask for.",
    publishedAtISO: '2026-12-27',
    readTimeMinutes: 5,
  },
  {
    categorySlug: 'salary-growth',
    slug: 'inflation-adjusted-retirement-calculator-india',
    title: "Inflation Adjusted Retirement Calculator India: Future Cost",
    description:
      "See what ₹2 lakh a month becomes in 10, 15 or 20 years and the retirement corpus that matches, with your own price rise figure.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'salary-growth',
    slug: 'salary-growth-vs-saving-more-calculator',
    title: "Salary Growth vs Saving More: Calculator to Compare Both",
    description:
      "Compare cutting spending with raising income, side by side. See savings per year, your freedom target and how long each plan takes in today money.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'salary-growth',
    slug: 'lifestyle-inflation-calculator-salary-hike',
    title: "Lifestyle Inflation Calculator: What Your Salary Hike Does",
    description:
      "See how spending 0, 25, 50 or 100 percent of a salary hike changes your savings and your financial freedom date. Decide before it arrives.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'salary-growth',
    slug: 'savings-rate-calculator-years-to-retire-india',
    title: "Savings Rate Calculator: Years to Retire in India",
    description:
      "Find your savings rate and the years to retire in India, with PF counted properly, a ₹10 crore floor check and the rate your target date needs.",
    publishedAtISO: '2026-12-29',
    readTimeMinutes: 5,
  },
  {
    categorySlug: 'salary-growth',
    slug: 'financial-freedom-by-age-calculator-india',
    title: "Financial Freedom at 35 or 40: How Much Money Do You Need?",
    description:
      "How much money you need to be financially free at 35, 40 or any age in India, what to save each month and the income that takes.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'job-search',
    slug: 'job-application-tracker-free',
    title: "Job Application Tracker: Free, Shows What to Do Today",
    description:
      "Free job application tracker for India: add company, role, route and dates, see what to do today and export CSV. No sign-up. Saved in your browser only.",
    publishedAtISO: '2026-12-27',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'salary-growth',
    slug: 'hidden-salary-value-of-job-benefits-calculator',
    title: "Job Benefits Value Calculator: The Salary You Do Not See",
    description:
      "Value employer PF, gratuity, health cover, leave and paid tools, then see what freelancing or a business must bill each hour to match your job.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'salary-growth',
    slug: 'coast-fire-and-barista-fire-calculator-india',
    title: "Coast FIRE and Barista FIRE Calculator India",
    description:
      "Calculate your Coast FIRE and Barista FIRE numbers in rupees, compare them with full financial freedom and see how much rests on returns.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
  {
    categorySlug: 'salary-growth',
    slug: 'how-many-years-to-financial-freedom-calculator-india',
    title: "Years to Financial Freedom Calculator: India, by Your Income",
    description:
      "See how many years your income and spending need to reach financial freedom in India, and what earning more or spending less changes. Free, private.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 5,
  },
  {
    categorySlug: 'salary-growth',
    slug: 'how-long-will-my-savings-last-without-a-job-calculator',
    title: "How Long Will My Savings Last Without a Job? Calculator",
    description:
      "Calculate how many months your savings cover without a salary, with EMIs, yearly bills and health cover, and what to do at your number of months.",
    publishedAtISO: '2026-12-28',
    readTimeMinutes: 4,
  },
];

export type ToolCatalogItem = { href: string; name: string; summary: string; topic: ToolTopicId };

export const TOOL_CATALOG: ToolCatalogItem[] = [
  { href: '/tools/career-guidance-after-10th-pdf/', name: "Career guidance after 10th PDF", summary: "Free career guidance after 10th PDF: tick what you enjoy, say if you need to earn soon, then download a stream, diploma and ITI booklet or a blank sheet.", topic: 'after-school' },
  { href: '/tools/career-guidance-after-12th-pdf/', name: "Career guidance after 12th PDF", summary: "Free career guidance after 12th PDF you build yourself: pick your stream, marks, budget and priority, then download a booklet or a blank worksheet.", topic: 'after-school' },
  { href: '/tools/career-guidance-questionnaire-for-students/', name: "Career guidance questionnaire", summary: "Free career guidance questionnaire for students in India: print a blank PDF for Class 8 to college, or answer online and get a one-page summary.", topic: 'after-school' },
  { href: '/tools/career-route-finder/', name: "Career route finder", summary: "Search an editorial catalogue of career routes by work, skills, stage and entry route. Compare starting points without a generic career ranking.", topic: 'after-school' },
  { href: '/tools/course-entrance-exam-finder/', name: "Course and entrance exam finder", summary: "Filter broad after-12th course routes by stream, subjects and entrance exam, with dated official starting sources and clear eligibility limits.", topic: 'after-school' },
  { href: '/tools/mpc-pcm-course-finder/', name: "MPC and PCM course finder", summary: "Compare engineering, computing, architecture, defence and other MPC/PCM routes after Class 12 with subject checks and official starting pages.", topic: 'after-school' },
  { href: '/tools/bipc-pcb-course-finder/', name: "BiPC and PCB course finder", summary: "Compare medical, allied-health, agriculture, pharmacy and other BiPC/PCB routes after Class 12 with subject checks and official starting pages.", topic: 'after-school' },
  { href: '/tools/pcb-career-options-without-neet/', name: "PCB options without NEET", summary: "Compare PCB and BiPC course routes that do not use NEET as the selected entrance route, with subject checks, official starting pages and clear limits.", topic: 'after-school' },
  { href: '/tools/commerce-without-maths-course-finder/', name: "Commerce without Maths course finder", summary: "Compare course and entrance routes that may fit Commerce without Maths, with subject checks, official starting pages and clear limits.", topic: 'after-school' },
  { href: '/tools/degree-career-project-planner/', name: "Degree to career project planner", summary: "Test a degree before you pay fees. Pick B.Com, BBA, nursing, B.Tech, BCA, BA, B.Sc and more, then get a dated 30-day project and route checks.", topic: 'after-school' },
  { href: '/tools/student-parent-career-intake/', name: "Student and parent career intake", summary: "A free private worksheet for a student and a parent. It turns different concerns into one evidence-led next step. No sign-up or data upload.", topic: 'after-school' },
  { href: '/tools/cgpa-to-percentage-calculator/', name: "CGPA to percentage calculator", summary: "Free CGPA to percentage calculator with the working shown. Also percentage to CGPA, SGPA to CGPA by credits and a 4.0 scale. Private, with PDF.", topic: 'study' },
  { href: '/tools/marks-needed-to-reach-target-percentage/', name: "Marks needed for a target percentage", summary: "Find the marks you need in the final exam to reach a target percentage. Also overall percentage, attendance, best of five and average. Free and private.", topic: 'study' },
  { href: '/tools/study-timetable-maker/', name: "Study timetable maker", summary: "Free study timetable maker for students. Add subjects, exam dates and school hours, then edit a weekly grid and daily plan, print it or save a PDF.", topic: 'study' },
  { href: '/tools/life-skills-workbook-pdf/', name: "Life skills workbook PDF", summary: "Free life skills PDF workbook for students. Choose from the 10 WHO life skills, answer reflection questions, follow a 7-day activity and download one PDF.", topic: 'study' },
  { href: '/tools/education-loan-emi-calculator/', name: "Education loan EMI calculator", summary: "Work out your education loan EMI, the interest in the moratorium, the total cost and a year-by-year schedule. Compare two offers, then print or save a PDF.", topic: 'costs' },
  { href: '/tools/course-cost-planner/', name: "Course cost planner", summary: "Add tuition, living cost and one-time costs to see the full price of a course, the money still missing and what to do next. Free, private.", topic: 'costs' },
  { href: '/tools/education-cost-payback-planner/', name: "Education cost and payback planner", summary: "See what a course really costs, how long it may take to earn that money back, and what to check before you pay. Free and private.", topic: 'costs' },
  { href: '/tools/scholarship-application-planner/', name: "Scholarship application planner", summary: "Turn a scholarship notice into a dated plan with a document checklist and the money you still need. Free, private, copy to WhatsApp.", topic: 'costs' },
  { href: '/tools/study-abroad-readiness-planner/', name: "Study abroad readiness planner", summary: "Check the full cost, official sources, visa rules and backup plan before you pay a study-abroad deposit. Dated steps and questions to send. Free.", topic: 'costs' },
  { href: '/tools/course-provider-comparison/', name: "Course provider comparison", summary: "Compare two or three course providers on recognition, full cost, practice and results, spot warning signs and send questions in writing. Free.", topic: 'costs' },
  { href: '/tools/skill-vs-degree-return-calculator/', name: "Skill vs degree return calculator", summary: "Free skill vs degree return calculator for India. Compare money left after fees, loan interest and lost income, and see when a degree catches up.", topic: 'costs' },
  { href: '/tools/career-optionality-calculator/', name: "Career optionality calculator", summary: "Answer five questions to see how easy it is to change course after a career or course choice, and compare two paths side by side. Free.", topic: 'career' },
  { href: '/tools/career-decision-journal/', name: "Career decision journal", summary: "A free private career decision journal. Write what you believe, run one small test, set a review date and keep several entries on your phone.", topic: 'career' },
  { href: '/tools/career-experiment-planner/', name: "Career experiment planner", summary: "Test a career direction in 30 days. Get a dated week-by-week plan, a review day and three steps to start. Free, private, no sign-up.", topic: 'career' },
  { href: '/tools/career-change-runway-calculator/', name: "Career change runway calculator", summary: "Find out how many months your savings can carry a career change, the date they run out, and what to do before you resign. Free and private.", topic: 'career' },
  { href: '/tools/informational-interview-planner/', name: "Informational interview planner", summary: "Get a message to send, five questions and a thank-you note for a career conversation with a senior or professional. Free and private.", topic: 'career' },
  { href: '/tools/internship-readiness-planner/', name: "Internship readiness planner", summary: "Get dated steps, a message to send and a scam check before you apply for an internship. Free, private, no sign-up.", topic: 'career' },
  { href: '/tools/portfolio-quality-checker/', name: "Portfolio quality checker", summary: "Check if your portfolio shows the problem, your process and a real result. Get fixes, dated steps and a project write-up to copy. Free and private.", topic: 'career' },
  { href: '/tools/resume-skills-evidence-builder/', name: "Resume skills evidence builder", summary: "Build a truthful resume bullet from one real skill example, with a private browser-local worksheet and no invented numbers.", topic: 'career' },
  { href: '/tools/skill-to-service-mapper/', name: "Skill to service mapper", summary: "Turn one skill into a first offer to test. Get a one-line offer, a message to send, dated steps and safety limits. Free and private.", topic: 'career' },
  { href: '/tools/student-business-idea-feasibility-calculator/', name: "Student business idea calculator", summary: "Check if a small student business idea can make money: break-even sales, profit per hour and a dated test plan with real buyers. Free and private.", topic: 'career' },
  { href: '/tools/ctc-to-in-hand-salary-calculator/', name: "CTC to in-hand salary calculator", summary: "Turn your CTC into monthly in-hand pay with PF, gratuity, professional tax and income tax shown line by line. Compare two offers, then print or save a PDF.", topic: 'job' },
  { href: '/tools/salary-hike-percentage-calculator/', name: "Salary hike percentage calculator", summary: "Use this salary hike percentage calculator to see your headline hike, fixed-pay hike, monthly fixed difference before tax and the CTC to ask for.", topic: 'job' },
  { href: '/tools/hidden-salary-value-of-job-benefits-calculator/', name: "Job benefits value calculator", summary: "Value employer PF, gratuity, health cover, leave and paid tools, then see what freelancing or a business must bill each hour to match your job.", topic: 'job' },
  { href: '/tools/notice-period-last-working-day-calculator/', name: "Last working day calculator", summary: "Last working day calculator for your notice period: days or months, resignation day counted or not, leave set-off. Get your date and an email to HR.", topic: 'job' },
  { href: '/tools/notice-period-buyout-calculator-india/', name: "Notice period buyout calculator", summary: "Notice period buyout calculator for India: basic or gross pay, notice days, days served and leave. See the formula and copy an early release request.", topic: 'job' },
  { href: '/tools/total-work-experience-calculator/', name: "Total work experience calculator", summary: "Total work experience calculator for several jobs: overlapping dates count once, gaps are listed, and you get years, months, days and a resume line.", topic: 'job' },
  { href: '/tools/job-application-tracker-free/', name: "Job application tracker", summary: "Free job application tracker for India: add company, role, route and dates, see what to do today and export CSV. No sign-up. Saved in your browser only.", topic: 'job' },
  { href: '/tools/how-many-years-to-financial-freedom-calculator-india/', name: "Years to financial freedom calculator", summary: "See how many years your income and spending need to reach financial freedom in India, and what earning more or spending less changes. Free, private.", topic: 'money' },
  { href: '/tools/financial-freedom-by-age-calculator-india/', name: "Financial freedom by age calculator", summary: "How much money you need to be financially free at 35, 40 or any age in India, what to save each month and the income that takes.", topic: 'money' },
  { href: '/tools/savings-rate-calculator-years-to-retire-india/', name: "Savings rate calculator", summary: "Find your savings rate and the years to retire in India, with PF counted properly, a ₹10 crore floor check and the rate your target date needs.", topic: 'money' },
  { href: '/tools/coast-fire-and-barista-fire-calculator-india/', name: "Coast FIRE and Barista FIRE calculator", summary: "Calculate your Coast FIRE and Barista FIRE numbers in rupees, compare them with full financial freedom and see how much rests on returns.", topic: 'money' },
  { href: '/tools/inflation-adjusted-retirement-calculator-india/', name: "Inflation-adjusted retirement calculator", summary: "See what ₹2 lakh a month becomes in 10, 15 or 20 years and the retirement corpus that matches, with your own price rise figure.", topic: 'money' },
  { href: '/tools/lifestyle-inflation-calculator-salary-hike/', name: "Lifestyle inflation calculator", summary: "See how spending 0, 25, 50 or 100 percent of a salary hike changes your savings and your financial freedom date. Decide before it arrives.", topic: 'money' },
  { href: '/tools/salary-growth-vs-saving-more-calculator/', name: "Salary growth vs saving more calculator", summary: "Compare cutting spending with raising income, side by side. See savings per year, your freedom target and how long each plan takes in today money.", topic: 'money' },
  { href: '/tools/how-long-will-my-savings-last-without-a-job-calculator/', name: "How long will my savings last calculator", summary: "Calculate how many months your savings cover without a salary, with EMIs, yearly bills and health cover, and what to do at your number of months.", topic: 'money' },
  { href: '/tools/high-income-skill-test-free/', name: "High income skill test", summary: "Free high income skill test. Check one skill for reliability, proof, buyers, price, delivery time and AI risk, and get the next step that raises pay.", topic: 'skills' },
  { href: '/tools/skill-return-on-time-calculator/', name: "Skill return on time calculator", summary: "Free skill return on time calculator. Count learning, selling and working hours, see what each hour really returns, and compare two skills.", topic: 'skills' },
  { href: '/tools/skill-stack-generator-for-career/', name: "Skill stack generator", summary: "Build a skill stack in three slots: a core skill, a way to reach buyers and a multiplier. Turn it into one sentence you can test on a buyer.", topic: 'skills' },
  { href: '/tools/ai-checking-time-calculator/', name: "AI checking time calculator", summary: "Test whether AI saves you time once briefing, checking and fixing are counted. Compare up to three real tasks and decide which to hand over.", topic: 'skills' },
  { href: '/tools/freelance-hourly-rate-calculator-india/', name: "Freelance hourly rate calculator", summary: "Calculate your freelance hourly floor in rupees from living costs, business costs, tax money and sellable hours. Test a package price against it.", topic: 'freelance' },
  { href: '/tools/effective-hourly-rate-calculator-freelance/', name: "Effective hourly rate calculator", summary: "Count selling, revisions, admin and payment chasing to see what each freelance job really paid an hour, and which hours to cut first.", topic: 'freelance' },
  { href: '/tools/how-to-price-a-project-calculator/', name: "Project price calculator", summary: "Price a project from all the hours, costs and risk, check it against what the result is worth, and copy a clear quote with advance and revisions.", topic: 'freelance' },
  { href: '/tools/value-based-pricing-calculator-for-service/', name: "Value-based pricing calculator", summary: "Enter what the problem costs a client, the share you can fix and your hours. See a price range above your floor and well below the value.", topic: 'freelance' },
  { href: '/tools/retainer-pricing-calculator-india/', name: "Retainer pricing calculator", summary: "Set a monthly retainer fee from real hours and costs, see what extra requests do to your hourly pay, and copy a clear agreement outline.", topic: 'freelance' },
  { href: '/tools/monthly-income-goal-to-clients-needed-calculator/', name: "Income goal to clients needed calculator", summary: "Turn a monthly income goal into clients needed. Includes monthly retainers, one-off jobs, clients who leave, tax, slow months and the hours you have.", topic: 'freelance' },
  { href: '/tools/freelancer-capacity-planner/', name: "Freelancer capacity planner", summary: "Freelancer capacity planner: see how many clients you can handle from your real weekly hours, current work, a heavy week and a 70% planning limit.", topic: 'freelance' },
  { href: '/tools/freelancer-pipeline-tracker/', name: "Freelancer pipeline tracker", summary: "Free freelancer pipeline tracker: list each job from enquiry to payment, see booked, overdue and quoted money, and your gap for the next 30 days.", topic: 'freelance' },
  { href: '/tools/client-profitability-calculator/', name: "Client profitability calculator", summary: "Free client profitability calculator. Rank clients by pay per real hour, including calls, revisions and chasing payment, and see which to keep or reprice.", topic: 'freelance' },
  { href: '/tools/client-concentration-risk-calculator/', name: "Client concentration risk calculator", summary: "Free client concentration risk calculator for freelancers and small firms. See your biggest client share, months of cover and what it takes to fix it.", topic: 'freelance' },
  { href: '/tools/emergency-fund-calculator-for-freelancers-india/', name: "Emergency fund calculator for freelancers", summary: "How big should a freelance emergency fund be? Set it from costs, income swings, client share and payment delay, and plan what to set aside.", topic: 'freelance' },
  { href: '/tools/niche-selection-test-for-freelancers/', name: "Niche selection test for freelancers", summary: "Score up to three freelance niches on pain, spending, reach, knowledge and staying power, then get a ten conversation test for the best one.", topic: 'freelance' },
  { href: '/tools/discount-request-reply-generator/', name: "Discount request reply generator", summary: "Free discount request reply generator: see what a price cut costs you for each hour, then copy a polite reply that asks for something in return.", topic: 'freelance' },
  { href: '/tools/presumptive-taxation-44ada-calculator-for-freelancers/', name: "44ADA presumptive tax calculator", summary: "Presumptive taxation 44ADA calculator for freelancers, updated for section 58: check your limit, estimate tax for 2026-27 and see what to set aside.", topic: 'freelance' },
  { href: '/tools/break-even-calculator-for-small-service-business/', name: "Break-even calculator for a service business", summary: "Break even calculator for small service business: enter costs, price, your pay and hours. See jobs needed a month, if they fit and your maximum loss.", topic: 'business' },
  { href: '/tools/business-scalability-test-free/', name: "Business scalability test", summary: "Business scalability test free: double your orders on paper and see hours, profit, cash and what breaks first. No sign-up, and figures stay with you.", topic: 'business' },
  { href: '/tools/month-off-test-for-business-owners/', name: "Month off test for business owners", summary: "Month off test for business owners: check who covers delivery, money and decisions while you are away, what pays you, and how to build up from one day.", topic: 'business' },
  { href: '/tools/subcontracting-margin-calculator-freelance/', name: "Subcontracting margin calculator", summary: "Subcontracting margin calculator for freelance work: count their fee, your checking hours, rework and late client payment to see what you really keep.", topic: 'business' },
  { href: '/tools/paid-workshop-pricing-calculator/', name: "Paid workshop pricing calculator", summary: "Paid workshop pricing calculator: enter your hours, costs and likely paid seats to get a lowest seat price, a group fee and your break-even point.", topic: 'business' },
  { href: '/tools/career-counselling-form/', name: "Career counselling form", summary: "Free career counselling form to fill in, print or download as a PDF. Has an IT version, a made-up example and an invitation letter maker. Private.", topic: 'counsellors' },
  { href: '/tools/student-mentoring-form-and-report/', name: "Student mentoring form and report", summary: "Free student mentoring form and report format. Record each session, track agreed actions, then download a PDF or print it. Private, with no sign-up.", topic: 'counsellors' },
  { href: '/tools/career-database-verification-workbench/', name: "Career facts checking workbench", summary: "A private browser-local workbench for preparing primary-source review packets for queued career records. It does not publish or verify records automatically.", topic: 'counsellors' },
  { href: '/tools/course-eligibility-verification-workbench/', name: "Course eligibility checking workbench", summary: "Prepare browser-local evidence packets for course and entrance-rule review. This tool does not verify or publish admission data.", topic: 'counsellors' },
];

export const getMovedToolPage = (slug: string) => MOVED_TOOL_PAGES.find((page) => page.slug === slug);

export function getToolPageLastModifiedISO(page: MovedToolPage): string {
  return page.updatedAtISO && page.updatedAtISO > page.publishedAtISO ? page.updatedAtISO : page.publishedAtISO;
}

/** Dates for a moved tool page, looked up from its canonical URL (/tools/<slug>/). */
export function getToolPageDates(canonicalOrPath: string): { publishedAtISO?: string; updatedAtISO?: string } {
  const slug = canonicalOrPath.replace(/^https?:\/\/[^/]+/, '').split('/').filter(Boolean).at(-1) ?? '';
  const page = getMovedToolPage(slug);
  if (!page) return {};
  const last = getToolPageLastModifiedISO(page);
  return { publishedAtISO: page.publishedAtISO, updatedAtISO: last !== page.publishedAtISO ? last : undefined };
}

/** Blog guides that carry a helper tool inside the article (category/slug). Listed on /tools/ under the guide's topic. */
export const GUIDE_HELPER_PAGES: string[] = [
  'career-guidance/how-to-ask-someone-to-be-your-mentor',
  'career-guidance/building-a-backup-career-plan-b-india',
  'career-guidance/weekly-career-review-template',
  'skills/proof-of-work-portfolio-ideas-for-non-coders',
  'skills/20-hour-learning-plan-template',
  'skills/learn-copywriting-by-rewriting-real-pages',
  'skills/when-to-stop-learning-and-start-selling',
  'skills/tutorial-hell-how-to-get-out',
  'skills/paid-course-or-free-learning-how-to-decide',
  'skills/how-to-measure-skill-progress',
  'skills/specialist-or-generalist-for-higher-income',
  'skills/guaranteed-placement-course-real-or-fake',
  'skills/deliberate-practice-plan-template',
  'skills/skills-that-pay-in-dollars-from-india',
  'skills/should-i-learn-coding-or-sales',
  'skills/90-day-plan-to-learn-a-new-skill',
  'skills/which-skill-is-best-for-future',
  'skills/which-skill-can-i-sell-in-3-months',
  'skills/how-to-find-time-to-learn-a-skill-with-a-full-time-job',
  'skills/course-fee-refund-not-given-what-to-do',
  'skills/case-study-template-for-portfolio-with-no-experience',
  'skills/is-my-skill-in-demand-how-to-check',
  'freelancing-business/how-many-people-to-contact-to-get-one-client',
  'freelancing-business/how-to-ask-for-a-case-study-permission',
  'freelancing-business/how-to-get-your-first-freelance-client-india',
  'freelancing-business/retainer-agreement-template-india',
  'freelancing-business/discovery-call-script-for-service-business',
  'freelancing-business/gst-on-freelance-income-from-foreign-clients',
  'freelancing-business/not-getting-freelance-orders-on-fiverr-or-upwork',
  'freelancing-business/how-to-raise-freelance-rates-with-existing-clients',
  'freelancing-business/should-i-quit-my-job-to-freelance',
  'freelancing-business/revision-limit-clause-wording',
  'freelancing-business/how-to-upsell-a-service-without-pushing',
  'freelancing-business/client-onboarding-checklist-freelancer',
  'freelancing-business/client-retention-message-templates',
  'freelancing-business/pilot-project-proposal-template-for-freelancers',
  'freelancing-business/when-to-stop-charging-hourly',
  'freelancing-business/message-to-friends-asking-for-freelance-work',
  'freelancing-business/how-to-fire-a-bad-client-politely-message',
  'freelancing-business/how-to-price-work-done-with-ai',
  'freelancing-business/freelance-quotation-format-india',
  'freelancing-business/red-flag-client-checklist',
  'freelancing-business/how-to-reply-when-client-says-too-expensive',
  'freelancing-business/how-to-find-businesses-that-need-your-skill',
  'freelancing-business/how-to-charge-us-clients-from-india',
  'freelancing-business/export-of-services-lut-for-freelancers',
  'freelancing-business/how-to-show-work-samples-to-a-business-owner',
  'freelancing-business/how-to-receive-international-payments-freelancer-india',
  'freelancing-business/how-to-reply-when-client-says-i-will-think-about-it',
  'freelancing-business/one-page-offer-template-for-service',
  'freelancing-business/freelance-agreement-format-india',
  'freelancing-business/linkedin-message-to-get-clients-not-a-job',
  'freelancing-business/what-to-do-after-50-messages-with-no-reply',
  'freelancing-business/how-to-turn-freelance-service-into-fixed-price-package',
  'freelancing-business/how-to-ask-a-client-for-a-testimonial',
  'freelancing-business/three-tier-pricing-template-for-services',
  'freelancing-business/how-to-ask-for-advance-payment-politely',
  'freelancing-business/how-to-get-referrals-from-past-clients-script',
  'freelancing-business/freelance-invoice-format-india',
  'freelancing-business/can-i-freelance-while-working-full-time-india',
  'freelancing-business/how-to-offer-a-service-on-whatsapp-without-spamming',
  'freelancing-business/monthly-client-report-template',
  'freelancing-business/how-to-turn-one-time-client-into-retainer',
  'freelancing-business/payment-milestone-schedule-template',
  'freelancing-business/free-trial-or-paid-pilot-for-first-client',
  'freelancing-business/how-to-handle-extra-work-requests-from-clients',
  'freelancing-business/questions-to-ask-a-client-before-starting-a-project',
  'freelancing-business/how-to-manage-irregular-freelance-income-india',
  'freelancing-business/scope-of-work-template-india',
  'freelancing-business/how-to-test-a-business-idea-before-investing',
  'freelancing-business/how-to-sell-to-local-businesses-in-india',
  'freelancing-business/client-not-paying-freelancer-india',
  'freelancing-business/cold-message-template-to-offer-a-service-india',
  'college-degrees/original-certificates-not-returned-what-to-do',
  'freelancing-business/client-offboarding-and-handover-template',
  'freelancing-business/follow-up-message-after-sending-quote-no-reply',
  'freelancing-business/usd-rate-for-indian-freelancer-by-skill',
  'college-degrees/education-loan-worth-it-india-private-college',
  'college-degrees/education-loan-rejected-what-to-do',
  'ai-future/ai-proof-your-freelance-service',
  'ai-future/will-ai-replace-my-job-check-your-tasks',
  'ai-future/how-to-verify-ai-output-before-sending-to-client',
  'ai-future/how-to-use-ai-without-losing-your-skill',
  'ai-future/services-ai-made-cheaper-what-to-sell-instead',
  'ai-future/skills-ai-cannot-check-for-you',
  'parents/how-to-convince-parents-for-your-career-choice',
  'business-ownership/digital-product-ideas-from-your-job-skill',
  'business-ownership/proprietorship-vs-llp-vs-private-limited-for-consultants',
  'business-ownership/sweat-equity-vs-salary-how-to-decide',
  'business-ownership/service-business-ideas-for-salaried-professionals',
  'business-ownership/what-to-delegate-first-in-a-small-business',
  'business-ownership/bootstrapping-checklist-india',
  'business-ownership/sop-template-for-solo-business',
  'business-ownership/buying-a-small-business-in-india-checklist',
  'business-ownership/how-to-hire-your-first-freelancer-as-a-solo-business',
  'business-ownership/how-to-productize-consulting-service-india',
  'business-ownership/udyam-registration-benefits-for-freelancers',
  'business-ownership/partnership-terms-checklist-between-friends-india',
  'job-search/company-not-giving-salary-slip-what-to-do',
  'business-ownership/business-without-investment-from-your-skill',
  'business-ownership/profit-share-offer-at-work-what-to-ask',
  'job-search/cold-email-for-internship-with-proof',
  'business-ownership/ai-automation-services-to-sell-to-small-businesses',
  'business-ownership/licensing-and-royalty-income-basics-india',
  'business-ownership/online-course-idea-validation-checklist',
  'business-ownership/newsletter-business-model-for-professionals-india',
  'job-search/should-i-accept-a-counter-offer',
  'job-search/signs-you-may-be-laid-off-and-what-to-prepare',
  'job-search/background-verification-failed-what-to-do',
  'job-search/employer-not-depositing-pf-what-to-do',
  'job-search/how-to-ask-for-a-job-referral',
  'job-search/put-on-performance-improvement-plan-what-to-do',
  'job-search/company-not-giving-relieving-letter-what-to-do',
  'job-search/company-not-paying-salary-what-to-do',
  'job-search/can-i-resign-during-probation-period-india',
  'job-search/how-to-ask-for-joining-date-extension',
  'job-search/manager-not-accepting-resignation-what-to-do',
  'job-search/how-to-compare-two-job-offers',
  'job-search/paid-money-for-fake-job-what-to-do',
  'salary-growth/financial-freedom-with-home-loan-emi',
  'job-search/internship-stipend-not-paid-what-to-do',
  'job-search/lost-my-job-what-to-do-india',
  'job-search/30-60-90-day-plan-for-new-job-india',
  'job-search/how-to-get-a-job-without-experience-india',
  'salary-growth/esop-vs-higher-salary-how-to-decide-india',
  'business-ownership/youtube-for-client-acquisition-professionals',
  'job-search/company-forcing-me-to-resign-what-to-do',
  'salary-growth/how-to-write-self-appraisal-comments-with-proof',
  'business-ownership/should-i-join-an-early-startup-for-ownership',
  'salary-growth/promised-hike-not-given-what-to-do',
  'business-ownership/freelancer-to-agency-transition-india',
  'salary-growth/how-much-income-do-i-need-to-retire-in-15-years',
  'salary-growth/is-my-career-scalable',
  'salary-growth/how-to-know-if-your-skill-has-a-salary-ceiling',
  'business-ownership/sell-templates-online-from-india',
  'salary-growth/dual-income-couple-financial-freedom-plan-india',
  'business-ownership/no-code-micro-product-ideas-for-professionals',
  'business-ownership/how-to-validate-a-digital-product-before-creating-it',
  'salary-growth/supporting-parents-and-retiring-early-india',
  'business-ownership/automate-client-work-with-ai-as-a-freelancer',
  'job-search/can-i-leave-job-with-employment-bond-india',
  'interviews/follow-up-email-after-interview-no-response',
  'job-search/full-and-final-settlement-not-received-india',
  'job-search/how-to-decline-a-job-offer-after-accepting',
  'job-search/how-to-check-job-offer-letter-real-or-fake',
  'job-search/offer-letter-revoked-after-resignation',
  'job-search/not-getting-interview-calls-what-to-fix',
  'job-search/company-not-giving-form-16-what-to-do',
  'job-search/company-delaying-joining-date-what-to-do',
  'salary-growth/what-to-do-with-first-10-lakh-savings-india',
  'portfolio-proof-of-work/public-learning-log-ideas',
  'government-jobs/when-to-quit-government-exam-preparation',
  'portfolio-proof-of-work/how-to-get-feedback-on-your-work-from-professionals',
];
