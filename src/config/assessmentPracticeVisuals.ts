// Shared cover assignments for the self-rating and counselling pages.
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

