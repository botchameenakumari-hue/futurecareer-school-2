// Image dimensions and cover assignments for the self-rating pages.
export const ASSESSMENT_PRACTICE = {
  "confused-after-10th": {
    "slug": "confused-about-career-after-10th-test",
    "desktopHeight": 1582,
    "mobileHeight": 3485
  },
  "communication": {
    "slug": "communication-skills-assessment",
    "desktopHeight": 1582,
    "mobileHeight": 3359
  },
  "soft-skills": {
    "slug": "soft-skills-self-assessment",
    "desktopHeight": 1535,
    "mobileHeight": 3134
  },
  "burnout-self-assessment": {
    "slug": "burnout-self-assessment",
    "desktopHeight": 1825,
    "mobileHeight": 3301
  },
  "career-readiness-self-assessment": {
    "slug": "career-readiness-self-assessment",
    "desktopHeight": 1833,
    "mobileHeight": 3821
  },
  "decision-making-skills-assessment": {
    "slug": "decision-making-skills-assessment",
    "desktopHeight": 1890,
    "mobileHeight": 3625
  },
  "exam-stress-self-assessment": {
    "slug": "exam-stress-self-assessment",
    "desktopHeight": 1696,
    "mobileHeight": 3422
  },
  "internship-readiness-self-assessment": {
    "slug": "internship-readiness-self-assessment",
    "desktopHeight": 1993,
    "mobileHeight": 4073
  },
  "interview-readiness-self-assessment": {
    "slug": "interview-readiness-self-assessment",
    "desktopHeight": 1890,
    "mobileHeight": 3872
  },
  "job-fit-self-assessment": {
    "slug": "job-fit-self-assessment",
    "desktopHeight": 1689,
    "mobileHeight": 3548
  },
  "leadership-skills-self-assessment": {
    "slug": "leadership-skills-self-assessment",
    "desktopHeight": 1696,
    "mobileHeight": 3677
  },
  "life-skills-self-assessment": {
    "slug": "life-skills-self-assessment",
    "desktopHeight": 1682,
    "mobileHeight": 3197
  },
  "promotion-readiness-assessment": {
    "slug": "promotion-readiness-assessment",
    "desktopHeight": 1754,
    "mobileHeight": 3821
  },
  "resilience-and-growth-mindset-assessment": {
    "slug": "resilience-and-growth-mindset-assessment",
    "desktopHeight": 1840,
    "mobileHeight": 3521
  },
  "study-habits-self-assessment": {
    "slug": "study-habits-self-assessment",
    "desktopHeight": 1639,
    "mobileHeight": 3746
  },
  "time-management-self-assessment": {
    "slug": "time-management-self-assessment",
    "desktopHeight": 1754,
    "mobileHeight": 3578
  },
  "social-skills-self-assessment": {
    "slug": "social-skills-self-assessment",
    "desktopHeight": 1801,
    "mobileHeight": 3197
  },
  "writing-skills-assessment-test": {
    "slug": "writing-skills-assessment-test",
    "desktopHeight": 1636,
    "mobileHeight": 3706
  },
  "employability-skills-assessment-test": {
    "slug": "employability-skills-assessment-test",
    "desktopHeight": 1833,
    "mobileHeight": 3895
  },
  "analytical-and-critical-thinking-skills-assessment": {
    "slug": "analytical-and-critical-thinking-skills-assessment",
    "desktopHeight": 1893,
    "mobileHeight": 3389
  },
  "presentation-skills-assessment": {
    "slug": "presentation-skills-assessment",
    "desktopHeight": 1888,
    "mobileHeight": 3773
  },
  "skill-gap-assessment": {
    "slug": "skill-gap-assessment",
    "desktopHeight": 1838,
    "mobileHeight": 3515
  },
  "business-skills-quiz-for-college-students": {
    "slug": "business-skills-quiz-for-college-students",
    "desktopHeight": 1582,
    "mobileHeight": 3578
  },
  "computer-skills-self-assessment-test": {
    "slug": "computer-skills-self-assessment-test",
    "desktopHeight": 1746,
    "mobileHeight": 3456
  }
} as const;
export const ASSESSMENT_COVER_GROUPS: Record<string, keyof typeof ASSESSMENT_COVERS> = {
  "ai-career-readiness-test": "work",
  "aptitude-test": "decision",
  "career-aptitude-test-after-10th": "decision",
  "career-aptitude-test-for-kids": "decision",
  "career-aptitude-test-for-students": "decision",
  "career-inclination-test": "decision",
  "career-interest-test": "decision",
  "career-role-test": "decision",
  "career-test": "decision",
  "career-test-for-8th-graders": "study",
  "entrepreneurial-aptitude-test": "work",
  "holland-code-free-career-test": "decision",
  "numerical-reasoning-test": "study",
  "psychometric-test": "decision",
  "psychometric-test-for-career": "decision",
  "riasec-career-test": "decision",
  "riasec-holland-code-career-test": "decision",
  "skill-test": "work",
  "verbal-reasoning-test": "study",
  "best-career-aptitude-test": "decision",
  "best-career-assessment-platform": "decision",
  "career-counselling-psychometric-test": "decision",
  "confused-about-career-after-10th-test": "decision",
  "communication-skills-assessment": "communication",
  "soft-skills-self-assessment": "social",
  "burnout-self-assessment": "burnout",
  "career-readiness-self-assessment": "work",
  "decision-making-skills-assessment": "decision",
  "exam-stress-self-assessment": "study",
  "internship-readiness-self-assessment": "work",
  "interview-readiness-self-assessment": "communication",
  "job-fit-self-assessment": "decision",
  "leadership-skills-self-assessment": "social",
  "life-skills-self-assessment": "life",
  "promotion-readiness-assessment": "work",
  "resilience-and-growth-mindset-assessment": "study",
  "study-habits-self-assessment": "study",
  "time-management-self-assessment": "study",
  "social-skills-self-assessment": "social",
  "writing-skills-assessment-test": "writing",
  "employability-skills-assessment-test": "work",
  "analytical-and-critical-thinking-skills-assessment": "work",
  "presentation-skills-assessment": "communication",
  "skill-gap-assessment": "decision",
  "business-skills-quiz-for-college-students": "work",
  "computer-skills-self-assessment-test": "work"
};
export const ASSESSMENT_COVERS = {
  "decision": {
    "alt": "A folded map and branching planning notes on a desk",
    "title": "Explore options before settling on a direction",
    "caption": "Use the result to choose a question you can test in real work."
  },
  "communication": {
    "alt": "A student presents an idea while two classmates listen and respond.",
    "title": "Practise explaining and listening",
    "caption": "Use the self-rating to choose a communication exercise to practise."
  },
  "writing": {
    "alt": "A marked-up draft sits above five writing skills: clarity, grammar, tone, revision, and writing at work.",
    "title": "Revise a draft for clarity",
    "caption": "Check whether each sentence says what its reader needs to know."
  },
  "social": {
    "alt": "Two classmates discuss a shared project and listen to each other."
  },
  "life": {
    "alt": "Keys, a transit pass, groceries and a day plan ready for the day."
  },
  "burnout": {
    "alt": "A woman pauses at a window beside her laptop and unfinished work."
  },
  "study": {
    "alt": "A student checks a practice exercise in a library with a timer nearby.",
    "title": "Plan a manageable practice routine",
    "caption": "Use the result to notice where your study or time routine needs support."
  },
  "work": {
    "alt": "A portfolio folio and project sheets on a working desk",
    "title": "Build evidence for your next work decision",
    "caption": "Choose a practice task that makes one skill easier to demonstrate."
  }
} as const;
