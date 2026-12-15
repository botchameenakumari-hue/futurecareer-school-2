import sharp from 'sharp';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {render} from './create-pharmacy-explainers.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public/images/blog');
const designs=[
 {dir:'career-guidance/parent-career-filter',desktop:'skill-portfolio-chain-desktop',mobile:'skill-portfolio-chain',kicker:'SKILL PORTFOLIO',title:'From a course to visible proof',intro:'A credential can open a door. Employers still need evidence of the work.',kind:'flow',items:[
 ['Credential','Check the entry rule','Identify any degree, licence or certification the role requires.'],
 ['Core skill','Practise the task','Choose a skill the role uses and practise it on a realistic problem.'],
 ['Supporting skill','Add a useful complement','For example, pair analysis with clear written communication.'],
 ['Visible proof','Publish a work sample','Show the problem, your method and what changed.'],
 ['Market match','Compare with vacancies','Check whether employers ask for the skills you can demonstrate.']
 ],end:'Use feedback from real role descriptions to refine the portfolio.'},
 {dir:'career-guidance/parent-career-filter',desktop:'parallel-exam-and-skill-plan-desktop',mobile:'parallel-exam-and-skill-plan',kicker:'TWO TRACKS',title:'Prepare for the exam and keep building',intro:'Agree on a review date before starting either track.',kind:'pairs',items:[
 ['Exam track','Set a preparation plan','Check the notice, schedule revision and review mock-test results.'],
 ['Skill track','Finish a small project','Choose a relevant task, get feedback and document the result.'],
 ['Review point','Compare both outcomes','After results, assess eligibility, progress and the time needed for another attempt.']
 ],end:'A parallel skill plan keeps an alternative open while preparing.'},
 {dir:'career-guidance/parent-career-filter',desktop:'decision-map-desktop',mobile:'decision-map',kicker:'FAMILY DECISION',title:'Turn a career opinion into a test',intro:'Use a short conversation to agree on what to investigate.',kind:'flow',items:[
 ['Work','Name the role','Ask the student which tasks sound interesting and why.'],
 ['Constraints','Check cost and demand','Compare fees, time and local hiring requirements.'],
 ['Experiment','Try one task','Arrange a small project, observation or conversation with a practitioner.'],
 ['Review','Agree on the next step','Discuss what the test showed and what remains uncertain.']
 ],end:'The next step can be a further test rather than a final commitment.'},
 {dir:'career-guidance/how-to-choose-after-12th',desktop:'career-lanes-after-12th',mobile:'career-lanes-after-12th-mobile',kicker:'AFTER CLASS 12',title:'Compare three kinds of career route',intro:'The right preparation depends on the work and its entry rules.',kind:'pairs',items:[
 ['Regulated','Qualification first','For a licensed profession, verify the approved course and registration path.'],
 ['Hybrid','Combine study and practice','A degree can provide a base while projects demonstrate an applied skill.'],
 ['Skill-first','Show the work','For roles without a mandatory licence, compare portfolio requirements and hiring tests.']
 ],end:'Check the current rules for the specific role before choosing a course.'},
 {dir:'career-guidance/right-career-fit-signals',desktop:'right-career-fit-first-experiment-desktop',mobile:'right-career-fit-first-experiment-mobile',kicker:'CAREER FIT TEST',title:'Try a task at your current stage',intro:'A small experiment gives you evidence about the work.',kind:'grid',items:[
 ['School','Observe and try','Ask about a typical day, then try a beginner task.'],
 ['College','Make a sample','Complete a project and ask a reviewer about its strengths.'],
 ['Working','Test an adjacent task','Try a task from the target role with your team where possible.'],
 ['All stages','Check demand','Compare the task with current vacancies and ask a practitioner what employers need.']
 ],end:'Review attention, feedback and constraints before deciding what to test next.'},
 {dir:'career-options/career-after-btech-other-than-software',desktop:'career-after-btech-other-than-software-engineering-skills-to-role-evidence',mobile:'career-after-btech-other-than-software-engineering-skills-to-role-evidence-mobile',kicker:'ENGINEERING TO ROLE',title:'Translate engineering skills into proof',intro:'Choose a sample that resembles the target role’s daily work.',kind:'grid',items:[
 ['Design','Test a prototype','Show requirements, a test result and the change you made.'],
 ['Analytics','Explain a dataset','Clean a small dataset and justify a decision from the evidence.'],
 ['Operations','Map a process','Identify a bottleneck and show how you would measure an improvement.'],
 ['Technical communication','Write a handoff','Explain a design choice and its limits for a non-specialist reader.']
 ],end:'Check the employer’s entry requirements before building the sample.'}
];
for(const d of designs)for(const mobile of [false,true]){
 const r=render(d,mobile),svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+r.width+'" height="'+r.height+'"><rect width="100%" height="100%" fill="#f5f1e7"/>'+r.svg+'</svg>';
 await sharp(Buffer.from(svg)).resize({width:r.width*2}).webp({quality:85,effort:6}).toFile(path.join(root,d.dir,(mobile?d.mobile:d.desktop)+'.webp'));
}
