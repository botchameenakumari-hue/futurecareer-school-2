/** Education covers are assigned to reviewed routes by their actual decision or subject. */
const groups = {
  'placement-report': [
    'college-degrees/highest-package-vs-median-ctc-meaning-india',
    'college-degrees/how-to-read-college-placement-report-india',
    'college-degrees/private-college-vs-government-college-career-outcomes-india',
    'college-degrees/mba-salary-growth-over-time-india'
  ],
  'degree-choice': [
    'career-guidance/career-options-after-failing-12th-india',
    'career-guidance/confused-about-your-career-after-graduation-how-to-decide-step-by-step-india',
    'career-options/career-options-after-12th-for-girls-in-india',
    'career-options/career-options-after-12th-humanities',
    'career-options/career-options-after-12th-pcb',
    'career-options/career-options-after-12th-science-except-engineering-and-medical',
    'career-options/career-options-after-a-postgraduate-degree-ma-msc-mcom-msw-how-to-use-it-india',
    'career-options/career-options-after-dropping-out-of-college-india',
    'career-options/career-options-after-graduation',
    'career-options/career-options-after-graduation-with-low-marks-or-below-50-percent-india',
    'career-options/career-options-after-ma-in-india',
    'career-options/pcm-career-options-with-salary',
    'career-options/social-work-degree-and-msw-careers-india',
    'college-degrees/bba-scope-in-future',
    'college-degrees/best-courses-after-ba-for-good-salary-india',
    'college-degrees/best-courses-for-bba-students',
    'college-degrees/best-postgraduate-courses-for-science-students-india',
    'college-degrees/bms-vs-bba-which-to-choose-india',
    'college-degrees/bsc-courses-after-12th-pcb-bipc',
    'college-degrees/courses-after-12th-for-mec-and-cec-students-india',
    'college-degrees/courses-for-bio-maths-students-after-12th-india',
    'college-degrees/gate-and-other-entry-routes-after-bsc-in-physics-maths-and-chemistry-india',
    'college-degrees/high-salary-courses-for-bipc-students',
    'college-degrees/lateral-entry-mba-india',
    'college-degrees/msc-vs-mba-india',
    'college-degrees/mtech-ms-gate-or-a-job-after-btech-ece-eee-and-cse-how-to-decide-india',
    'college-degrees/what-to-do-after-a-bba-or-business-management-diploma-india',
    'college-degrees/which-diploma-course-is-best-for-future-india'
  ],
  'trade-training': [
    'college-degrees/best-diploma-courses-after-12th',
    'college-degrees/iti-career-options',
    'college-degrees/iti-courses-after-10th-and-12th-which-trade-to-choose-india',
    'college-degrees/polytechnic-diploma-after-10th-which-trade-to-choose',
    'college-degrees/vocational-courses-after-12th-india'
  ],
  'subject-choice': [
    'career-guidance/i-am-confused-about-my-career-after-10th',
    'career-options/what-to-do-after-failing-class-10-india',
    'career-options/what-to-do-after-failing-class-12-india',
    'college-degrees/computer-courses-for-arts-students-india',
    'college-degrees/computer-courses-for-school-students-class-8-to-10-india',
    'college-degrees/courses-for-school-students-class-8-to-12-india',
    'college-degrees/courses-for-weak-students-after-10th-india',
    'college-degrees/should-i-take-drop-year-after-12th',
    'stream-selection/coding-vs-pcm-for-future-engineers',
    'stream-selection/cuet-vs-jee-which-is-better-for-career',
    'stream-selection/engineering-vs-other-streams-which-is-better-career-india',
    'stream-selection/what-to-do-after-class-8-india',
    'stream-selection/which-stream-to-choose-in-11th'
  ],
  'family-guidance': [
    'parents/how-to-guide-child-in-career-selection-india',
    'parents/how-to-support-child-during-career-confusion',
    'parents/signs-of-career-confusion-in-teenager-india',
    'parents/who-should-choose-a-childs-career-parents-or-child-india'
  ],
  'course-costs': [
    'parents/expensive-coaching-vs-skill-building-which-is-better-for-child',
    'parents/how-much-to-spend-on-child-education-india',
    'college-degrees/free-and-subsidised-skill-courses-for-sc-and-st-students-india',
    'college-degrees/scholarships-for-sc-and-st-students-for-professional-and-postgraduate-courses-india'
  ],
  'work-planning': ['career-guidance/career-plan-for-college-students-first-year-to-final-year-india'],
  'study-practice': [
    'career-guidance/what-to-do-after-failing-degree-subjects-or-having-backlogs-india',
    'college-degrees/bridge-courses-for-students-india',
    'college-degrees/certificate-courses-for-life-science-students-india',
    'college-degrees/courses-for-mca-students-and-graduates-india',
    'college-degrees/research-topics-and-project-ideas-for-business-and-mba-students-india',
    'college-degrees/restarting-education-after-dropping-out-of-school-or-college-routes-india',
    'college-degrees/value-added-and-add-on-courses-for-undergraduates-how-to-choose-india',
    'college-degrees/vendor-certificates-from-microsoft-google-and-others-for-students-when-worth-it-india'
  ]
};
const routes = new Map();
for (const [key, list] of Object.entries(groups)) for (const route of list) {
  if (routes.has(route)) throw new Error('Duplicate education cover: ' + route);
  routes.set(route, key);
}
export const educationCoverKey = (category, slug) => routes.get(category + '/' + slug);
