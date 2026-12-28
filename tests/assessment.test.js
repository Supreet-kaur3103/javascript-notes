"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..", "assessments");
const context = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(root, "topics.js"), "utf8"), context);
const registry = context.window.REVISION_TOPICS;
for (const topic of registry.filter(t => t.bank)) {
  vm.runInContext(fs.readFileSync(path.join(root, topic.bank), "utf8"), context);
}
const banks = context.window.REVISION_BANKS;
const display = value => value === undefined ? "undefined" :
  typeof value === "number" && Number.isNaN(value) ? "NaN" : JSON.stringify(value);

test("registered topics and bank structure are consistent", () => {
  const ids = new Set();
  const topicIds = new Set();
  for (const topic of registry) {
    assert.ok(!topicIds.has(topic.id), topic.id);
    topicIds.add(topic.id);
    if (!topic.bank) continue;
    const bank = banks[topic.id];
    assert.ok(bank, topic.id);
    assert.equal(bank.questions.length, topic.questionCount, topic.id);
    assert.equal(bank.coding.length, topic.codingCount, topic.id);
    for (const q of bank.questions) {
      const [id, skill, format, prompt, options, correct, explanation] = q;
      assert.ok(!ids.has(id), id); ids.add(id);
      assert.ok(id.startsWith(topic.id+"-"));
      assert.ok(skill && format && prompt && explanation, id);
      assert.ok(options.length>=2 && new Set(options).size===options.length, id);
      assert.ok(Number.isInteger(correct)&&correct>=0&&correct<options.length, id);
    }
    for (const q of bank.coding) {
      assert.ok(!ids.has(q.id), q.id); ids.add(q.id);
      assert.ok(q.id.startsWith(topic.id+"-"));
      assert.ok(q.skill && q.title && q.instructions && q.starter && q.solution && q.explanation, q.id);
      assert.ok(/^[A-Za-z_$][\w$]*$/.test(q.functionName), q.id);
      assert.ok(q.tests.length>=1 && q.tests.every(t=>Array.isArray(t.args)&&Object.hasOwn(t,"expected")), q.id);
    }
    for(const link of [topic.lab,topic.notes,topic.exercise]) {
      assert.ok(fs.existsSync(path.resolve(root,link.split("#")[0])), link);
    }
  }
  assert.ok(ids.size>0);
});

test("every executable output question matches real JavaScript output", () => {
  let count=0;
  for (const bank of Object.values(banks)) {
    for(const q of bank.questions.filter(q=>q[2]==="Output")){
      const output=[];
      const console={log:(...args)=>output.push(args.map(display).join(", "))};
      vm.runInNewContext(q[3],{console,structuredClone},{timeout:1000});
      assert.equal(output.join("\n"),q[4][q[5]], q[0]+" "+q[3]);
      count++;
    }
  }
  assert.ok(count>0);
});

// Run the exact worker body in a Node VM to verify grading logic with the real banks.
const portalSource = fs.readFileSync(path.join(root, "portal.js"), "utf8");
const workerSource = portalSource.slice(portalSource.indexOf("function workerMain(){"),portalSource.indexOf("function runCode("));
function grade(q,code){
  let result;
  const worker=vm.createContext({postMessage:x=>{result=x;},onmessage:null,structuredClone});
  vm.runInContext(workerSource+"\nworkerMain();",worker);
  worker.onmessage({data:{code,functionName:q.functionName,tests:q.tests}});
  return result;
}
for(const [id,bank] of Object.entries(banks)){
  for(const challenge of bank.coding){
    test("all test cases pass for "+challenge.id+" ("+challenge.title+")",()=>{
      const result=grade(challenge,challenge.solution);
      assert.ok(!result.error,result.error);
      assert.equal(result.results.length,challenge.tests.length);
      assert.ok(result.results.every(t=>t.pass),JSON.stringify(result));
    });
  }
}
test("code runner catches syntax errors, missing functions, and wrong answers",()=>{
  const q=banks["01"].coding[0];
  assert.ok(grade(q,"function {").error);
  assert.ok(grade(q,"const foo = 2;").error);
  assert.ok(grade(q,"function checkoutTotal(){return 999;}").results.every(t=>!t.pass));
});
