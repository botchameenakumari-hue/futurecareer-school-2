# BOFU Page Image Plan

Purpose: this file keeps the image decisions in one place so images can be made over several days without losing context. Nothing here needs to be done in one sitting.

## Image inventory

The page-to-image mapping and current asset files are the source of truth. Reuse an image only when its subject and information fit the page. Do not create images to meet an image-count target; some pages may be better served by a useful HTML visual or no additional image.

## Current visual direction

- **Covers:** use a relevant editorial scene or illustration that gives the page a clear subject. People are appropriate only when their presence or interaction adds meaning to that subject. A posed person with a device is not a useful image by itself.
- **Supporting visuals:** prefer diagrams, comparisons, decision maps, process steps, or other visual explanations drawn from the page's actual content. Use people only when they help explain the idea.
- Make every visual answer a reader's question or clarify a choice, relationship, process, trade-off, or piece of evidence. If it adds no information, leave it out.
- Choose the asset dimensions and crop for the component that will display it. Check its actual rendering at relevant viewports; don't apply one ratio or file-size target to every image slot.
- Keep a coherent visual quality, but don't force every subject into one illustration style. Use restrained page-appropriate colours and avoid decorative detail that competes with the explanation.
- Do not put SEO phrases, page titles, or generic text into an image. A visible label or caption belongs only when it helps the reader understand the visual and isn't repeating nearby copy.
- Write alt text for what the image communicates to someone who cannot see it. Keep it accurate and concise; do not use it as a keyword field or a visible caption. Use empty alt text for purely decorative images.
- Before replacing an existing asset, compare it with the page and the rendered version. Preserve useful work; change it only when the mismatch or defect is clear.

## Owner's latest review requirements

- Keep the artwork in the site's voice. Do not make it look like a generic AI illustration, a staged stock photo, or a developer's SEO placeholder. Prefer clear editorial illustration, diagrams, comparisons, route maps, and useful still life scenes. Use people only when their action explains the subject; avoid fake-looking photorealistic portraits.
- A supporting visual must carry useful information from its own page: a real choice, process, relationship, trade-off, evidence, or next step. A decorative image or a shallow diagram with empty labels does not meet this bar. Use the page's actual facts and explain enough for the visual to stand on its own.
- Any words printed in artwork must be written for the site's audience. Never address the developer or describe the asset as a "page", "infographic", or SEO target. Do not repeat a nearby heading as a decorative tag. A short label is appropriate only when it helps explain the visual.
- Do not use alt text or captions as keyword stuffing. Alt text should say what a meaningful image communicates; visible captions should add context the image cannot carry by itself. Leave decorative art with empty alt text.
- Review shared art across blog routes. Reuse it only when the subject and information fit each page; where the content differs, make a distinct visual. Never change an existing page's image just to satisfy a count.
- For mobile review, check the actual rendered artwork at 360px and 390px. Text in an image must remain comfortably readable without zoom, and the crop must preserve every important label and object. Do not claim that an upscale fixes soft or tiny text.
- Keep all project work and generated assets on D:. Do not create new project files on C:.

## Wiring (so context is not lost)

- Mapping from every page to its image id and meaningful alt text: `src/config/bofuImages.ts`. Check this map and the rendered page before changing an assignment.
- Component: `src/components/bofu/BofuImage.astro`. It renders nothing until the file exists, so it is safe to add to pages before the images are ready.
- Wire an image only when its subject fits the page and the component displays it correctly. Preserve authored page visuals when they already explain the content; don't add a second visual that repeats them. Check the rendered result at mobile and desktop sizes, then run the repository verification gate.
- For a new page, first decide whether an image adds useful information. Reuse an existing image only when it fits; otherwise create a page-specific visual or keep the page text-only. Follow the actual page component's image-slot rules.

## Optional site-wide diagrams (reused on many pages)

These existing diagrams are optional candidates, not defaults. Include one only when it adds a specific explanation the page needs and doesn't repeat a nearby visual or section. Check its claims and wording against the current page before use.

## Historical first-batch inventory

The phase list below records an earlier image plan. Its prompts, grouping assumptions, counts, sizes, and styling notes are historical and are superseded by **Current visual direction** above. Treat the entries as an inventory aid only: verify each current page, mapping, asset, and crop before using or changing anything. Do not generate new images from the legacy prompts.

## Image list by phase


### Phase 1 - generate first (covers about 80 pages)

#### `hero-graduates-college` (19 pages)
- Used for: Graduates, freshers, college stage, MBA, engineering, study abroad
- Prompt: A student assembles a small wooden model beside project sketches in a college workspace; painterly editorial cover, warm natural light
- Pages: `career-coaching-for-engineering-students`, `career-coaching-for-freshers`, `career-coaching-for-science-students`, `career-counselling-after-engineering`, `career-counselling-after-graduation`, `career-counselling-for-college-students`, `career-counselling-for-dropouts`, `career-counselling-for-engineering-students`, `career-counselling-for-first-generation-graduates`, `career-counselling-for-freshers`, `career-counselling-for-low-cgpa-students`, `career-counselling-for-nri-students`, `career-counselling-for-students-with-backlogs`, `career-counselling-for-study-abroad`, `career-counselling-for-tier-2-college-students`, `career-guidance-after-b-tech-ece`, `career-guidance-after-bsc`, `career-guidance-after-engineering-without-placement`, `career-guidance-after-gap-year`

#### `hero-government-exam-decisions` (3 pages)
- Used for: Government-exam candidates weighing another attempt against a skills-and-portfolio route
- Prompt: 2:3 editorial still life of an unmarked exam-preparation book and answer sheet beside a sensor prototype and architecture work sample in an open portfolio; no people, readable text, or title
- Pages: `career-counselling-for-government-exam-aspirants`, `career-counselling-for-government-jobs`, `career-counselling-for-upsc-aspirants`

#### `hero-dental-career-paths` (1 page)
- Used for: BDS graduates weighing specialist training, clinical practice, or another healthcare route
- Prompt: 2:3 editorial dental-clinic still life with a dental jaw model, instruments, and a folio showing a clinic plan and tooth study; no people, readable text, or title
- Pages: `career-counselling-for-bds-graduates`

#### `hero-business-degree-decisions` (4 pages)
- Used for: Business-degree students and graduates comparing specializations, further study, jobs, and practical work
- Prompt: 2:3 cut-paper editorial portfolio with product packaging, an account ledger, calculator, and small retail model; no people, readable text, or title
- Pages: `career-guidance-after-bba`, `career-guidance-after-bcom`, `career-counselling-for-mba-graduates`, `career-counselling-for-mba-students`

#### `hero-online-session` (26 pages)
- Used for: Session, program, package, consultation, online, virtual, coach-near-me pages
- Prompt: A counsellor and a client on a video call on a laptop, notebook beside it, calm home-office setting, warm light
- Pages: `career-coach-near-me`, `career-coach-online`, `career-counselling-consultation`, `career-counselling-online`, `career-counselling-package`, `career-counselling-program`, `career-counselling-service`, `career-counselling-session`, `career-counselling-subscription`, `career-counselling-workshop`, `career-development-workshop-online`, `career-guidance-counselor`, `career-guidance-expert-online`, `career-guidance-online`, `career-guidance-service`, `career-guidance-session`, `career-mentoring-program`, `career-planning-session-online`, `counselling-for-career-planning`, `free-career-counselling-session`, `group-career-counselling-session`, `hire-a-career-coach`, `one-on-one-career-coaching-session`, `online-career-counselling-services`, `trial-career-counselling-session`, `virtual-career-counselling`

#### `hero-school-students-parents` (13 pages)
- Used for: Class 10 and school students, parents, after-10th pages (incl. Delhi and Mumbai after-10th)
- Prompt: An Indian school student and a parent at a table with a laptop, report card and notebook, hopeful mood, daylight
- Pages: `career-counselling-after-10th`, `career-counselling-benefits`, `career-counselling-benefits-for-students`, `career-counselling-for-class-10-students`, `career-counselling-for-parents`, `career-counselling-for-school-students`, `career-counselling-for-students`, `career-counselling-in-delhi-after-10th`, `career-counselling-in-mumbai-after-10th`, `career-guidance-after-10th`, `career-guidance-for-confused-students`, `career-guidance-for-low-board-scores`, `student-career-guidance`

#### `hero-working-professionals` (19 pages)
- Used for: Working professionals, career change, executive, women, seniors, adults
- Prompt: A professional at a desk at dusk with a laptop and notebook, deciding the next move, calm and thoughtful, teal and gold highlights
- Pages: `career-coaching-for-career-change`, `career-coaching-for-entrepreneurs`, `career-coaching-for-it-professionals`, `career-coaching-for-layoff-recovery`, `career-coaching-for-mid-career-professionals`, `career-coaching-for-professionals`, `career-coaching-for-women`, `career-counselling-for-adults`, `career-counselling-for-adults-online`, `career-counselling-for-it-professionals`, `career-counselling-for-seniors`, `career-counselling-for-women`, `career-counselling-for-working-professionals`, `career-guidance-for-30-year-olds`, `career-guidance-for-women-returning-to-work`, `executive-career-coaching`, `professional-career-counselling`, `professional-career-guidance`, `working-professional-career-guidance`


### Phase 2 - next

#### `hero-assessment` (3 pages)
- Used for: Psychometric, aptitude, assessment-platform pages
- Prompt: A student completing an online assessment on a tablet, abstract result chart behind, no readable text
- Pages: `best-career-aptitude-test`, `best-career-assessment-platform`, `career-counselling-psychometric-test`

#### `hero-career-counselling` (1 page)
- Used for: career-counselling page (primary keyword)
- Prompt: A counsellor and client reviewing a decision on a shared notebook, close and calm
- Pages: `career-counselling`

#### `hero-career-guidance` (1 page)
- Used for: career-guidance page (primary keyword)
- Prompt: A roadmap from many options to one skill-first plan, clean flat illustration
- Pages: `career-guidance`

#### `hero-class-11-12` (6 pages)
- Used for: Class 11-12, after-12th and class 11/12 pages
- Prompt: A Class 11-12 student standing at a school corridor with three signboards: Science, Commerce, Arts
- Pages: `career-counselling-after-12th`, `career-counselling-for-11th-class-students`, `career-counselling-for-12th-students`, `career-guidance-after-12th`, `career-guidance-after-12th-computer-science`, `career-guidance-after-12th-online`

#### `hero-evaluation` (13 pages)
- Used for: Best / top / compare / platform-review / vs / where-to-get pages
- Prompt: A four-point checklist on a clipboard beside a laptop and magnifying glass, neutral and trustworthy, dark navy background
- Pages: `best-career-counselling-for-students`, `best-career-counselling-online`, `best-career-counselling-platform`, `best-career-counsellor`, `best-career-guidance-website`, `best-online-career-guidance`, `best-skill-development-platform`, `career-counselling-questions-for-students`, `career-counselling-vs-career-coaching`, `career-guidance-platform-review`, `compare-career-counselling-services`, `top-career-coaching-services`, `where-to-get-career-counselling`

#### `hero-hub` (1 page)
- Used for: The main service hub page
- Prompt: A path splitting from one confused point into three clear next steps, minimal illustration
- Pages: `hub`

#### `hero-pricing` (3 pages)
- Used for: Cost, fees, affordable pages
- Prompt: Three simple plan cards and a calculator beside a notebook, restrained palette, no currency symbols, no numbers
- Pages: `affordable-career-counselling`, `career-counselling-cost`, `career-counselling-fees`

#### `hero-stream-arts` (1 page)
- Used for: Arts-stream students comparing study and creative work
- Prompt: Study-desk still life with a literature book, field notebook, audio recorder, and design folio; no people, legible text, or title
- Pages: `career-counselling-for-arts-students`

#### `hero-stream-commerce` (2 pages)
- Used for: Commerce students and CA aspirants exploring accounting and business work
- Prompt: Accounting ledger, calculator, product package sample, and notebook; no people, legible text, or title
- Pages: `career-counselling-for-ca-aspirants`, `career-counselling-for-commerce-students`

#### `hero-stream-biology` (2 pages)
- Used for: NEET and PCB students considering medical and life-science routes
- Prompt: Model heart, microscope, and biology notebook on a study desk; no people, legible text, or title
- Pages: `career-counselling-for-neet-aspirants`, `career-counselling-for-pcb-students`

#### `hero-stream-physical-science` (1 page)
- Used for: PCM students exploring engineering and applied-science work
- Prompt: Circuit prototype, bridge model, and drawing compass; no people, legible text, or title
- Pages: `career-counselling-for-pcm-students`

#### `hero-stream-specific` (3 assessment pages)
- Used for: Stream-selection assessment pages; retained separately from service-page covers
- Pages: `stream-selection-test`, `stream-selector-test-after-10th`, `stream-selector-test-after-12th`


### Phase 3 - last (cities and locations)

#### `city-ahmedabad` (1 page)
- Used for: Ahmedabad page
- Prompt: One clean skyline or landmark illustration of Ahmedabad in a consistent flat style, dark navy sky, gold and teal accents
- Pages: `locations/career-counselling-in-ahmedabad`

#### `city-bangalore` (1 page)
- Used for: Bangalore page
- Prompt: One clean skyline or landmark illustration of Bangalore in a consistent flat style, dark navy sky, gold and teal accents
- Pages: `locations/career-counselling-in-bangalore`

#### `city-chennai` (1 page)
- Used for: Chennai page
- Prompt: One clean skyline or landmark illustration of Chennai in a consistent flat style, dark navy sky, gold and teal accents
- Pages: `locations/career-counselling-in-chennai`

#### `city-delhi` (6 pages)
- Used for: Delhi page and its nearby-area pages
- Prompt: One clean skyline or landmark illustration of Delhi in a consistent flat style, dark navy sky, gold and teal accents
- Pages: `locations/career-counselling-in-delhi`, `locations/career-counselling-in-greater-noida`, `locations/career-counselling-in-gurgaon`, `locations/career-counselling-in-noida`, `locations/career-counselling-in-paschim-vihar`, `locations/career-counselling-in-pitampura`

#### `city-hyderabad` (1 page)
- Used for: Hyderabad page
- Prompt: One clean skyline or landmark illustration of Hyderabad in a consistent flat style, dark navy sky, gold and teal accents
- Pages: `locations/career-counselling-in-hyderabad`

#### `city-kolkata` (1 page)
- Used for: Kolkata page
- Prompt: One clean skyline or landmark illustration of Kolkata in a consistent flat style, dark navy sky, gold and teal accents
- Pages: `locations/career-counselling-in-kolkata`

#### `city-mumbai` (7 pages)
- Used for: Mumbai page and its nearby-area pages
- Prompt: One clean skyline or landmark illustration of Mumbai in a consistent flat style, dark navy sky, gold and teal accents
- Pages: `locations/career-counselling-in-chembur`, `locations/career-counselling-in-dadar`, `locations/career-counselling-in-kalyan`, `locations/career-counselling-in-kandivali`, `locations/career-counselling-in-mumbai`, `locations/career-counselling-in-navi-mumbai`, `locations/career-counselling-in-thane`

#### `city-pune` (1 page)
- Used for: Pune page
- Prompt: One clean skyline or landmark illustration of Pune in a consistent flat style, dark navy sky, gold and teal accents
- Pages: `locations/career-counselling-in-pune`

#### `hero-helpline-whatsapp` (1 page)
- Used for: career-counselling-helpline page
- Prompt: A phone showing a generic chat bubble thread with a counsellor, no real app logos, no readable text
- Pages: `career-counselling-helpline`

#### `hero-locations-hub` (1 page)
- Used for: Locations hub
- Prompt: A stylised map of India with city pins joined by thin lines to a single online hub
- Pages: `locations`

#### `region-central` (4 pages)
- Used for: Central India city pages: Bhopal, Jabalpur, Nagpur, Raipur
- Prompt: A generic central India regional skyline with no named landmark, same flat style as the city images
- Pages: `locations/career-counselling-in-bhopal`, `locations/career-counselling-in-jabalpur`, `locations/career-counselling-in-nagpur`, `locations/career-counselling-in-raipur`

#### `region-east` (4 pages)
- Used for: East India city pages: Bhubaneswar, Ranchi, Siliguri, Guwahati
- Prompt: A generic east India regional skyline with no named landmark, same flat style as the city images
- Pages: `locations/career-counselling-in-bhubaneswar`, `locations/career-counselling-in-guwahati`, `locations/career-counselling-in-ranchi`, `locations/career-counselling-in-siliguri`

#### `region-north` (9 pages)
- Used for: North India city pages: Agra, Chandigarh, Jaipur, Jalandhar, Kanpur, Kota, Lucknow, Ludhiana, Panchkula
- Prompt: A generic north India regional skyline with no named landmark, same flat style as the city images
- Pages: `locations/career-counselling-in-agra`, `locations/career-counselling-in-chandigarh`, `locations/career-counselling-in-jaipur`, `locations/career-counselling-in-jalandhar`, `locations/career-counselling-in-kanpur`, `locations/career-counselling-in-kota`, `locations/career-counselling-in-lucknow`, `locations/career-counselling-in-ludhiana`, `locations/career-counselling-in-panchkula`

#### `region-south` (3 pages)
- Used for: South India city pages: Coimbatore, Trivandrum, Visakhapatnam
- Prompt: A generic south India regional skyline with no named landmark, same flat style as the city images
- Pages: `locations/career-counselling-in-coimbatore`, `locations/career-counselling-in-trivandrum`, `locations/career-counselling-in-visakhapatnam`

#### `region-west` (8 pages)
- Used for: West India city pages: Aurangabad, Goa, Jalgaon, Kolhapur, Nashik, Rajkot, Surat, Vadodara
- Prompt: A generic west India regional skyline with no named landmark, same flat style as the city images
- Pages: `locations/career-counselling-in-aurangabad`, `locations/career-counselling-in-goa`, `locations/career-counselling-in-jalgaon`, `locations/career-counselling-in-kolhapur`, `locations/career-counselling-in-nashik`, `locations/career-counselling-in-rajkot`, `locations/career-counselling-in-surat`, `locations/career-counselling-in-vadodara`
