"use strict";

const byId = id => document.getElementById(id);
const topics = window.REVISION_TOPICS;
const banks = window.REVISION_BANKS = window.REVISION_BANKS || {};
const views = ["dashboard","topic-view","session-view","report-view"];
const storageKey = "javascript-notes-assessment-v1";
const escapeHtml = text => String(text).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const esc=escapeHtml;
let progress={}, storageAvailable=true;
try { progress=JSON.parse(localStorage.getItem(storageKey)||"{}"); } catch { storageAvailable=false; }
if (!progress || typeof progress!=="object" || Array.isArray(progress)) progress={};
let session=null, lastReport=null, timerHandle=null, loadToken=0;

function saveProgress() {
  try { localStorage.setItem(storageKey,JSON.stringify(progress)); } catch { storageAvailable=false; }
}
function show(view) {
  views.forEach(id=>byId(id).hidden=id!==view);
  window.scrollTo({top:0,behavior:"instant"});
}
function setHash(id) {
  try { history.replaceState(null,"",location.pathname+location.search+(id?"#"+id:"")); } catch { /* Local file URLs may restrict history. */ }
}
function announce(text){byId("a11y-status").textContent=text;}
function getProgress(topic){return progress[topic.id]||{};}
function shuffle(list) {
  const copy=list.slice();
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
  return copy;
}
function openDashboard(){
  loadToken++;stopTimer();session=null;setHash("");show("dashboard");
  const available=topics.filter(t=>t.bank);
  const passed=available.filter(t=>(getProgress(t).bestExam??-1)>=80).length;
  const total=available.reduce((n,t)=>n+t.questionCount+t.codingCount,0);
  byId("dashboard").innerHTML=`
    <section class="portal-hero"><div><span class="portal-eyebrow">ACTIVE RECALL · CODE PRACTICE</span><h1>Assessment portal</h1><p>Predict, debug, write code and test your understanding after each topic. Aim for at least 80% on a fresh mock test.</p></div>
      <div class="portal-metrics"><div class="portal-metric"><strong>${available.length}</strong><span>Topic banks</span></div><div class="portal-metric"><strong>${total}</strong><span>Questions + code</span></div><div class="portal-metric"><strong>${passed}</strong><span>Passed mocks</span></div></div>
    </section>
    <div class="portal-section-heading"><div><h2>Choose your topic</h2><p>Each topic has its own practice and mock test.</p></div></div>
    <div class="topic-cards">${available.map(t=>{
      const p=getProgress(t),best=p.bestExam;
      return `<article class="topic-card"><div class="topic-top"><span class="topic-number">${esc(t.id)}</span><span class="status ${best>=80?"passed":""}">${best>=80?"Passed mock":best!==undefined?"Best mock "+best+"%":"Not tested"}</span></div>
      <div><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p></div>
      <div class="topic-meta"><span>${t.questionCount} trick &amp; theory</span><span>${t.codingCount} coding</span><span>${p.attempts||0} attempts</span></div>
      <button class="primary" data-open-topic="${esc(t.id)}">Open topic <span>→</span></button></article>`;
    }).join("")}</div>
    <div class="portal-section-heading"><div><h2>Upcoming topics</h2><p>New notes and assessments appear here when added.</p></div></div>
    <div class="coming-list">${topics.filter(t=>!t.bank).map(t=>`<div class="coming-item"><b>${esc(t.id)}</b>${esc(t.title)}</div>`).join("")}</div>
    ${storageAvailable?"":'<p class="tip">Local storage is unavailable. Your current session works, but results may not survive a reload.</p>'}
  `;
  document.querySelectorAll("[data-open-topic]").forEach(b=>b.onclick=()=>openTopic(b.dataset.openTopic));
}
function loadBank(topic){
  if(banks[topic.id])return Promise.resolve(banks[topic.id]);
  return new Promise((resolve,reject)=>{
    const script=document.createElement("script");script.src=topic.bank;
    script.onload=()=>banks[topic.id]?resolve(banks[topic.id]):reject(new Error("Bank registration missing"));
    script.onerror=()=>reject(new Error("Unable to load the question bank. Extract the complete repository and reopen the portal."));
    document.head.append(script);
  });
}
async function openTopic(id){
  const topic=topics.find(t=>t.id===id&&t.bank);if(!topic){openDashboard();return;}
  stopTimer();session=null;setHash(id);show("topic-view");
  const token=++loadToken;
  byId("topic-view").innerHTML='<p>Loading topic…</p>';
  try{
    const bank=await loadBank(topic);if(token!==loadToken)return;
    renderTopic(topic,bank);
  }catch(err){
    if(token!==loadToken)return;
    byId("topic-view").innerHTML=`<div class="panel"><h2>Could not load the topic</h2><p>${esc(err.message)}</p><button class="primary" id="back-dashboard">Back to dashboard</button></div>`;
    byId("back-dashboard").onclick=openDashboard;
  }
}
function renderTopic(topic,bank){
  const p=getProgress(topic);
  const all=bank.questions.length+bank.coding.length;
  const missed=(p.missed||[]).filter(id=>bank.questions.some(q=>q[0]===id)||bank.coding.some(q=>q.id===id));
  const countOptions=[10,20,bank.questions.length].filter((n,i,a)=>n<=bank.questions.length&&a.indexOf(n)===i);
  byId("topic-view").innerHTML=`
    <div class="portal-breadcrumb"><button id="all-topics">All topics</button><span>/</span><span>Topic ${esc(topic.id)}</span></div>
    <div class="topic-header"><div><div class="portal-eyebrow">TOPIC ${esc(topic.id)}</div><h1 class="portal-title">${esc(topic.title)}</h1><p class="portal-desc">${esc(topic.description)}</p></div><span class="status ${p.bestExam>=80?"passed":""}">${p.bestExam!==undefined?"Best mock: "+p.bestExam+"%":"New topic"}</span></div>
    <div class="learning-links"><a href="${esc(topic.lab)}">Visual lab ↗</a><a href="${esc(topic.notes)}">Revision notes ↗</a><a href="${esc(topic.exercise)}">VS Code exercises ↗</a></div>
    <div class="mode-grid">
      <article class="mode-card"><span class="mode-icon" aria-hidden="true">✓</span><h3>Practice mode</h3><p>Learn from mistakes immediately, without a timer.</p>
      <ul><li>All ${bank.questions.length} output, reasoning and debugging questions.</li><li>${bank.coding.length} practical coding tasks with automated test cases.</li><li>Answer explanations and unlimited retries.</li></ul>
      <button class="primary" id="start-practice">Practice all ${all} items →</button></article>
      <article class="mode-card"><span class="mode-icon" aria-hidden="true">⌁</span><h3>Mock test</h3><p>Simulate a real knowledge check before your project.</p>
      <ul><li>Shuffled questions and answer options.</li><li>Flag questions and revisit them before submitting.</li><li>Explanations revealed in the final report; code test cases can be run during the mock.</li></ul>
      <div class="mode-settings"><label for="mock-size">Theory questions<select id="mock-size">${countOptions.map(n=>`<option value="${n}" ${n===20?"selected":""}>${n===bank.questions.length?"Full bank: ":""}${n} questions + ${bank.coding.length} coding tasks</option>`).join("")}</select></label>
      <label class="timer-label"><input type="checkbox" id="timed-mock" checked> Set a ${25}–45 minute timer (based on length)</label></div>
      <button class="primary" id="start-mock">Start mock test →</button></article>
    </div>
    ${missed.length?`<article class="retry-card"><div><h3>Retry your last mistakes</h3><p>${missed.length} unanswered or incorrect item${missed.length===1?"":"s"} from your latest attempt.</p></div><button class="primary" id="start-retry">Retry ${missed.length} items →</button></article>`:""}
    <div class="portal-section-heading"><h2>Test rules</h2></div><div class="panel"><p>Each question or fully passing coding task is worth one point. The mock pass mark is 80%. A partial code solution is shown in the review but earns no point until all test cases pass.</p><p>Type your own code only. Coding tests run in a browser worker with a timeout. If your browser blocks workers, use the VS Code exercises; unverified code is not scored as a pass.</p><p class="muted">Completed attempt results are saved locally where available; an in-progress test is not restored after closing or reloading the page. No login or internet connection is needed.</p></div>
  `;
  byId("all-topics").onclick=openDashboard;
  byId("start-practice").onclick=()=>begin(topic,bank,"practice");
  byId("start-mock").onclick=()=>begin(topic,bank,"mock",Number(byId("mock-size").value),byId("timed-mock").checked);
  if(byId("start-retry"))byId("start-retry").onclick=()=>begin(topic,bank,"retry",null,false,missed);
}
function questionItem(raw, randomized){
  const [id,skill,format,prompt,options,index,explanation]=raw;
  const optionList=options.map((text,i)=>({text,correct:i===index}));
  return {kind:"question",id,skill,format,prompt,explanation,options:randomized?shuffle(optionList):optionList};
}
function begin(topic,bank,mode,count,timed,retryIds){
  const random=mode==="mock";
  let theory=bank.questions.map(raw=>questionItem(raw,random));
  if(random)theory=shuffle(theory).slice(0,count);
  let coding=bank.coding.map(q=>({...q,kind:"code",format:"Coding"}));
  if(mode==="retry"){theory=theory.filter(q=>retryIds.includes(q.id));coding=coding.filter(q=>retryIds.includes(q.id));}
  const items=[...theory,...coding];
  if(!items.length){renderTopic(topic,bank);return;}
  const minutes=count<=10?25:count<=20?30:45;
  session={topic,bank,mode,items,index:0,responses:{},flags:new Set(),started:Date.now(),deadline:timed?Date.now()+minutes*60000:null,finished:false};
  items.forEach(item=>{session.responses[item.id]=item.kind==="question"?{selected:null}:{code:item.starter,result:null,running:false};});
  show("session-view");renderSession();
  if(session.deadline){timerHandle=setInterval(updateTimer,1000);updateTimer();}
}
function stopTimer(){if(timerHandle){clearInterval(timerHandle);timerHandle=null;}}
function itemAnswered(item,s=session){
  const r=s.responses[item.id];
  return item.kind==="question"?r.selected!==null:r.code!==item.starter&&r.code.trim()!=="";
}
function modeLabel(mode){return mode==="mock"?"Mock test":mode==="retry"?"Mistake retry":"Practice mode";}
function formatTime(ms){const seconds=Math.max(0,Math.ceil(ms/1000));return Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0");}
function updateTimer(){
  if(!session||!session.deadline||session.finished)return;
  const remaining=session.deadline-Date.now(),el=byId("session-timer");
  if(el){el.textContent=formatTime(remaining);el.classList.toggle("urgent",remaining<180000);}
  if(remaining<=0){announce("Time is up. Finishing the assessment.");finishSession(true);}
}
function renderSession(){
  if(!session||session.finished)return;
  const s=session,item=s.items[s.index],r=s.responses[item.id],exam=s.mode==="mock";
  const answered=s.items.filter(i=>itemAnswered(i,s)).length;
  byId("session-view").innerHTML=`
    <div class="session-header"><div><span class="portal-eyebrow">TOPIC ${esc(s.topic.id)} · ${esc(modeLabel(s.mode).toUpperCase())}</span><h1>${esc(s.topic.title)}</h1><p>${exam?"Answers revealed after submission":"Immediate feedback and unlimited retries"}</p></div>
      ${s.deadline?'<div class="timer" id="session-timer"></div>':'<span class="status">Untimed</span>'}
    </div>
    <div class="session-layout">
      <article class="question-panel">
        <div class="question-head"><span class="question-count">Question ${s.index+1} of ${s.items.length}</span><div class="question-chips"><span class="question-chip">${esc(item.format)}</span><span class="question-chip">${esc(item.skill)}</span></div></div>
        ${item.kind==="question"?renderQuestion(item,r,exam):renderCoding(item,r,exam)}
        <div class="question-controls"><button class="button-light" id="previous-question" ${s.index===0?"disabled":""}>← Previous</button><button class="button-light" id="flag-question">${s.flags.has(item.id)?"★ Flagged":"☆ Flag for review"}</button><button class="primary next" id="next-question">${s.index===s.items.length-1?"Finish assessment":"Next question →"}</button></div>
      </article>
      <aside class="question-nav" aria-label="Question navigation">
        <h3>Assessment progress</h3><p id="answered-count">${answered} of ${s.items.length} attempted</p>
        <div class="nav-progress"><span id="answered-progress" style="width:${100*answered/s.items.length}%"></span></div>
        <div class="nav-grid" id="nav-grid">${navHtml(s)}</div>
        <div class="nav-key"><span><i></i>Attempted</span><span><i class="flag"></i>Flagged</span></div>
        <button class="primary finish-button" id="finish-assessment">Submit &amp; review</button>
        <button class="link-button quit-button" id="quit-assessment">Exit test</button>
        <div id="confirm-box" hidden></div>
      </aside>
    </div>`;
  attachNav();
  byId("previous-question").onclick=()=>navigate(s.index-1);
  byId("next-question").onclick=()=>s.index===s.items.length-1?confirmFinish():navigate(s.index+1);
  byId("flag-question").onclick=()=>{s.flags.has(item.id)?s.flags.delete(item.id):s.flags.add(item.id);renderSession();};
  byId("finish-assessment").onclick=confirmFinish;
  byId("quit-assessment").onclick=()=>{if(confirm("Leave this test? The unfinished attempt will not be saved."))openTopic(s.topic.id);};
  if(item.kind==="question"){
    document.querySelectorAll("[data-option]").forEach(b=>b.onclick=()=>{
      r.selected=Number(b.dataset.option);renderSession();
      const active=document.querySelector('[data-option="'+r.selected+'"]');if(active)active.focus({preventScroll:true});
      announce(exam?"Answer recorded":item.options[r.selected].correct?"Correct":"Incorrect; read the explanation");
    });
  }else{
    const editor=byId("code-editor");
    editor.oninput=()=>{
      r.code=editor.value;r.result=null;r.testedCode=null;
      byId("coding-results").innerHTML='<p class="muted">Code changed. Run the tests to check the new answer.</p>';
      refreshNav();
    };
    editor.onkeydown=e=>{if(e.key==="Tab"){e.preventDefault();const start=editor.selectionStart,end=editor.selectionEnd;editor.setRangeText("  ",start,end,"end");editor.dispatchEvent(new Event("input"));}};
    byId("run-code").onclick=()=>runCurrentCode(item,r,s);
    byId("reset-code").onclick=()=>{r.code=item.starter;r.result=null;r.testedCode=null;renderSession();};
    if(byId("show-solution"))byId("show-solution").onclick=()=>{byId("coding-solution").hidden=false;};
  }
  if(s.deadline)updateTimer();
}
function navHtml(s){return s.items.map((q,i)=>`<button type="button" data-index="${i}" class="nav-question ${itemAnswered(q,s)?"answered":""} ${i===s.index?"active":""} ${s.flags.has(q.id)?"flagged":""}" aria-label="Question ${i+1}, ${itemAnswered(q,s)?"attempted":"unanswered"}${s.flags.has(q.id)?", flagged":""}" ${i===s.index?'aria-current="step"':""}>${i+1}</button>`).join("");}
function attachNav(){document.querySelectorAll("[data-index]").forEach(b=>b.onclick=()=>navigate(Number(b.dataset.index)));}
function refreshNav(){
  if(!session)return;
  const count=session.items.filter(i=>itemAnswered(i)).length;
  byId("answered-count").textContent=count+" of "+session.items.length+" attempted";
  byId("answered-progress").style.width=100*count/session.items.length+"%";
  byId("nav-grid").innerHTML=navHtml(session);attachNav();
}
function navigate(index){if(!session||session.finished)return;session.index=Math.min(session.items.length-1,Math.max(0,index));renderSession();window.scrollTo({top:0,behavior:"instant"});}
function renderQuestion(q,r,exam){
  const codeLike=q.prompt.includes("console.log")||q.prompt.includes("\n");
  return `${codeLike?`<h2>What is the output or correct fix?</h2><pre class="portal-code"><code>${esc(q.prompt)}</code></pre>`:`<h2 class="question-prompt">${esc(q.prompt)}</h2>`}
    <div class="options-list" role="group" aria-label="Answer choices">${q.options.map((option,i)=>{
      const selected=r.selected===i,reveal=!exam&&r.selected!==null;
      return `<button class="option-button ${selected?"selected":""} ${reveal&&option.correct?"right":""} ${reveal&&selected&&!option.correct?"wrong":""}" data-option="${i}" aria-pressed="${selected}"><span class="option-letter">${String.fromCharCode(65+i)}</span><span class="option-answer">${esc(option.text)}</span></button>`;
    }).join("")}</div>
    ${!exam&&r.selected!==null?`<div class="question-feedback ${q.options[r.selected].correct?"right":"wrong"}" aria-live="polite"><strong>${q.options[r.selected].correct?"Correct!":"Not quite."}</strong> ${esc(q.explanation)}</div>`:""}`;
}
function showValue(value){
  if(value===undefined)return "undefined";
  if(typeof value==="number"&&Number.isNaN(value))return "NaN";
  if(typeof value==="string")return JSON.stringify(value);
  try{return JSON.stringify(value)??String(value);}catch{return String(value);}
}
function renderCoding(q,r,exam){
  return `<h2>${esc(q.title)}</h2><p class="question-prompt">${esc(q.instructions)}</p>
  <label for="code-editor">Write your function</label><textarea spellcheck="false" class="code-editor" id="code-editor">${esc(r.code)}</textarea>
  <div class="test-meta"><span>${q.tests.length} test cases · local JavaScript worker</span><button class="link-button" id="reset-code">Reset code</button></div>
  <div class="button-row"><button class="primary" id="run-code" ${r.running?"disabled":""}>${r.running?"Running…":"Run test cases"}</button>${!exam?'<button class="button-light" id="show-solution">Show solution</button>':""}</div>
  <div id="coding-results" aria-live="polite">${codingResultHtml(r.result)}</div>
  ${!exam?`<div id="coding-solution" hidden><pre><code>${esc(q.solution)}</code></pre><p class="question-feedback">${esc(q.explanation)}</p></div>`:""}`;
}
function codingResultHtml(result){
  if(!result)return '<p class="muted">Run test cases to check your code before submitting.</p>';
  if(result.error)return `<p class="question-feedback wrong">${esc(result.error)}</p>`;
  const passed=result.results.filter(t=>t.pass).length;
  return `<p class="question-feedback ${passed===result.results.length?"right":"wrong"}"><strong>${passed}/${result.results.length} tests passed.</strong> ${passed===result.results.length?"Great work!":"Check the expected and actual outputs."}</p>
  <div class="test-result-list">${result.results.map((t,i)=>`<div class="test-result ${t.pass?"pass":"fail"}"><strong>Case ${i+1}: ${t.pass?"Passed":"Failed"}</strong><code>Inputs: ${esc(t.args)}\nExpected: ${esc(t.expected)}\nActual: ${esc(t.actual)}</code></div>`).join("")}</div>`;
}
// User-authored function runs in a dedicated worker, never in the page context.
// Terminate on completion, error or timeout. The worker cannot access the DOM.
function workerMain(){
  const display=v=>{
    if(v===undefined)return "undefined";if(typeof v==="number"&&Number.isNaN(v))return "NaN";
    try{return JSON.stringify(v)??String(v);}catch{return String(v);}
  };
  const equal=(a,b)=>{
    if(Object.is(a,b))return true;
    if(typeof a==="number"&&typeof b==="number"&&Number.isFinite(a)&&Number.isFinite(b))return Math.abs(a-b)<1e-9;
    if(a===null||b===null||typeof a!=="object"||typeof b!=="object"||Array.isArray(a)!==Array.isArray(b))return false;
    const ak=Object.keys(a),bk=Object.keys(b);return ak.length===bk.length&&ak.every(k=>Object.prototype.hasOwnProperty.call(b,k)&&equal(a[k],b[k]));
  };
  onmessage=e=>{
    try{
      const {code,functionName,tests}=e.data;
      if(!/^[A-Za-z_$][\w$]*$/.test(functionName))throw new Error("Invalid function name");
      const fn=new Function('"use strict";\n'+code+'\n;return typeof '+functionName+' === "function" ? '+functionName+' : null;')();
      if(!fn)throw new Error("Define the function named "+functionName+" in your answer.");
      const results=tests.map(t=>{
        try{
          const argsText=t.args.map(display).join(", ");
          const actual=fn(...t.args);
          return {pass:equal(actual,t.expected),args:argsText,expected:display(t.expected),actual:display(actual)};
        }catch(err){return {pass:false,args:t.args.map(display).join(", "),expected:display(t.expected),actual:"Error: "+err.message};}
      });
      postMessage({results});
    }catch(err){postMessage({error:err.name+": "+err.message});}
  };
}
function runCode(q,code){
  return new Promise(resolve=>{
    let worker,url,timeout;
    const finish=result=>{clearTimeout(timeout);if(worker)worker.terminate();if(url)URL.revokeObjectURL(url);resolve(result);};
    try{
      url=URL.createObjectURL(new Blob(["("+workerMain.toString()+")();"],{type:"text/javascript"}));
      worker=new Worker(url);
      worker.onmessage=e=>finish(e.data);
      worker.onerror=e=>finish({error:"Browser worker failed: "+(e.message||"Run the VS Code exercise instead.")});
      timeout=setTimeout(()=>finish({error:"Execution timed out. Check for infinite loops, or try the VS Code exercise."}),2500);
      worker.postMessage({code,functionName:q.functionName,tests:q.tests});
    }catch(err){finish({error:"Browser code runner unavailable: "+err.message+". Use the VS Code exercises instead."});}
  });
}
async function runCurrentCode(q,r,s){
  if(r.running)return;
  const code=r.code;r.running=true;
  const button=byId("run-code");if(button){button.disabled=true;button.textContent="Running…";}
  const result=await runCode(q,code);r.running=false;
  if(r.code===code){r.result=result;r.testedCode=code;}
  if(session===s&&!s.finished&&s.items[s.index].id===q.id){renderSession();}
}
function confirmFinish(){
  const s=session;if(!s||s.finished)return;
  const missing=s.items.filter(i=>!itemAnswered(i)).length;
  const box=byId("confirm-box");box.hidden=false;box.className="confirm-box";
  box.innerHTML=`<strong>Submit this assessment?</strong><p>${missing?missing+" item(s) are unanswered. They count as incorrect.":"All items have been attempted."}</p><div class="button-row"><button class="primary" id="confirm-submit">Submit</button><button class="button-light" id="cancel-submit">Keep working</button></div>`;
  byId("confirm-submit").onclick=()=>finishSession(false);
  byId("cancel-submit").onclick=()=>{box.hidden=true;};
}
function resultFor(item,s){
  const r=s.responses[item.id];
  return item.kind==="question"?r.selected!==null&&item.options[r.selected].correct:
    Boolean(r.result?.results?.length===item.tests.length&&r.result.results.every(t=>t.pass)&&r.testedCode===r.code);
}
async function finishSession(timeUp){
  const s=session;if(!s||s.finished)return;
  s.finished=true;stopTimer();
  byId("session-view").innerHTML='<div class="panel"><h2>Preparing your results…</h2><p>Checking submitted coding tasks and calculating your score.</p></div>';
  await Promise.all(s.items.filter(i=>i.kind==="code"&&itemAnswered(i,s)).map(async item=>{
    const r=s.responses[item.id];
    if(r.testedCode!==r.code){const submitted=r.code;r.result=await runCode(item,submitted);r.testedCode=submitted;}
  }));
  if(session!==s)return;
  const results=s.items.map(item=>({item,correct:resultFor(item,s),response:s.responses[item.id]}));
  const correct=results.filter(r=>r.correct).length,percentage=Math.round(correct/results.length*100);
  const p=getProgress(s.topic);
  progress[s.topic.id]={...p,attempts:(p.attempts||0)+1,lastScore:percentage,lastMode:s.mode,lastDate:new Date().toISOString(),missed:results.filter(r=>!r.correct).map(r=>r.item.id)};
  if(s.mode==="mock")progress[s.topic.id].bestExam=Math.max(p.bestExam??0,percentage);
  saveProgress();
  lastReport={topic:s.topic,bank:s.bank,mode:s.mode,results,correct,percentage,elapsed:Date.now()-s.started,timeUp};
  renderReport();
}
function renderReport(filter="all"){
  const report=lastReport;if(!report){openDashboard();return;}
  const {topic,bank,results,correct,percentage,mode,elapsed,timeUp}=report;
  const passed=percentage>=80,missed=results.length-correct;
  const skills={};results.forEach(({item,correct})=>{const skill=skills[item.skill]||(skills[item.skill]={correct:0,total:0});skill.total++;if(correct)skill.correct++;});
  const focus=Object.entries(skills).filter(([,s])=>s.correct<s.total).sort((a,b)=>a[1].correct/a[1].total-b[1].correct/b[1].total);
  show("report-view");
  byId("report-view").innerHTML=`
    <div class="portal-breadcrumb"><button id="back-topic">Topic ${esc(topic.id)}</button><span>/</span><span>Results</span></div>
    <section class="report-hero"><div class="score-circle ${passed?"":"fail"}">${percentage}%</div><div><span class="portal-eyebrow">${esc(modeLabel(mode).toUpperCase())} RESULTS</span><h1>${passed?(mode==="mock"?"Mock test passed!":"Strong revision result"):"Keep practising"}</h1><p>${correct} of ${results.length} correct · ${missed} to revisit · ${formatTime(elapsed)} elapsed${timeUp?" · Timer ended":""}</p><p>${mode==="mock"?"Pass mark: 80%.":"Practice results do not count as a passed mock."}</p><div class="button-row">${missed?'<button class="primary" id="retry-report">Retry missed items →</button>':""}<button class="button-light" id="new-mock">Back to topic</button></div></div></section>
    <div class="report-grid"><div class="report-card"><h2>Performance by concept</h2>${Object.entries(skills).map(([name,v])=>`<div class="skill-row"><span>${esc(name)}</span><strong>${v.correct}/${v.total}</strong><div class="skill-bar"><span style="width:${100*v.correct/v.total}%"></span></div></div>`).join("")}</div>
    <div class="report-card"><h2>What to revise next</h2>${focus.length?`<ol>${focus.slice(0,5).map(([skill])=>`<li>${esc(skill)}</li>`).join("")}</ol>`:"<p>All assessed concepts were correct. Try a new mock test for active recall.</p>"}<p><a href="${esc(topic.lab)}">Revisit visual lab ↗</a></p><p><a href="${esc(topic.exercise)}">Practise in VS Code ↗</a></p></div></div>
    <div class="portal-section-heading"><h2>Question-by-question review</h2></div>
    <div class="review-filters" role="group" aria-label="Review filter">${[["all","All questions"],["missed","Incorrect / unanswered"],["correct","Correct"]].map(([v,l])=>`<button data-filter="${v}" class="button-light ${filter===v?"active":""}" aria-pressed="${filter===v}">${l}</button>`).join("")}</div>
    <div id="review-list">${results.map((r,i)=>({r,i})).filter(({r})=>filter==="all"||(filter==="correct"?r.correct:!r.correct)).map(({r,i})=>reviewHtml(r,i)).join("")||'<p class="muted">No items in this filter.</p>'}</div>
    ${storageAvailable?"":'<p class="tip">Your browser did not allow local result storage. Review or retry your mistakes before closing this tab.</p>'}
  `;
  byId("back-topic").onclick=()=>openTopic(topic.id);byId("new-mock").onclick=()=>openTopic(topic.id);
  if(byId("retry-report"))byId("retry-report").onclick=()=>begin(topic,bank,"retry",null,false,results.filter(r=>!r.correct).map(r=>r.item.id));
  document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{const y=scrollY;renderReport(b.dataset.filter);window.scrollTo({top:y,behavior:"instant"});});
}
function reviewHtml({item:q,correct,response:r},index){
  const title=q.kind==="code"?q.title:q.prompt;
  return `<details class="review-item" ${correct?"":"open"}><summary><span class="review-status ${correct?"":"fail"}">${correct?"Correct":"Missed"}</span><span>${index+1}. ${esc(title.length>105?title.slice(0,105)+"…":title)}</span></summary>
  ${q.kind==="question"?`<pre><code>${esc(q.prompt)}</code></pre><p>Your answer: <span class="${correct?"answer-green":"answer-red"}">${r.selected===null?"Not answered":esc(q.options[r.selected].text)}</span></p><p>Correct answer: <span class="answer-green">${esc(q.options.find(o=>o.correct).text)}</span></p><p>${esc(q.explanation)}</p>`:
  `<p>${esc(q.instructions)}</p><p><strong>Your code</strong></p><pre><code>${esc(r.code)}</code></pre>${codingResultHtml(r.result)}<p><strong>Example solution</strong></p><pre><code>${esc(q.solution)}</code></pre><p>${esc(q.explanation)}</p>`}
  </details>`;
}
const initial=location.hash.slice(1);
if(topics.some(t=>t.id===initial&&t.bank))openTopic(initial);else openDashboard();
