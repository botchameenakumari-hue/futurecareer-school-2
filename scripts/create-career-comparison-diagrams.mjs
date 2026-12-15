import sharp from 'sharp';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {render} from './create-pharmacy-explainers.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public');
export const designs=[
  {
    "kicker": "PROMOTION BY SECTOR",
    "title": "Find the decision window",
    "intro": "Promotion processes vary with the employer.",
    "kind": "pairs",
    "items": [
      [
        "IT and product",
        "Show shipped outcomes",
        "Ask how the team calibrates scope and when evidence is reviewed."
      ],
      [
        "BFSI and large firms",
        "Check the grade process",
        "Confirm the review cycle, required approvals and available positions."
      ],
      [
        "Government and PSU",
        "Read the service rules",
        "Progression may follow defined grades, eligibility and vacancy rules."
      ],
      [
        "Smaller firms",
        "Clarify the role",
        "Ask the decision-maker what responsibility would change and when."
      ]
    ],
    "end": "Use your employer’s actual process to time the conversation.",
    "route": "/blog/career-guidance/how-to-get-promoted-faster-india/",
    "src": "/images/blog/career-guidance/how-to-get-promoted-faster-india/how-to-get-promoted-faster-india-asymmetrical-promotion-timelines-differ-sector.webp",
    "mobile": "/images/blog/career-guidance/how-to-get-promoted-faster-india/how-to-get-promoted-faster-india-asymmetrical-promotion-timelines-differ-sector-mobile.webp"
  },
  {
    "kicker": "PCB WITHOUT MATHS",
    "title": "Separate eligibility from exam skills",
    "intro": "A missing subject affects different routes in different ways.",
    "kind": "pairs",
    "items": [
      [
        "Admission rule",
        "Read the course notice",
        "Some programmes require Class 12 Maths. Check the exact institution."
      ],
      [
        "Quantitative exam",
        "Plan practice",
        "An exam can test quantitative aptitude even if Maths was not an admission subject."
      ],
      [
        "Bridge route",
        "Check the entry test",
        "For a data or computing bridge, verify prerequisites and build the maths needed for study."
      ],
      [
        "Personal fit",
        "Try the work",
        "Test a small task before choosing a route for its label alone."
      ]
    ],
    "end": "Verify the current rule for each programme and exam.",
    "route": "/blog/career-options/pcb-career-options-without-maths/",
    "src": "/images/blog/career-options/pcb-career-options-without-maths/pcb-career-options-without-maths-framework-maths-really-changes.webp",
    "mobile": "/images/blog/career-options/pcb-career-options-without-maths/pcb-career-options-without-maths-framework-maths-really-changes-mobile.webp"
  },
  {
    "kicker": "BIOMEDICAL ROUTES",
    "title": "Three degrees, different work",
    "intro": "Compare what you study and what you may do with it.",
    "kind": "grid",
    "items": [
      [
        "Biomedical science",
        "Study disease biology",
        "Explore cells, tissues and disease mechanisms. Check lab and research pathways."
      ],
      [
        "Biomedical engineering",
        "Design medical technology",
        "Combine engineering with health applications. Check maths and engineering prerequisites."
      ],
      [
        "Biotechnology",
        "Apply biological processes",
        "Use organisms or biological systems in production, research or testing."
      ]
    ],
    "end": "Read the syllabus and entry rules before treating these degrees as interchangeable.",
    "route": "/blog/career-options/biomedical-science-career-options/",
    "src": "/images/blog/career-options/biomedical-science-career-options/biomedical-science-career-options-comparison-three-way-mix-science.webp",
    "mobile": "/images/blog/career-options/biomedical-science-career-options/biomedical-science-career-options-comparison-three-way-mix-science-mobile.webp"
  },
  {
    "kicker": "NEXT STEPS",
    "title": "Plan the work before further study",
    "intro": "A postgraduate course should support a specific target.",
    "kind": "flow",
    "items": [
      [
        "Track",
        "Name the work",
        "Choose diagnostics, research, clinical research or quality work to investigate."
      ],
      [
        "Curriculum",
        "Check practical access",
        "Look for relevant lab methods, placements and assessment."
      ],
      [
        "Evidence",
        "Make a sample",
        "Document a supervised experiment or explain a published study."
      ],
      [
        "Decision",
        "Compare study and work",
        "Check current role requirements and the cost of further training."
      ]
    ],
    "end": "Choose the next qualification only after checking the target role.",
    "route": "/blog/career-options/biomedical-science-career-options/",
    "src": "/images/blog/career-options/biomedical-science-career-options/biomedical-science-career-options-linear-next.webp",
    "mobile": "/images/blog/career-options/biomedical-science-career-options/biomedical-science-career-options-linear-next-mobile.webp"
  },
  {
    "kicker": "AFTER BSC BIOTECHNOLOGY",
    "title": "Compare study and job-first routes",
    "intro": "The two routes build experience on different timelines.",
    "kind": "pairs",
    "items": [
      [
        "MSc first",
        "Deepen a specialisation",
        "Check the syllabus, lab access, fees and opportunities for research."
      ],
      [
        "Job first",
        "Build workplace evidence",
        "Look for supervised entry roles and record the techniques you can demonstrate."
      ],
      [
        "Review later",
        "Recheck the gap",
        "If target roles require deeper training, compare that requirement with your budget."
      ]
    ],
    "end": "Neither route guarantees a particular salary or job.",
    "route": "/blog/career-options/bsc-biotechnology-career-options/",
    "src": "/images/blog/career-options/bsc-biotechnology-career-options/bsc-biotechnology-career-options-self-real-fork-after-bsc.webp",
    "mobile": "/images/blog/career-options/bsc-biotechnology-career-options/bsc-biotechnology-career-options-self-real-fork-after-bsc-mobile.webp"
  },
  {
    "kicker": "DATA ENGINEERING FIT",
    "title": "Test the production side of the role",
    "intro": "A pipeline must keep working after the first successful run.",
    "kind": "grid",
    "items": [
      [
        "Debugging",
        "Trace a failed job",
        "Do you enjoy finding where data stopped or changed shape?"
      ],
      [
        "Reliability",
        "Think beyond the demo",
        "Can you design a retry, alert or quality check?"
      ],
      [
        "Collaboration",
        "Serve downstream teams",
        "Ask analysts what data they need and how they use it."
      ],
      [
        "Work rhythm",
        "Ask about on-call",
        "Check the team’s support rota and incident expectations."
      ]
    ],
    "end": "Build a small pipeline and explain how you would monitor it.",
    "route": "/blog/career-options/is-data-engineer-a-good-career/",
    "src": "/images/blog/career-options/is-data-engineer-a-good-career/is-data-engineer-a-good-career-comparison-who-should-choose-data.webp",
    "mobile": "/images/blog/career-options/is-data-engineer-a-good-career/is-data-engineer-a-good-career-comparison-who-should-choose-data-mobile.webp"
  },
  {
    "kicker": "SSC AND BANK EXAMS",
    "title": "Start with the shared foundation",
    "intro": "Confirm the current syllabus for each specific exam.",
    "kind": "flow",
    "items": [
      [
        "Shared base",
        "Practise transferable skills",
        "Build speed in quantitative aptitude, reasoning and English."
      ],
      [
        "SSC focus",
        "Check the specific paper",
        "Add the general awareness and post-specific topics in the notice."
      ],
      [
        "Bank focus",
        "Practise timed sections",
        "Review banking or financial awareness where the exam includes it."
      ],
      [
        "Review",
        "Compare mock results",
        "Track accuracy and time separately before choosing the next focus."
      ]
    ],
    "end": "Exam patterns can change. Use the current official notification.",
    "route": "/blog/government-jobs/ssc-vs-bank-exams-which-to-prepare-india/",
    "src": "/images/blog/government-jobs/ssc-vs-bank-exams-which-to-prepare-india/ssc-vs-bank-syllabus-overlap-desktop.webp",
    "mobile": "/images/blog/government-jobs/ssc-vs-bank-exams-which-to-prepare-india/ssc-vs-bank-syllabus-overlap-mobile.webp"
  },
  {
    "kicker": "FRESHER RESUMES",
    "title": "Choose an objective or summary",
    "intro": "Use the opening to help a recruiter understand your fit.",
    "kind": "pairs",
    "items": [
      [
        "Objective",
        "Name the target role",
        "Use a short role statement and one relevant project when experience is limited."
      ],
      [
        "Summary",
        "Lead with evidence",
        "If an internship or portfolio already supports the role, summarise the strongest proof."
      ],
      [
        "Either format",
        "Tailor to the vacancy",
        "Match the relevant skills and remove claims you cannot explain in an interview."
      ]
    ],
    "end": "Link a project that demonstrates the skills you name.",
    "route": "/blog/career-options/career-objective-for-computer-science-fresher/",
    "src": "/images/blog/career-options/career-objective-for-computer-science-fresher/career-objective-for-computer-science-fresher-at-a-glance-summary.webp",
    "mobile": "/images/blog/career-options/career-objective-for-computer-science-fresher/career-objective-for-computer-science-fresher-at-a-glance-summary-mobile.webp"
  }
];

for(const d of designs)for(const mobile of [false,true]){
 const r=render(d,mobile),svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+r.width+'" height="'+r.height+'"><rect width="100%" height="100%" fill="#f5f1e7"/>'+r.svg+'</svg>';
 await sharp(Buffer.from(svg)).resize({width:r.width*2}).webp({quality:85,effort:6}).toFile(path.join(root,(mobile?d.mobile:d.src).slice(1)));
}
