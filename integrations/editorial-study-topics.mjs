/** Exact article assignments for study and workplace skill covers. */
const groups = {
  skills: {
    communication: [
      'business-communication-skills-india','customer-service-skills-examples-and-how-to-build-them-india',
      'how-to-build-vocabulary-skills-english-india','how-to-improve-communication-skills-india',
      'how-to-improve-debating-persuasion-and-storytelling-skills-india','how-to-improve-email-writing-skills-for-work-india',
      'how-to-improve-english-speaking-skills-at-home-india','how-to-improve-presentation-skills-india',
      'how-to-improve-public-speaking-skills-india','how-to-improve-sales-and-negotiation-skills-india',
      'how-to-improve-writing-skills-india'
    ],
    'data-work': [
      'advanced-excel-skills-for-jobs-india','everyday-maths-for-business-careers-india',
      'how-to-develop-analytical-skills-india','how-to-improve-aptitude-skills-india',
      'how-to-improve-logical-thinking-and-reasoning-skills-india','how-to-improve-math-skills-india',
      'how-to-improve-problem-solving-and-critical-thinking-skills-india','research-skills-examples-and-how-to-build-them-india'
    ],
    collaboration: [
      'emotional-intelligence-skills-examples-and-how-to-build-them-india','empathy-and-social-skills-examples-and-how-to-build-them-india',
      'how-to-build-leadership-skills-as-a-student-or-fresher-india','how-to-develop-networking-skills-india',
      'interpersonal-skills-and-active-listening-india','mentoring-skills-and-how-to-mentor-juniors-india',
      'teamwork-skills-examples-and-how-to-build-them-india'
    ],
    'work-planning': [
      'adaptability-skills-examples-and-how-to-build-them-india','career-development-plan-at-work-linking-your-growth-to-business-goals-india',
      'career-development-skills','goal-setting-skills-and-how-to-set-goals-that-work-india',
      'organizational-skills-examples-and-how-to-build-them-india','project-management-skills-and-how-to-build-them-india',
      'self-management-skills-examples-and-how-to-build-them-india','time-management-skills-for-students-and-freshers-india'
    ],
    'study-practice': [
      '10-core-life-skills-by-who-examples-and-practice-india','21st-century-skills-examples-for-students-india',
      'college-and-career-readiness-skills-for-students-india','employability-skills-for-graduates-india',
      'how-to-assess-your-own-skills-for-a-career-free-india','how-to-develop-observation-skills-india',
      'how-to-improve-reading-skills-and-comprehension-india','how-to-learn-a-new-skill-and-prove-it-india',
      'study-skills-for-students-how-to-improve-india','what-are-life-skills-examples-and-how-to-build-them-india'
    ]
  },
  'college-degrees': {
    'course-costs': [
      'distance-mba-worth-it-india','education-loan-secured-or-unsecured-india','education-loan-worth-it-india-private-college',
      'is-executive-mba-worth-it-in-india','is-iim-worth-the-cost-india','how-to-compare-colleges-for-career-outcome-india'
    ],
    'study-practice': [
      'msc-entrance-routes-after-bsc-india','online-and-free-courses-for-college-students-india',
      'returning-to-study-as-an-adult-or-mature-student-india','summer-and-vacation-courses-for-students-india',
      'swayam-and-free-government-online-courses-for-students-india','skill-courses-to-do-during-class-11-and-12-india'
    ]
  },
  'skill-roadmaps': {
    'work-planning': ['product-manager-skills-roadmap-india'],
    design: ['ux-design-career-path-india']
  },
  'career-options': {
    communication: ['career-options-for-people-good-at-communication-india','mass-communication-career-options-india','soft-skills-trainer-career-india']
  }
};
const assignments = new Map();
for (const [category, keys] of Object.entries(groups)) for (const [key, slugs] of Object.entries(keys)) for (const slug of slugs) {
  const route = category + '/' + slug;
  if (assignments.has(route)) throw new Error('Duplicate cover assignment ' + route);
  assignments.set(route, key);
}
export const studyCoverKey = (category, slug) => assignments.get(category + '/' + slug);
