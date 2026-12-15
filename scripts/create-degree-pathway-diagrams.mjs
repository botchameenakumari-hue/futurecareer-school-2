import sharp from 'sharp';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {render} from './create-pharmacy-explainers.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public/images/blog/career-options');
const designs=[
 {slug:'career-after-bsc-computer-science',name:'career-after-bsc-computer-science-decision-fork-actually-fits',kicker:'AFTER BSC COMPUTER SCIENCE',title:'Choose the next step by the gap',intro:'Compare the work you want with the evidence you have.',kind:'pairs',items:[
 ['Job now','Show a working project','If you can demonstrate a role-relevant project, compare current entry vacancies.'],
 ['MCA','Check applied training','If you need structured software training, review the curriculum and entry rules.'],
 ['MSc or M.Tech','Test the research fit','Check prerequisites and whether the programme supports your research or technical goal.'],
 ['Public post','Read the notice','Confirm the exact degree, exam and application rules for the post.']
 ],end:'If no route fits yet, build one sample and revisit the options.'},
 {slug:'career-after-bsc-computer-science',name:'career-after-bsc-computer-science-money-check-budget',kicker:'ILLUSTRATIVE BUDGET',title:'Test the course fee against the total',intro:'Example only. A family has ₹3 lakh for education and related costs.',kind:'stats',items:[
 ['₹30,000','10% working target','A planning benchmark for the course fee, not a universal rule.'],
 ['₹60,000','20% caution point','At this level, check the likely role benefit and alternatives carefully.'],
 ['₹3,00,000','Total available','Allow for tools, practice time, living costs and a reserve.']
 ],end:'Use actual fees and family finances before deciding.'},
 {slug:'career-options-in-pcb-with-computer-science',name:'career-options-in-pcb-with-computer-science-decision-bioinformatics-computational-biology-most',kicker:'BIOINFORMATICS PROJECT',title:'From a biological question to evidence',intro:'A reproducible sample connects biology with computing.',kind:'flow',items:[
 ['Question','Define the comparison','Choose a biological question and a public dataset with clear labels.'],
 ['Analysis','Make the work repeatable','Clean the data, run a documented analysis and check for errors.'],
 ['Explanation','Show what it supports','Present a figure, describe the method and state the limits.']
 ],end:'Check each programme’s biology and mathematics prerequisites.'},
 {slug:'career-options-in-pcb-with-computer-science',name:'career-options-in-pcb-with-computer-science-linear-health-informatics-healthcare-real',kicker:'HEALTH INFORMATICS',title:'Connect health workflows and data',intro:'A route can combine health knowledge with information systems.',kind:'flow',items:[
 ['Foundation','Learn the setting','Check health-science or related degree requirements for the target programme.'],
 ['Specialisation','Study information systems','Explore clinical workflows, data standards and privacy practices.'],
 ['Work sample','Map a safe example','Use synthetic records to show how information moves and where errors can occur.']
 ],end:'Verify the entry rules for the specific informatics role.'},
 {slug:'bsc-biotechnology-career-options',name:'bsc-biotechnology-career-options-self-honest-ceiling-without-master',kicker:'AFTER BSC BIOTECHNOLOGY',title:'Check the next role before another degree',intro:'Entry work and further study build different kinds of evidence.',kind:'pairs',items:[
 ['Lab support','Show careful technique','Look for supervised roles that value documentation and sample handling.'],
 ['Data or documentation','Add an applied skill','Build a reproducible analysis or a clear clinical documentation sample.'],
 ['Specialist work','Check the qualification','Read current vacancies to see where a specialised MSc or other training is required.']
 ],end:'Compare the time and cost of study with a realistic entry role.'},
 {slug:'career-in-psychology-india-salary-scope',name:'career-in-psychology-india-salary-scope-comparison-salary-track-experience-side',kicker:'READING PAY FIGURES',title:'Compare like with like',intro:'The pay unit changes what the number means.',kind:'pairs',items:[
 ['Monthly salary','Convert only when useful','₹20,000 per month equals ₹2.4 lakh per year before deductions, assuming 12 paid months.'],
 ['Annual compensation','Check the components','For HR or UX roles, distinguish fixed pay from bonus and benefits.'],
 ['Private sessions','Separate fees from income','A session fee does not cover cancellations, rent or other practice costs.'],
 ['Research funding','Distinguish stipend and salary','A fellowship stipend and a faculty salary follow different rules.']
 ],end:'Match role, experience, location and date before comparing.'}
];
for(const d of designs)for(const mobile of [false,true]){
 const r=render(d,mobile),svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+r.width+'" height="'+r.height+'"><rect width="100%" height="100%" fill="#f5f1e7"/>'+r.svg+'</svg>';
 await sharp(Buffer.from(svg)).resize({width:r.width*2}).webp({quality:85,effort:6}).toFile(path.join(root,d.slug,d.name+(mobile?'-mobile':'')+'.webp'));
}
