"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const root=path.join(__dirname,"..");
const html=fs.readFileSync(path.join(root,"functions.html"),"utf8");
const source=fs.readFileSync(path.join(root,"assets/functions.js"),"utf8");
// Lightweight DOM adapter: test the real lab's event handlers without a browser.
// This does not test visual layout, CSS, or the browser's accessibility tree.
function setup(){
  const elements=new Map();
  function el(value=""){
    return {value,textContent:"",children:[],disabled:false,className:"",selectedOptions:[{textContent:""}],listeners:{},
      replaceChildren(...children){this.children=children;},
      addEventListener(type,fn){this.listeners[type]=fn;}
    };
  }
  for(const match of html.matchAll(/id="([^"]+)"/g)) elements.set(match[1],el());
  for(const match of html.matchAll(/<input[^>]*\bid="([^"]+)"[^>]*>/g)){
    const value=match[0].match(/\bvalue="([^"]*)"/);
    if(value)elements.get(match[1]).value=value[1];
  }
  for(const match of html.matchAll(/<select[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)){
    const options=[...match[2].matchAll(/<option([^>]*)>([^<]*)<\/option>/g)].map(o=>({value:o[1].match(/value="([^"]*)"/)?.[1]??o[2],textContent:o[2],selected:o[1].includes("selected")}));
    const selected=options.find(o=>o.selected)||options[0];const node=elements.get(match[1]);node.options=options;node.value=selected.value;node.selectedOptions=[selected];
  }
  const document={getElementById:id=>{assert.ok(elements.has(id),id);return elements.get(id);},createElement:()=>el()};
  vm.runInNewContext(source,{document});
  return {
    check:(id,expected)=>assert.equal(elements.get(id).textContent,String(expected),id),
    select(id,value){const node=elements.get(id);node.value=value;if(node.options)node.selectedOptions=[node.options.find(o=>o.value===value)];node.listeners.input();},
    click:id=>elements.get(id).listeners.click(),
    node:id=>elements.get(id)
  };
}
test("visual lab defaults, return values, arrow syntax, scope and rest",()=>{
 const lab=setup();
 lab.check("default-result",100);lab.select("qty","null");lab.check("default-result",0);
 lab.select("qty","undefined");lab.check("default-result",100);
 lab.select("return-mode","log");lab.check("return-value","undefined");lab.check("return-math","NaN");
 lab.select("arrow-mode","missing");lab.check("arrow-result","undefined");
 lab.select("scope-mode","outer");lab.check("scope-after",200);
 lab.check("rest-length",1);lab.select("rest-mode","spread");lab.check("rest-length",3);
 lab.select("rest-mode","empty");lab.check("rest-items","[]");
 lab.select("hoist-mode","const");lab.check("hoist-before","ReferenceError");
});
test("visual lab callbacks, closures, pure update and recursion",()=>{
 const lab=setup();
 lab.select("callback-mode","call");lab.click("callback-next");lab.click("callback-next");
 lab.check("callback-console","Hello\nStart\nTypeError: callback is not a function");
 lab.select("calc-op","missing");lab.check("calc-result","undefined");
 lab.check("mult-result",20);
 lab.click("cart-a");lab.click("cart-a");lab.click("cart-b");
 lab.check("cart-a-count",2);lab.check("cart-b-count",1);
 lab.click("cart-reset");lab.check("cart-a-count",0);lab.check("cart-b-count",0);
 lab.select("pure-mode","copy");lab.check("pure-equal",false);
 let clicks=0;while(!lab.node("factorial-next").disabled&&clicks++<10)lab.click("factorial-next");
 assert.equal(lab.node("factorial-trace").children.at(-1).textContent,"Result = 24");
 lab.select("rec-start","5");assert.match(lab.node("rec-result").textContent,/RangeError/);
 lab.select("rec-base","less");assert.match(lab.node("rec-result").textContent,/Stops/);
});
