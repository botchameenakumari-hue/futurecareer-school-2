import { parse } from 'parse5';

// These articles previously used wide cover artwork. The original files remain
// available in the repository while the portrait covers lead the articles.
const covers = new Map([
  ['/blog/ai-future/machine-learning-vs-data-science-career-path-india/', ['ml-data-science', 'A notebook of plotted data sits beside a small model made from interlocking blocks']],
  ['/blog/career-guidance/what-career-should-i-choose/', ['career-choice', 'A learner tests a small wooden prototype while an adviser watches']],
  ['/blog/career-options/actuarial-science-careers/', ['actuarial', 'A house key and closed umbrella lie beside risk ledgers and a curved plot']],
  ['/blog/skill-roadmaps/full-stack-developer-roadmap-india/', ['full-stack', 'A laptop sits beneath translucent layers showing an interface, a server and a database']],
  ['/blog/stream-selection/career-chart-after-10th/', ['after-class-10', 'A student draws a geometric construction beside a pressed leaf in an exercise book']],
  ['/blog/study-abroad/canada-vs-germany-for-masters-india/', ['canada-germany', 'Two travel notebooks and a globe sit on a desk by a window']],
  ["/blog/career-options/career-after-bcom-in-india/",["bcom","An open commerce ledger and calculator sit beside financial charts and working papers"]],
  ["/blog/career-options/career-after-civil-engineering-in-india/",["civil-engineering","A bridge model stands on a drafting table beside structural plans and a scale ruler"]],
  ["/blog/career-options/biotechnology-career-options/",["biotechnology","A microscope, cell culture dish and botanical specimen sit on a laboratory bench"]],
  ["/blog/career-options/career-options-after-12th/",["after-12th","A student looks toward a university courtyard from a desk with science and project notebooks"]],
  ["/blog/career-options/bba-career-options/",["bba-operations","A shopkeeper arranges stock in a brightly colored shop with parcels by the counter"]],
  ["/blog/career-options/biomedical-science-career-options/",["biomedical","A microscope, tissue slides and an anatomical heart model sit on a research bench"]],
  ["/blog/career-options/career-after-12th-maths-without-engineering/",["mathematics","Interlocking geometric solids and curved construction lines in blue and lilac"]],
  ["/blog/career-options/career-in-finance-vs-accounting-india/",["finance-accounting","A ledger and calculator sit beside market charts on two adjoining desks"]],
  ["/blog/career-options/how-to-become-a-data-scientist-india/",["data-science-work","A data scientist studies a scatterplot on a laptop beside a notebook of charts"]],
  ["/blog/career-options/how-to-become-a-teacher-trainer-india/",["teacher-training","A teacher leads a classroom demonstration with a wooden model"]],
  ["/blog/career-options/how-to-become-an-animator-india/",["animation-work","A lightbox illuminates a sequence of motion sketches beside an articulated figure"]],
  ["/blog/career-options/is-law-a-good-career-in-india/",["law-library","A legal researcher carries a casebook through an arched library lined with books"]],
  ["/blog/career-options/is-architecture-a-good-career-in-india/",["architecture","A cyanotype-style architectural drawing shows a courtyard building with stairs and shaded verandas"]],
  ["/blog/career-options/is-cybersecurity-a-good-career-in-india/",["cybersecurity","A network specialist monitors connected infrastructure in a blue-lit operations room"]],
  ["/blog/career-options/is-nursing-a-good-career-in-india/",["nursing","A nurse prepares a patient-care trolley in a hospital corridor"]],
  ["/blog/career-options/is-psychology-a-good-career-in-india/",["psychology","Two people speak across a small table in a quiet counselling room"]],
  ["/blog/career-options/is-agriculture-a-good-career-in-india/",["agriculture","A field researcher examines a crop beside rows stretching toward distant hills"]],
  ["/blog/career-options/is-software-testing-a-good-career/",["software-testing","A developer examines a failed test on a laptop beside a keyboard and notes"]],
  ["/blog/career-options/is-digital-marketing-a-good-career-in-india/",["digital-marketing","A creative team arranges campaign mockups on a studio wall"]],
  ["/blog/government-jobs/banking-sector-career-india/",["banking-sector","A customer speaks to a bank employee across a glass-fronted counter"]],
  ["/blog/government-jobs/government-job-vs-startup-job-stability-india/",["government-startup","A civic building and a small startup studio face the same busy street"]],
  ["/blog/study-abroad/education-loan-for-study-abroad-india/",["education-loan","A student and bank adviser review a tuition estimate and admission letter"]],
  ["/blog/college-degrees/best-mba-specializations-india/",["mba-specializations","Business students work through case materials around a seminar table"]],
  ["/blog/college-degrees/certificate-courses-for-law-students/",["law-courses","A law student studies a casebook in a university moot court"]],
  ["/blog/career-guidance/what-is-career-counselling/",["counselling","A student and counsellor compare a small project with notes at a desk"]],
  ["/blog/career-guidance/what-to-do-after-12th-confused/",["after-school","A student arranges course notebooks and a small model on a desk"]],
  ["/blog/career-guidance/why-career-counseling-is-important/",["counselling-value","A decision notebook, bridge model and folded maps sit on a blue worktable"]],
  ["/blog/career-options/bio-student-career-options-after-12th-without-neet/",["biology-paths","A microscope and botanical specimens fill a biology workbench"]],
  ["/blog/career-options/career-options-after-12th-commerce/",["commerce-paths","A learner works through a ledger and receipts at a shop counter"]],
  ["/blog/career-options/career-options-after-12th-science/",["science-paths","A student uses a prism beside an experiment notebook"]],
  ["/blog/career-options/career-after-bcom-other-than-ca-and-mba/",["bcom-alternatives","A commerce graduate compares an administration file, an analytics sheet and an invoice"]],
  ["/blog/career-options/career-after-bsc-for-pcb-students/",["pcb-pathways","A biology field notebook lies beside a microscope slide and a pressed leaf"]],
  ["/blog/career-options/career-in-home-science/",["home-science","A teaching lab worktable holds fabric, grains, a thermometer and learning blocks"]],
  ["/blog/career-options/exercise-science-career-options/",["exercise-science","A sports scientist’s cycling ergometer and stopwatch sit in a training studio"]],
  ["/blog/career-options/how-to-become-a-product-manager-without-tech-background-india/",["product-management","Hands arrange interface sketches, interview notes and a cardboard prototype"]],
  ["/blog/career-options/how-to-become-an-operations-manager-india-career-path/",["operations-management","A warehouse supervisor checks a clipboard beside parcels and a hand trolley"]],
  ["/blog/career-options/hr-career-path-in-india-salary-growth/",["hr-career","An HR professional and an applicant discuss an interview notebook"]],
  ["/blog/career-options/is-bioinformatics-a-good-career/",["bioinformatics","A laboratory laptop displays a sequence pattern beside a microscope and specimen slide"]],
  ["/blog/career-options/is-civil-engineering-a-good-career-in-india/",["civil-engineering","A bridge model sits beside structural drawings and a scale ruler"]],
  ["/blog/career-options/is-biomedical-science-a-good-career/",["biomedical","A microscope, specimen slides and an anatomical heart model share a laboratory bench"]],
  ["/blog/career-options/is-biotechnology-a-good-career/",["biotechnology","A laboratory microscope stands beside culture dishes and a botanical specimen"]],
  ["/blog/career-options/plant-and-agricultural-biotechnology-careers/",["biotechnology","A botanical specimen and culture dishes sit alongside a laboratory microscope"]],
  ["/blog/career-options/is-data-science-a-good-career-in-india/",["data-science-work","A data scientist studies a plotted dataset on a laptop beside a notebook"]],
  ["/blog/career-options/is-data-analyst-a-good-career-in-india/",["data-science-work","A learner compares a laptop scatterplot with notes and charts in a notebook"]],
  ["/blog/career-options/is-data-analytics-a-good-career-in-india/",["data-science-work","A scatterplot on a laptop sits beside handwritten analysis notes"]],
  ["/blog/career-options/is-hr-a-good-career-in-india/",["hr-career","An HR professional listens to an applicant across a table with an interview notebook"]],
  ["/blog/career-options/is-product-management-a-good-career/",["product-management","A product planning desk holds interface sketches and customer interview notes"]],
  ["/blog/career-options/how-to-get-product-manager-job-after-engineering/",["product-management","Hands arrange paper interface sketches beside a small product prototype"]],
  ["/blog/career-options/is-logistics-a-good-career/",["operations-management","A warehouse supervisor checks a clipboard beside shelves of parcels"]],
  ["/blog/career-options/is-supply-chain-management-a-good-career/",["operations-management","A supervisor reviews a clipboard in a distribution warehouse"]],
  ["/blog/career-options/supply-chain-management-career-india/",["operations-management","Parcels and a hand trolley sit beside a warehouse supervisor at work"]],
  ["/blog/career-options/is-marketing-a-good-career/",["digital-marketing","A creative team reviews campaign artwork pinned to a studio wall"]],
  ["/blog/career-options/is-lawyer-a-good-career-in-india/",["law-library","A legal researcher carries a casebook through an arched library"]],
  ["/blog/government-jobs/govt-vs-private-job-india/",["government-startup","A civic building and a small private studio face the same street"]],
  ["/blog/career-options/pcb-career-options/",["biology-paths","A biology learner adjusts a microscope beside pressed botanical specimens"]],
  ["/blog/career-options/pcb-career-options-with-salary/",["biology-paths","A microscope and labelled specimen slides fill a biology teaching bench"]],
  ["/blog/career-options/pcb-career-options-without-neet/",["biology-paths","A student examines a specimen at a microscope with a field notebook nearby"]],
  ["/blog/college-degrees/courses-for-pcb-bipc-biology-students-after-12th-without-neet/",["biology-paths","A biology workbench holds a microscope and botanical specimens"]],
  ["/blog/college-degrees/cuet-eamcet-courses-for-pcb-bipc-biology-students/",["biology-paths","A microscope and pressed leaf sit among biology study materials"]],
  ["/blog/career-options/medical-laboratory-science-career-options/",["biomedical","A microscope and specimen slides sit beside an anatomical heart model"]],
  ["/blog/career-options/life-sciences-and-biological-sciences-career-options/",["biotechnology","A microscope, botanical specimen and culture dishes occupy a laboratory bench"]],
  ["/blog/career-options/career-options-after-12th-science-without-biology/",["science-paths","A student examines a prism casting a spectrum beside an experiment notebook"]],
  ["/blog/career-options/pcm-career-options/",["science-paths","A prism experiment casts a spectrum across a student’s science notebook"]],
  ["/blog/career-options/is-aeronautical-engineering-a-good-career-in-india/",["aeronautical","A wing section and wind-tunnel model sit on an engineering bench"]],
  ["/blog/career-options/is-automobile-engineering-a-good-career/",["automobile","An electric vehicle chassis and battery pack are examined in a workshop"]],
  ["/blog/career-options/is-dentistry-a-good-career-in-india/",["dentistry","A dental model and instrument tray sit in a teaching clinic"]],
  ["/blog/career-options/is-forensic-science-a-good-career/",["forensic-science","Gloved hands arrange sealed samples beside a laboratory microscope"]],
  ["/blog/career-options/is-hotel-management-a-good-career-in-india/",["hotel-management","A hotel manager coordinates a shift at a reception desk"]],
  ["/blog/career-options/is-interior-design-a-good-career-in-india/",["interior-design","A room model sits beside fabric and wood samples on a designer’s table"]],
  ["/blog/career-options/is-investment-banking-a-good-career/",["investment-banking","A valuation worksheet, calculator and financial newspaper sit on an analyst’s desk"]],
  ["/blog/career-options/is-journalism-a-good-career-india/",["journalism","A reporter takes notes beside a recorder and camera on a café table"]],
  ["/blog/career-options/is-software-engineering-a-good-career-in-india/",["software-engineering","A developer reviews code beside a notebook of software architecture sketches"]],
  ["/blog/career-options/is-ui-ux-design-a-good-career-in-india/",["ux-design","Hands arrange paper wireframes, a phone mockup and colour swatches"]],
  ["/blog/ai-future/generative-ai-career-path-india/",["generative-ai","A researcher sorts image studies beside a laptop and an experiment notebook"]],
  ["/blog/ai-future/how-to-use-ai-at-work-effectively-india/",["ai-at-work","An office worker checks a laptop draft against source documents"]],
  ["/blog/career-options/best-career-if-you-like-numbers-india/",["numerical-careers","A calculator, ledger and plotted graph sit on a drafting table"]],
  ["/blog/career-options/is-chemical-engineering-a-good-career-in-india/",["chemical-engineering","A technician checks a gauge among pilot-plant vessels and pipes"]],
  ["/blog/career-options/is-electrical-engineering-a-good-career-in-india/",["electrical-engineering","A technician tests a circuit board beside a multimeter and schematic"]],
  ["/blog/career-options/is-mechanical-engineering-a-good-career-in-india/",["mechanical-engineering","A cutaway gear assembly and caliper lie on an engineering drawing"]],
  ["/blog/career-options/is-data-engineer-a-good-career/",["data-engineering","A technician checks server racks with a laptop in a data centre"]],
  ["/blog/career-options/is-devops-a-good-career/",["devops","Hands review deployment changes beside a system diagram and network device"]],
  ["/blog/career-options/is-radiology-a-good-career/",["radiology","A radiologist reviews a diagnostic scan on a clinical monitor"]],
  ["/blog/career-options/is-pharmacy-a-good-career-in-india/",["pharmacy","A pharmacist checks a medicine package against a prescription"]],
  ["/blog/career-options/journalism-vs-content-writing-career-india/",["journalism-writing","A reporter’s notebook and recorder sit beside a laptop draft and newspaper"]],
  ["/blog/career-options/polymer-science-careers/",["polymer-science","A materials scientist examines polymer sheets and pellets beside a testing instrument"]],
  ["/blog/career-options/is-doctor-a-good-career-in-india/",["medicine-doctor","A physician listens to a patient beside case notes in a clinic"]],
  ["/blog/career-options/is-fashion-designing-a-good-career-in-india/",["fashion-design","A dress form stands beside fabric swatches and pattern paper"]],
  ["/blog/career-options/is-food-technology-a-good-career-in-india/",["food-technology","A gloved hand checks grain samples on a food laboratory bench"]],
  ["/blog/career-options/is-graphic-design-a-good-career-in-india/",["graphic-design","A designer arranges poster studies and ink swatches on a studio table"]],
  ["/blog/career-options/is-marine-engineering-a-good-career/",["marine-engineering","A technician checks a gauge in a ship’s engine room"]],
  ["/blog/career-options/is-medical-coding-a-good-career-in-india/",["medical-coding","A clinical chart sits beside an electronic record on a coder’s desk"]],
  ["/blog/career-options/is-microbiology-a-good-career/",["microbiology","A microscope and petri dishes sit on a university laboratory bench"]],
  ["/blog/career-options/is-optometry-a-good-career/",["optometry","An optometrist adjusts a phoropter during an eye examination"]],
  ["/blog/career-options/is-physiotherapy-a-good-career-in-india/",["physiotherapy","A physiotherapist guides a shoulder exercise in a rehabilitation studio"]],
  ["/blog/career-options/is-veterinary-a-good-career/",["veterinary","A veterinarian examines a dog on a clinic table"]],
  ["/blog/career-options/is-video-editing-a-good-career/",["video-editing","A video timeline sits on a monitor beside headphones and shot sketches"]],
  ["/blog/career-options/library-and-information-science-career-options/",["library-science","A librarian sorts books beside archive shelves and an open catalogue"]],
]);

export function applyArticlePortrait(html, route) {
  const entry = covers.get(route);
  if (!entry) return null;
  const doc = parse(html, { sourceCodeLocationInfo: true });
  let hero;
  const visit = (node) => {
    const classes = (node.attrs || []).find((a) => a.name === 'class')?.value.split(/\s+/) || [];
    if (!hero && node.tagName === 'figure' && classes.some((c) =>
      ['article-cover', 'article-cover-visual', 'article-visual--hero'].includes(c))) hero = node;
    for (const child of node.childNodes || []) visit(child);
  };
  visit(doc);
  if (!hero?.sourceCodeLocation) throw new Error('Missing article cover for ' + route);
  const [key, alt] = entry;
  const base = '/images/blog/individual-portraits/' + key;
  const figure = '<figure class="article-visual article-visual--hero article-portrait-cover" data-portrait-cover="' + key + '">' +
    '<img src="' + base + '.webp" alt="' + alt + '" width="720" height="1080" loading="eager" fetchpriority="high" decoding="async"></figure>';
  const { startOffset, endOffset } = hero.sourceCodeLocation;
  return { html: html.slice(0, startOffset) + figure + html.slice(endOffset), social: base + '-social.jpg' };
}
