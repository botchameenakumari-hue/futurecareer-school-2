import sharp from 'sharp';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {render} from './create-pharmacy-explainers.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public/images/blog/career-options');
const designs=[
  {slug:'career-after-ba-history-india',name:'career-after-ba-history-india-decision-history-degree-already-built',kicker:'HISTORY · WORK SAMPLES',title:'Turn a history skill into evidence',intro:'A short sample makes the skill visible to a reviewer.',kind:'pairs',items:[
    ['Source evaluation','Compare two accounts','Identify each source’s origin, purpose and limits in a one-page brief.'],
    ['Cause and effect','Explain a turning point','Support the explanation with evidence and note another interpretation.'],
    ['Synthesis','Summarise a record set','Turn long documents into a clear page for an archive or research team.'],
    ['Argument','Defend a claim','Write a reasoned case with references for a policy or law-related application.']
  ],end:'These are sample ideas. Check the requirements of the role.'},
  {slug:'career-after-electrical-engineering-in-india',name:'career-after-electrical-engineering-in-india-linear-gate-psus-discoms-ladder',kicker:'PUBLIC RECRUITMENT',title:'Check the employer before planning GATE',intro:'Recruitment rules differ across PSUs and distribution companies.',kind:'flow',items:[
    ['Target','Choose an employer','Find a role in the current recruitment notice.'],
    ['Eligibility','Match degree and paper','Check the branch, qualifying degree and accepted GATE paper.'],
    ['Selection','Read the stages','Confirm how the score is used and whether further tests apply.'],
    ['Preparation','Build a plan','Work back from the notice dates and practise the relevant technical topics.']
  ],end:'Some employers use separate recruitment exams.'},
  {slug:'career-after-electrical-engineering-in-india',name:'career-after-electrical-engineering-in-india-diagram-ev-powertrain-skills',kicker:'EV POWERTRAIN',title:'Follow power from battery to motor',intro:'Each stage suggests a different project to demonstrate.',kind:'flow',items:[
    ['Battery cells','Measure the pack','Model voltage and temperature sensing for a small pack.'],
    ['Battery management','Check safe limits','Simulate a protection rule and explain the fault response.'],
    ['Power conversion','Control the supply','Model a DC converter and inspect its output under changing load.'],
    ['Inverter and motor','Test motor control','Simulate the drive and compare torque or speed against the command.']
  ],end:'Choose a safe simulation or supervised lab exercise.'},
  {slug:'career-after-electrical-engineering-in-india',name:'career-after-electrical-engineering-in-india-chronological-tech-abroad-research-strong',kicker:'POSTGRADUATE CHOICES',title:'Test the outcome before choosing a degree',intro:'A programme is useful when its training closes a specific gap.',kind:'flow',items:[
    ['Outcome','Name the target work','Choose a role or research question you want to pursue.'],
    ['Programme','Match the specialisation','Compare power systems, power electronics, controls or microelectronics.'],
    ['Access','Check admissions and funding','Read the current eligibility, selection and funding rules.'],
    ['Trade-off','Compare cost and evidence','Review total cost, project access and relevant graduate outcomes.']
  ],end:'Compare the degree with a job or exam route before committing.'},
  {slug:'biotechnology-careers-abroad',name:'biotechnology-careers-abroad-comparison-australia-485-visa-melbourne',kicker:'AUSTRALIA · SUBCLASS 485',title:'Separate the first visa from a second stream',intro:'Home Affairs rules checked in December 2026.',kind:'pairs',items:[
    ['Coursework master’s','Indian nationals · 3 years','The Post-Higher Education Work stream has other eligibility requirements.'],
    ['Research master’s','Indian nationals · 3 years','Check the current stream requirements and qualification rules.'],
    ['Doctorate','Indian nationals · 4 years','A doctoral degree has a different stay period under the agreement.'],
    ['Second stream','Regional eligibility matters','A further 1–2 years may be available if study and residence rules are met.']
  ],end:'Check Home Affairs before applying. A visa does not guarantee employment.'},
  {slug:'biotechnology-careers-abroad',name:'biotechnology-careers-abroad-stat-real-cost-financial-risk',kicker:'ILLUSTRATIVE BUDGET · INDIA',title:'Compare the full two-year cost',intro:'Article estimates in lakh rupees, including tuition and living costs.',kind:'pairs',items:[
    ['Canada','₹36–52 lakh','Compare the actual programme fee and city rent before borrowing.'],
    ['United States','₹55–110 lakh','Public and private programmes can have very different total costs.'],
    ['Australia','₹80–104 lakh','Check tuition, living expenses and exchange rates for the chosen city.']
  ],end:'These are planning estimates. Obtain current quotes and allow for exchange-rate changes.'}
];
for(const d of designs)for(const mobile of [false,true]){
  const r=render(d,mobile),svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+r.width+'" height="'+r.height+'"><rect width="100%" height="100%" fill="#f5f1e7"/>'+r.svg+'</svg>';
  await sharp(Buffer.from(svg)).resize({width:r.width*2}).webp({quality:85,effort:6}).toFile(path.join(root,d.slug,d.name+(mobile?'-mobile':'')+'.webp'));
}
