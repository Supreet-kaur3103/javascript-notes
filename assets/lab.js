"use strict";

const $ = id => document.getElementById(id);
const choices = [
    ['"25"', () => "25"], ["5", () => 5], ['"5"', () => "5"],
    ["10", () => 10], ["20", () => 20], ["50", () => 50], ["0", () => 0],
    ["true", () => true], ["false", () => false], ['""', () => ""],
    ['"0"', () => "0"], ['"false"', () => "false"], ['"Hello"', () => "Hello"],
    ['" "', () => " "], ["null", () => null], ["undefined", () => undefined],
    ["NaN", () => NaN], ["[]", () => []], ["{}", () => ({})],
    ['"apple"', () => "apple"]
];
const val = id => choices[Number($(id).value)][1]();
const shown = value => value === undefined ? "undefined" : Number.isNaN(value) ? "NaN" :
    typeof value === "string" ? JSON.stringify(value) : typeof value === "object" ?
    JSON.stringify(value) : String(value);
const type = value => typeof value;
const money = value => "£" + value.toFixed(2);
function setText(id, value) { $(id).textContent = value; }
function valueBox(element, value) {
    element.replaceChildren();
    element.className = "value-box " + (typeof value === "string" ? "string" : typeof value === "number" ? (Number.isNaN(value) ? "bad" : "number") : "");
    const strong = document.createElement("strong");
    const small = document.createElement("small");
    strong.textContent = shown(value); small.textContent = type(value);
    element.append(strong, small);
}
function resultBox(element, value, info = "") {
    element.replaceChildren();
    element.className = "result" + (Number.isNaN(value) ? " bad" : "");
    const strong = document.createElement("strong");
    const small = document.createElement("small");
    strong.textContent = shown(value); small.textContent = info || ("typeof: " + type(value));
    element.append(strong, small);
}
function fillSelect(id, initial) {
    $(id).replaceChildren(...choices.map(([label], i) => new Option(label, String(i))));
    $(id).value = String(initial);
}
function listen(ids, callback) { ids.forEach(id => $(id).addEventListener("input", callback)); }
function preset(container, values, callback) {
    $(container).replaceChildren(...values.map(([label, value]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = label;
        b.addEventListener("click", () => {
            $(container).querySelectorAll("button").forEach(x => {
                x.classList.toggle("selected", x === b);
                x.setAttribute("aria-pressed", String(x === b));
            });
            callback(value);
        });
        b.setAttribute("aria-pressed", "false");
        return b;
    }));
}
function simpleText(parent, className, message) {
    const element = document.createElement("div");
    element.className = className;
    element.textContent = message;
    parent.append(element);
    return element;
}

// Topic 01 — arithmetic coercion.
fillSelect("operand-a", 0); fillSelect("operand-b", 1);
$("arithmetic-op").value = "-";
function arithmetic() {
    const a = val("operand-a"), b = val("operand-b"), op = $("arithmetic-op").value;
    valueBox($("arith-left"), a); valueBox($("arith-right"), b);
    setText("arith-symbol", op);
    const result = op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : a / b;
    const explanation = op === "+" ?
        typeof result === "string" ? "Concatenate after primitive conversion" : "Numeric addition" :
        "Convert operands to numbers, then calculate";
    setText("arith-explanation", explanation);
    resultBox($("arith-result"), result);
}
listen(["operand-a", "operand-b", "arithmetic-op"], arithmetic); arithmetic();

// Whole-value vs prefix parsing, including non-string presets.
function conversion(value) {
    setText("conversion-source", "Actual input: " + shown(value) + " · typeof: " + type(value));
    const items = [
        ["Number()", Number(value), "Converts the entire value"],
        ["parseInt(…, 10)", parseInt(value, 10), "Reads integer prefix"],
        ["parseFloat()", parseFloat(value), "Reads numeric prefix"]
    ];
    const parent = $("conversion-output"); parent.replaceChildren();
    items.forEach(([label, output, caption]) => {
        const wrapper = document.createElement("div");
        simpleText(wrapper, "decision", label);
        simpleText(wrapper, "arrow-down", "↓");
        const tile = document.createElement("div"); resultBox(tile, output, caption);
        wrapper.append(tile); parent.append(wrapper);
    });
}
preset("convert-presets", ["99.99px","123.45","£100","100abc","abc100",""," ",true,false,null,undefined].map(v => [shown(v),v]), v => {
    $("conversion-value").value = typeof v === "string" ? v : shown(v);
    conversion(v);
});
$("conversion-value").addEventListener("input", () => {
    $("convert-presets").querySelectorAll("button").forEach(b => { b.classList.remove("selected"); b.setAttribute("aria-pressed","false"); });
    conversion($("conversion-value").value);
});
conversion($("conversion-value").value);

// Equality.
fillSelect("equal-a", 2); fillSelect("equal-b", 1);
function equality() {
    const a = val("equal-a"), b = val("equal-b");
    $("equality-values").textContent = shown(a) + " (" + type(a) + ") vs " + shown(b) + " (" + type(b) + ")";
    const loose = a == b, strict = a === b;
    setText("loose-result", String(loose)); setText("strict-result", String(strict));
    $("loose-result").parentElement.classList.toggle("bad", !loose);
    $("strict-result").parentElement.classList.toggle("bad", !strict);
}
listen(["equal-a","equal-b"],equality); equality();

// Tiered discount calculation and actual control-flow branch.
function branches() {
    const quantity = Number($("quantity").value);
    const index = quantity >= 10 ? 0 : quantity >= 5 ? 1 : 2;
    const discount = [20,10,0][index];
    setText("quantity-label", quantity); setText("subtotal", money(quantity*50));
    setText("discount-percent", discount + "%"); setText("final-total", money(quantity*50*(100-discount)/100));
    document.querySelectorAll("#branch-list .branch").forEach((branch,i) => {
        branch.classList.toggle("active",i===index); branch.classList.toggle("skipped",i>index);
        branch.querySelector("small").textContent = i===index ? "Executed ✓" : i>index ? "Skipped (first match already found)" : "False — continue";
    });
}
listen(["quantity"],branches); branches();

// Step-by-step simulator.
const steps = [
    ["let qty = 12;", "Not declared", "Declare qty with the value 12."],
    ["let discount = 0;", "0", "Initialise the discount to zero."],
    ["if (qty >= 5) {", "0", "The first condition is true."],
    ["    discount = 10;", "10", "Store 10 in the discount variable."],
    ["}", "10", "End the first if block."],
    ["if (qty >= 10) {", "10", "The second independent condition is also true."],
    ["    discount = 20;", "20", "Overwrite the previous value with 20."],
    ["}", "20", "End the second if block."],
    ["console.log(discount);", "20", "Print the final stored value: 20."]
];
let step = 0;
function renderStep() {
    $("step-code").replaceChildren(...steps.map(([line],i) => {
        const div = document.createElement("div"); div.className = "code-line"+(i===step?" active":"");
        const n = document.createElement("span"); n.className="line-num"; n.textContent=String(i+1);
        const t = document.createElement("span"); t.textContent=line; div.append(n,t); return div;
    }));
    setText("step-value", steps[step][1]); setText("step-explain", steps[step][2]); setText("step-count", "Step "+(step+1)+" of "+steps.length);
    $("step-prev").disabled=step===0; $("step-next").disabled=step===steps.length-1;
}
$("step-prev").onclick=()=>{if(step>0)step--;renderStep();};
$("step-next").onclick=()=>{if(step<steps.length-1)step++;renderStep();};
$("step-reset").onclick=()=>{step=0;renderStep();}; renderStep();

// Topic 02 — truthiness and NOT.
function booleanFlow(value) {
    const parent=$("boolean-flow"); parent.replaceChildren();
    const input=document.createElement("div"); valueBox(input,value); parent.append(input);
    simpleText(parent,"arrow-down","↓");
    const grid=document.createElement("div"); grid.className="three-grid"; grid.style.marginTop="0";
    [[Boolean(value),"Boolean(value)"],[!value,"!value"],[!!value,"!!value"]].forEach(([output,label])=>{
        const tile=document.createElement("div"); resultBox(tile,output,label); tile.classList.toggle("bad",!output); grid.append(tile);
    });
    parent.append(grid);
    simpleText(parent,"decision",Boolean(value)?"Truthy — if (value) executes":"Falsy — if (value) is skipped");
}
preset("boolean-presets", [6,7,8,9,10,11,12,13,14,15,16,17,18].map(i=>[choices[i][0],i]),i=>booleanFlow(choices[i][1]()));
booleanFlow("false");

function registration() {
    const name=$("username").value;
    const correct=!!name, loose=name!=false;
    setText("registration-correct", correct?"Welcome, "+name:"Name is required");
    setText("registration-loose", loose?"Welcome, "+name:"Name is required");
    $("registration-correct").parentElement.classList.toggle("bad",!correct);
    $("registration-loose").parentElement.classList.toggle("bad",!loose);
}
preset("username-presets",["Guest","0","false",""," "].map(v=>[shown(v),v]),v=>{$("username").value=v;registration();});
listen(["username"],registration);registration();

function membership() {
    const member=$("is-member").checked, total=Number($("cart-amount").value);
    const large=total>=100, and=member&&large, or=member||large;
    setText("cart-label",money(total)); setText("member-total",money(and?total*.85:total));
    valueBox($("member-cond"),member); valueBox($("amount-cond"),large);
    $("member-cond").querySelector("small").textContent="isMember";
    $("amount-cond").querySelector("small").textContent="cartTotal >= 100";
    setText("and-eligibility",and?"Eligible":"Not eligible");
    setText("or-eligibility",or?"Eligible":"Not eligible");
    $("and-eligibility").parentElement.classList.toggle("bad",!and);
    $("or-eligibility").parentElement.classList.toggle("bad",!or);
}
listen(["is-member","cart-amount"],membership);membership();

// Actual operator short-circuit returns.
fillSelect("logic-a",8);fillSelect("logic-b",5);
function logic() {
    const a=val("logic-a"),b=val("logic-b"),op=$("logic-op").value;
    const stop=op==="&&"?!a:op==="||"?!!a:a!==null&&a!==undefined;
    const value=op==="&&"?a&&b:op==="||"?a||b:a??b;
    const parent=$("logic-flow");parent.replaceChildren();
    const pair=document.createElement("div");pair.className="operand-flow";
    const left=document.createElement("div"),right=document.createElement("div"),sign=document.createElement("span");
    valueBox(left,a);valueBox(right,b);sign.className="op";sign.textContent=op;
    if(stop)right.style.opacity=".45";
    pair.append(left,sign,right);parent.append(pair);
    simpleText(parent,"arrow-down","↓");
    simpleText(parent,"decision",op==="??"?(a===null||a===undefined?"Left is nullish":"Left is not nullish"):(a?"Left is truthy":"Left is falsy"));
    simpleText(parent,"arrow-down","↓");
    simpleText(parent,"decision",stop?"STOP — return left, skip right":"CONTINUE — evaluate and return right");
    simpleText(parent,"arrow-down","↓");
    const result=document.createElement("div");resultBox(result,value);parent.append(result);
}
listen(["logic-a","logic-b","logic-op"],logic);logic();

function fallback() {
    setText("image-fallback",$("product-image").value||"placeholder.jpg");
    const raw=$("stock-value").value;
    const stock=raw==="null"?null:raw==="undefined"?undefined:Number(raw);
    setText("stock-or",stock||"Unknown");setText("stock-nullish",stock??"Unknown");
    $("stock-or").parentElement.classList.toggle("bad",stock===0);
}
listen(["product-image","stock-value"],fallback);fallback();

// Interactive output quiz; answer one question at a time.
const questions=[
    ['"10" + 5 + 2', ['"1052"','17','"152"','"107"'],0,"The + operation concatenates left to right when a string is involved."],
    ['10 + 5 + "2"', ['"1052"','"152"','17','"102"'],1,"10 + 5 is 15, then the string 2 is concatenated."],
    ['true + true', ['true','false','1','2'],3,"Numeric arithmetic converts true to 1."],
    ['Number("50px")', ['50','NaN','undefined','"50"'],1,"Number() requires a valid numeric value; px makes this string invalid."],
    ['parseFloat("50.99px")',['50','NaN','50.99','"50.99"'],2,"parseFloat reads the numeric prefix including the decimal."],
    ['typeof NaN',['"undefined"','NaN','"NaN"','"number"'],3,"NaN is a special value of the number type."],
    ['Number(undefined)',['0','NaN','undefined','"undefined"'],1,"Undefined cannot convert to a valid number."],
    ['10 === "10"',['true','false','10','NaN'],1,"Strict equality does not coerce the string to number."],
    ['null == undefined',['true','false','null','undefined'],0,"Loose equality treats null and undefined as equal."],
    ['let score = 0;\nif (true) score += 10;\nif (true) score += 20;\nconsole.log(score);',['10','20','0','30'],3,"Both independent if blocks execute and each adds to score."],
    ['Boolean("false")',['true','false','"false"','0'],0,"Any non-empty string is truthy."],
    ['!!NaN',['true','false','NaN','"number"'],1,"NaN is falsy. Double NOT converts it to false."],
    ['false && 50',['0','false','50','true'],1,"AND returns the first falsy operand, retaining its original type."],
    ['10 && 50',['10','true','false','50'],3,"The left value is truthy, so return the right value."],
    ['false || ""',['false','true','""','0'],2,"The left is falsy, so OR evaluates and returns the right operand."],
    ['0 ?? 100',['0','100','null','false'],0,"Zero is not null or undefined, so it is preserved."],
    ['null ?? 100',['null','undefined','100','false'],2,"Null is nullish and triggers the fallback."],
    ['undefined ?? 100',['undefined','100','NaN','0'],1,"Undefined is nullish and triggers the fallback."]
];
let qIndex=0, qSelections=Array(questions.length).fill(null);
function renderQuiz() {
    const [expression, options, correct, explanation]=questions[qIndex],selection=qSelections[qIndex];
    setText("quiz-expression", expression.includes("console.log")?expression:"console.log("+expression+");");
    setText("quiz-number","Question "+(qIndex+1)+" / "+questions.length);
    $("quiz-progress").style.width=(100*(qIndex+1)/questions.length)+"%";
    const score=qSelections.filter((v,i)=>v===questions[i][2]).length;
    setText("quiz-score",score+" / "+questions.length+" correct");
    $("quiz-answers").replaceChildren(...options.map((answer,i)=>{
        const b=document.createElement("button");b.type="button";b.textContent=answer;
        b.setAttribute("aria-pressed",String(selection===i));
        if(selection!==null&&i===selection)b.classList.add(i===correct?"correct":"incorrect");
        b.onclick=()=>{qSelections[qIndex]=i;renderQuiz();$("quiz-answers").children[i].focus();};
        return b;
    }));
    const feedback=$("quiz-feedback");
    feedback.className="quiz-feedback"+(selection===null?"":selection===correct?" correct":" incorrect");
    feedback.textContent=selection===null?"Select your prediction.":selection===correct?"Correct ✓ "+explanation:"Not quite. Correct output: "+options[correct]+". "+explanation;
    $("quiz-prev").disabled=qIndex===0;$("quiz-next").disabled=qIndex===questions.length-1;
}
$("quiz-prev").onclick=()=>{if(qIndex>0)qIndex--;renderQuiz();};
$("quiz-next").onclick=()=>{if(qIndex<questions.length-1)qIndex++;renderQuiz();};
$("quiz-reset").onclick=()=>{qIndex=0;qSelections=Array(questions.length).fill(null);renderQuiz();};renderQuiz();

// Keep the relevant study navigation visible as the reader scrolls.
if ("IntersectionObserver" in window) {
    const navLinks=[...document.querySelectorAll(".nav-link")];
    const observer=new IntersectionObserver(entries=>{
        for(const entry of entries)if(entry.isIntersecting){
            navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));
        }
    },{rootMargin:"-10% 0px -70% 0px"});
    navLinks.forEach(link=>{const section=document.querySelector(link.getAttribute("href"));if(section)observer.observe(section);});
}
