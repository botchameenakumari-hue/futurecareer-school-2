import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from './create-pharmacy-explainers.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dir=path.join(root,'public/images/blog/ai-future/machine-learning-vs-data-science-career-path-india');
const designs=[
  {name:'decision',kicker:'ROLE COMPARISON',title:'Choose by the work you want to own',intro:'The roles overlap, but their usual measures of success differ.',kind:'pairs',items:[
    ['ML engineering','Reliable predictions','Build and operate a model service. Watch latency, errors and drift.'],
    ['Data science','Defensible decisions','Frame a question, test the evidence and explain what action it supports.'],
    ['Portfolio test','Show the handoff','Deploy a model with monitoring, or present an analysis with assumptions.']
  ],end:'Small teams may ask one person to do both.'},
  {name:'workflow',kicker:'WORK SEQUENCES',title:'Two ways to carry a project through',intro:'Follow the outputs each role owns.',kind:'flow',items:[
    ['ML engineering','Train and deploy','Evaluate the model, expose a service and test it under load.'],
    ['ML engineering','Monitor and maintain','Track drift and latency. Investigate failures and roll back if needed.'],
    ['Data science','Frame and analyse','Turn a business need into a question. Check the data and assumptions.'],
    ['Data science','Explain and recommend','State what the evidence supports and the decision it could change.']
  ],end:'The handoff depends on how the team is organised.'},
  {name:'salary',kicker:'INDIA · HyrEzy · SEP 2026',title:'Compare median current CTC',intro:'₹ lakh per year. Track scale 0–30. Each bar ends at the reported median.',kind:'bars',max:30,items:[
    ['ML · 3–5 years','9','Middle half ₹6–15 LPA · 463 profiles.'],
    ['Data science · 3–5 years','11','Middle half ₹6.5–18 LPA · 764 profiles.'],
    ['ML · 6–9 years','19','Middle half ₹7.9–39 LPA · 76 profiles.'],
    ['Data science · 6–9 years','25.9','Middle half ₹13.9–37.2 LPA · 196 profiles.']
  ],end:'Candidate-recorded CTC is not an offer or a guaranteed salary.'},
  {name:'career',kicker:'CAREER DIRECTIONS',title:'Where the two paths may lead',intro:'Later responsibilities depend on experience and employer structure.',kind:'pairs',items:[
    ['ML engineering','Senior to staff or platform lead','Own production reliability, infrastructure and technical design.'],
    ['Applied AI','Product integration','Build applications around foundation models and evaluate their behaviour.'],
    ['Data science','Analytics leadership','Move toward managing analysts and guiding cross-team decisions.'],
    ['Research or hybrid','Deeper technical work','Develop research methods or add deployment skills to own more of the system.']
  ],end:'These are examples, with no guaranteed promotion sequence.'},
  {name:'checks',kicker:'FIT CHECK',title:'Test the choice on four questions',intro:'Use one small project to compare the work with your constraints.',kind:'grid',items:[
    ['Daily work','Build or investigate?','Notice whether debugging a service or defending an analysis holds your attention.'],
    ['Proof','What can you demonstrate?','Show a monitored deployment or a reproducible analysis with a clear recommendation.'],
    ['Runway','How much time can you fund?','Estimate the time needed to build and present your strongest project.'],
    ['Hiring','What do local roles test?','Compare coding and system design with SQL, statistics and case interviews.']
  ],end:'Use current job descriptions to check the entry requirements.'}
];
for(const d of designs)for(const mobile of [false,true]){
  const r=render(d,mobile);
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+r.width+'" height="'+r.height+'"><rect width="100%" height="100%" fill="#f5f1e7"/>'+r.svg+'</svg>';
  await sharp(Buffer.from(svg)).resize({width:r.width*2}).webp({quality:85,effort:6}).toFile(path.join(dir,d.name+(mobile?'-mobile':'')+'.webp'));
}
