"use strict";
(() => {
 const $=id=>document.getElementById(id);
 const put=(id,value)=>{$(id).textContent=String(value);};
 const show=v=>v===undefined?"undefined":typeof v==="number"&&(!Number.isFinite(v))?String(v):JSON.stringify(v);
 const number=id=>Number($(id).value);
 const bind=(ids,fn)=>{ids.forEach(id=>$(id).addEventListener("input",fn));fn();};
 const click=(id,fn)=>$(id).addEventListener("click",fn);
 const boxes=(id,values)=>{$(id).replaceChildren(...values.map(v=>{const span=document.createElement("span");span.className="fn-token";span.textContent=v;return span;}));};
 const trace=(id,steps,max)=>{$(id).replaceChildren(...steps.slice(0,max+1).map(s=>{const div=document.createElement("div");div.className="fn-step";div.textContent=s;return div;}));};
 function calculateTotal(price,quantity=1){return price*quantity;}
 bind(["price","qty"],()=>{
   const price=number("price"),mode=$("qty").value;
   const arg={missing:undefined,undefined:undefined,null:null,zero:0,three:3,string:"2",empty:"",false:false}[mode];
   const qty=arg===undefined?1:arg;
   put("default-call",`calculateTotal(${price}${mode==="missing"?"":", "+show(arg)})`);
   put("param-price",price);put("param-qty",show(qty));
   put("default-result",show(mode==="missing"?calculateTotal(price):calculateTotal(price,arg)));
   put("default-tip",arg===undefined?"Missing and explicit undefined activate the default of 1.":"The supplied value stays in the parameter. Multiplication then coerces it to a number; null, false and empty string become zero.");
 });
 bind(["return-mode"],()=>{
   const mode=$("return-mode").value,prints=mode!=="return",returns=mode!=="log",price=returns?100:undefined;
   put("return-code",`function getPrice() {\n    ${prints?"console.log(100);":""}${prints&&returns?"\n    ":""}${returns?"return 100;":""}\n}\nconst price = getPrice();`);
   put("return-console",prints?"100":"No output");put("return-value",show(price));put("return-math",show(price+5));
 });
 bind(["arrow-mode"],()=>{
   const mode=$("arrow-mode").value;
   const functions={implicit:(a,b)=>a*b,missing:(a,b)=>{a*b;},explicit:(a,b)=>{return a*b;}};
   const code={implicit:"(a,b) => a*b",missing:"(a,b) => { a*b; }",explicit:"(a,b) => { return a*b; }"};
   put("arrow-code","const multiply = "+code[mode]+";");put("arrow-result",show(functions[mode](5,2)));
 });
 bind(["scope-mode"],()=>{
   const local=$("scope-mode").value==="local";let price=100;
   function shadow(){let price=200;return price;}
   function update(){price=200;return price;}
   put("scope-code",`let price = 100;\nfunction updatePrice() {\n    ${local?"let ":""}price = 200;\n    return price;\n}\nupdatePrice();\nconsole.log(price);`);
   if(local)shadow();else update();
   put("scope-after",price);put("scope-inner-label",local?"Separate local price":"Existing outer price");
   put("scope-tip",local?"let creates a new local variable; the outer price remains 100.":"Assignment finds and updates the existing outer binding.");
 });
 bind(["rest-mode"],()=>{
   const prices=[100,200,300],mode=$("rest-mode").value;
   function checkout(...items){return items;}
   const args=mode==="normal"?[prices]:mode==="spread"?prices:mode==="mixed"?[prices,50]:[];
   const items=checkout(...args);
   boxes("rest-args",args.length?args.map(show):["No arguments"]);
   put("rest-items",show(items));put("rest-length",items.length);put("rest-first",show(items[0]));
 });
 bind(["hoist-mode"],()=>{
   const mode=$("hoist-mode").value;
   const declaration=mode==="declaration"?"function calculate() { return 100; }":`${mode} calculate = () => 100;`;
   put("hoist-code",`console.log(typeof calculate);\n${declaration}\n// Separate check after initialization:\nconsole.log(typeof calculate);`);
   put("hoist-before",mode==="declaration"?'"function"':mode==="var"?'"undefined"':"ReferenceError");
   put("hoist-tip",mode==="declaration"?"Function declarations are available before their declaration line.":mode==="var"?"var is initialized to undefined before the assignment runs.":"The binding exists but is uninitialized in the TDZ; even typeof throws before initialization.");
 });
 let callbackStep=0;
 function renderCallback(){
   const ref=$("callback-mode").value==="ref";
   const steps=ref?["Pass greet as a function reference","process prints Start","callback() executes greet: Hello","process prints End"]:["greet() runs immediately: Hello","process(undefined) prints Start","callback() throws TypeError; End is unreachable"];
   const logs=ref?["","Start","Start\nHello","Start\nHello\nEnd"]:["Hello","Hello\nStart","Hello\nStart\nTypeError: callback is not a function"];
   trace("callback-trace",steps,callbackStep);put("callback-console",logs[callbackStep]||"No output yet");$("callback-next").disabled=callbackStep===steps.length-1;
 }
 bind(["callback-mode"],()=>{callbackStep=0;renderCallback();});
 click("callback-next",()=>{callbackStep++;renderCallback();});click("callback-reset",()=>{callbackStep=0;renderCallback();});
 bind(["calc-a","calc-b","calc-op"],()=>{
   const a=number("calc-a"),b=number("calc-b"),mode=$("calc-op").value;
   const operations={add:(a,b)=>a+b,sub:(a,b)=>a-b,mul:(a,b)=>a*b,div:(a,b)=>a/b,missing:(a,b)=>{a*b;}};
   function calculate(a,b,op){return op(a,b);}
   put("calc-call",`calculate(${a}, ${b}, ${$("calc-op").selectedOptions[0].textContent})`);
   put("calc-result",show(calculate(a,b,operations[mode])));
 });
 bind(["mult-num","mult-total"],()=>{
   const num=number("mult-num"),total=number("mult-total");
   function createMultiplier(num){return total=>total*num;}
   put("mult-num-value",num);put("mult-total-value",total);put("mult-create",`createMultiplier(${num}) → total => total * ${num}`);put("mult-memory",num);put("mult-arg",total);put("mult-call",`createMultiplier(${num})(${total})`);put("mult-result",createMultiplier(num)(total));
 });
 function createCart(){let count=0;return ()=>++count;}
 let cartA=createCart(),cartB=createCart();
 click("cart-a",()=>put("cart-a-count",cartA()));click("cart-b",()=>put("cart-b-count",cartB()));
 click("cart-reset",()=>{cartA=createCart();cartB=createCart();put("cart-a-count",0);put("cart-b-count",0);});
 bind(["pure-mode"],()=>{
   const cart=["iPhone","iPad"],copy=$("pure-mode").value==="copy";
   function addProduct(products,product){if(copy)return [...products,product];products.push(product);return products;}
   const updated=addProduct(cart,"MacBook");
   put("pure-code",`function addProduct(products, product) {\n    ${copy?"return [...products, product];":"products.push(product);\n    return products;"}\n}\nconst newCart = addProduct(cart, "MacBook");`);
   put("pure-cart",show(cart));put("pure-new",show(updated));put("pure-equal",cart===updated);
   put("pure-tip",copy?"Separate outer array; input remains unchanged. Spread is shallow.":"Both variables refer to the same array. push mutates the input, making this impure.");
 });
 let factorialStep=0;
 function factorial(n){return n===0?1:n*factorial(n-1);}
 function renderFactorial(){
   const n=number("factorial-n"),steps=[],factors=[];
   for(let i=n;i>=0;i--){steps.push([...factors,`factorial(${i})`].join(" × "));if(i>0)factors.push(i);}
   steps.push([...factors,1].join(" × "));steps.push("Result = "+factorial(n));
   put("factorial-n-value",n);trace("factorial-trace",steps,factorialStep);$("factorial-next").disabled=factorialStep===steps.length-1;
 }
 bind(["factorial-n"],()=>{factorialStep=0;renderFactorial();});
 click("factorial-next",()=>{factorialStep++;renderFactorial();});click("factorial-reset",()=>{factorialStep=0;renderFactorial();});
 bind(["rec-start","rec-base"],()=>{
   const n=number("rec-start"),less=$("rec-base").value==="less",sequence=[];let current=n,stopped=false;
   // Bounded simulation: deliberately do not execute unsafe recursion.
   for(let i=0;i<7;i++){if(less?current<=0:current===0){stopped=true;break;}sequence.push(current);current-=2;}
   put("rec-code",`function countdown(n) {\n    if (n ${less?"<=":"==="} 0) return;\n    console.log(n);\n    countdown(n - 2);\n}\ncountdown(${n});`);
   boxes("rec-sequence",[...sequence.map(String),stopped?"STOP":"…"]);
   put("rec-result",stopped?"Stops before printing "+current+".":"Skips zero and never reaches the base case; eventually RangeError: Maximum call stack size exceeded.");
 });
})();
