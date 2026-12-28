"use strict";
const $=id=>document.getElementById(id);
const set=(id,value)=>{$(id).textContent=String(value);};
const show=v=>v===undefined?"undefined":typeof v==="number"&&!Number.isFinite(v)?String(v):JSON.stringify(v);
const listen=(ids,fn)=>ids.forEach(id=>$(id).addEventListener("input",fn));
const products0=["iPhone","Samsung","iPad"];
function cells(id,arr,style=()=>"",negative=false){
 const parent=typeof id==="string"?$(id):id;
 parent.replaceChildren();
 if(!arr.length){const p=document.createElement("div");p.className="empty-note";p.textContent="Empty array []";parent.append(p);return;}
 arr.forEach((v,i)=>{
  const item=document.createElement("div");item.className="array-cell "+style(i,v);
  const ix=document.createElement("div");ix.className="cell-index";ix.textContent=negative?i+" / "+(i-arr.length):i;
  const value=document.createElement("div");value.className="cell-value";value.textContent=show(v);
  item.append(ix,value);parent.append(item);
 });
}
const initial=[10,20,30,40,50];
function indexLab(){const i=Number($("array-index").value),physical=i<0?initial.length+i:i;cells("index-cells",initial,j=>j===physical?"highlight":"",true);set("array-index-value",i);set("bracket-label","numbers["+i+"]");set("bracket-result",show(initial[i]));set("at-label","numbers.at("+i+")");set("at-result",show(initial.at(i)));}
listen(["array-index"],indexLab);indexLab();
function typeLab(){const values={array:["iPhone","iPad"],object:{name:"iPhone"},string:"iPhone",number:100,null:null,empty:[]};const v=values[$("type-value").value];set("type-result",typeof v);set("is-array-result",Array.isArray(v));}listen(["type-value"],typeLab);typeLab();

let mutation=[...products0],mutReturn="—",mutCode="const products = "+show(mutation)+";";
function mutationRender(){cells("mutation-cells",mutation);set("mutation-code",mutCode);set("mutation-length",mutation.length);set("mutation-return",mutReturn);$("replace-index").max=Math.max(0,mutation.length-1);}
document.querySelectorAll("[data-operation]").forEach(b=>b.onclick=()=>{
 const op=b.dataset.operation,v=$("mutation-item").value;
 if(op==="reset"){mutation=[...products0];mutReturn="—";mutCode="Array reset.";}
 else if((op==="push"||op==="unshift")&&mutation.length>=12){mutCode="Reset or remove an item before adding more.";}
 else if(op==="replace"){const i=Number($("replace-index").value);if(!Number.isInteger(i)||i<0||i>=mutation.length){mutCode="Choose an existing index.";mutReturn="—";}else{mutation[i]=v;mutReturn=show(v);mutCode="products["+i+"] = "+show(v);}}
 else {const arg=op==="push"||op==="unshift";mutReturn=show(arg?mutation[op](v):mutation[op]());mutCode="products."+op+"("+(arg?show(v):"")+")";}
 mutationRender();
});mutationRender();
function sliceLab(){
 const start=Number($("slice-start").value),second=Number($("slice-end").value),raw=$("splice-item").value;
 const norm=start<0?Math.max(0,initial.length+start):Math.min(start,initial.length);
 cells("slice-cells",initial,i=>i>=norm&&i<Math.min(initial.length,norm+second)?"remove":"",true);
 set("slice-start-label",start);set("slice-end-label",second);
 const splice=[...initial],insert=raw.trim()!==""&&Number.isFinite(Number(raw))?[Number(raw)]:[];
 const removed=splice.splice(start,second,...insert);
 set("slice-code","numbers.slice("+start+", "+second+")");set("splice-code","numbers.splice("+start+", "+second+(insert.length?", "+insert[0]:"")+")");
 set("slice-result",show(initial.slice(start,second)));set("slice-original",show(initial));set("splice-return",show(removed));set("splice-modified",show(splice));
}listen(["slice-start","slice-end","splice-item"],sliceLab);sliceLab();
const fruit=["Apple","Mango","Apple","Orange","Apple"];
function searchLab(){const query=$("search-value").value,i=fruit.indexOf(query);cells("search-cells",fruit,(j,v)=>v===query?"highlight":"");set("first-index",i);set("last-index",fruit.lastIndexOf(query));set("includes-result",fruit.includes(query));set("incorrect-search",Boolean(i));set("correct-search",i!==-1);}
listen(["search-value"],searchLab);searchLab();
let cart=["iPhone","iPad"];
function cartRender(msg){cells("cart-cells",cart);set("cart-message",msg);}
$("cart-add").onclick=()=>{const p=$("cart-product").value;if(cart.includes(p))cartRender("Product already in cart");else{cart.push(p);cartRender("Product added");}};
$("cart-remove").onclick=()=>{const i=cart.indexOf($("cart-product").value);if(i!==-1){cart.splice(i,1);cartRender("Product removed");}else cartRender("Product not found");};$("cart-reset").onclick=()=>{cart=["iPhone","iPad"];cartRender("Cart reset");};cartRender("Use includes() to prevent duplicates.");

function combineLab(){const a=[10,20],b=[30,40],mode=$("combine-mode").value;const result=mode==="concat"?a.concat(b,50):mode==="spread"?[...a,...b,50]:[a,b];cells("combine-cells",result,i=>mode==="nested"?(i===0?"copy":"highlight"):i<2?"copy":i<4?"highlight":"");set("combine-length",result.length);}
listen(["combine-mode"],combineLab);combineLab();
const startingCategories=()=>[["iPhone","Samsung"],["iPad","Surface"],["AirPods","Charger"]];
let categories=startingCategories();
function categoryRender(resetSelect=false){
 const outer=Number($("category-index").value),prev=resetSelect?0:Number($("item-index").value||0),selected=Math.min(prev,categories[outer].length-1);
 $("item-index").replaceChildren(...categories[outer].map((_,i)=>new Option(String(i),String(i))));$("item-index").value=String(selected);
 const target=$("category-cells");target.replaceChildren();
 categories.forEach((arr,i)=>{const g=document.createElement("div");g.className="nested-group"+(i===outer?" selected":"");const name=document.createElement("strong");name.textContent="Category "+i;const wrap=document.createElement("div");wrap.className="array-cells";cells(wrap,arr,j=>i===outer&&j===selected?"highlight":"");g.append(name,wrap);target.append(g);});
 set("category-expression","categories["+outer+"]["+selected+"]");set("category-result",show(categories[outer][selected]));set("category-lengths","Inner length: "+categories[outer].length+" · Outer length: "+categories.length);
}
$("category-index").oninput=()=>categoryRender(true);$("item-index").oninput=()=>categoryRender();$("category-add").onclick=()=>{const c=categories[Number($("category-index").value)];if(c.length<8)c.push("MacBook");categoryRender();};$("category-reset").onclick=()=>{categories=startingCategories();categoryRender(true);};categoryRender(true);

let a,b;
function copyReset(){
 a=[[10,20],[30,40]];
 const mode=$("copy-mode").value;
 b=mode==="ref"?a:mode==="spread"?[...a]:mode==="slice"?a.slice():structuredClone(a);
 copyRender();
}
function element(tag,cls,content){const el=document.createElement(tag);el.className=cls;el.textContent=content;return el;}
function copyRender(){
 const diagram=$("memory-diagram"),mode=$("copy-mode").value,same=a===b,inner=a[0]===b[0];diagram.replaceChildren();
 const labelRow=element("div","memory-labels","");labelRow.append(element("div","","a"),element("div","","b"));diagram.append(labelRow,element("div","memory-arrow",same?"↘   ↙":"↓        ↓"));
 if(same)diagram.append(element("div","memory-shared","Shared outer array: "+show(a)));
 else{const row=element("div","memory-boxes","");for(const [name,arr] of [["Original a",a],["Copy b",b]]){const box=element("div","",name);box.append(element("strong","",show(arr)));row.append(box);}diagram.append(row);}
 if(inner&&!same){diagram.append(element("div","memory-arrow","↘   ↙"),element("div","memory-shared","Shared first inner array: "+show(a[0])));}
 set("outer-equality",same);set("inner-equality",inner);set("copy-explanation",mode==="ref"?"Both variables refer to the same outer array.":mode==="deep"?"The outer and nested arrays are independent.":"Separate outer arrays still share the inner arrays. Mutating an inner array affects both.");
 diagram.setAttribute("aria-label","Outer equality "+same+", first inner equality "+inner+". a "+show(a)+", b "+show(b));
}
$("copy-mode").oninput=copyReset;$("copy-inner").onclick=()=>{if(b[0].length<8)b[0].push(50);copyRender();};$("copy-outer").onclick=()=>{if(b.length<6)b.push([60]);copyRender();};$("copy-reset").onclick=copyReset;copyReset();

function destructureLab(){
 const prices=[100,200,300,400,500],mode=$("destructure-mode").value;
 const values=mode==="normal"?{a:prices[0],b:prices[1]}:mode==="skip"?{a:prices[0],b:prices[2]}:mode==="rest"?{a:prices[0],b:prices.slice(1)}:{a:prices[0],c:prices[2],b:prices.slice(3)};
 cells("destructure-cells",prices,i=>(mode==="normal"?i<2:mode==="skip"?i===0||i===2:mode==="mixed"?i!==1:true)?"highlight":"");
 const dest=$("destructure-result");dest.replaceChildren();Object.entries(values).forEach(([k,v])=>{const tile=element("div","result","");tile.append(element("small","",k),element("strong","",show(v)));dest.append(tile);});
}listen(["destructure-mode"],destructureLab);destructureLab();
function tagArray(){return $("tag-string").value.split($("tag-separator").value);}
function tagRender(){$("tag-update").disabled=$("tag-separator").value==="";const list=tagArray();cells("tag-cells",list.slice(0,20));set("tag-result",show(list.join($("tag-separator").value))+(list.length>20?" (preview limited to 20 elements)":""));}
listen(["tag-string","tag-separator"],tagRender);
$("tag-update").onclick=()=>{const sep=$("tag-separator").value;const list=$("tag-string").value===""?[]:tagArray();if(!list.includes("Sale"))list.push("Sale");const i=list.indexOf("Mobile");if(i!==-1)list.splice(i,1);$("tag-string").value=list.join(sep);tagRender();};$("tag-reset").onclick=()=>{$("tag-string").value="Apple,Mobile,Refurbished";$("tag-separator").value=",";tagRender();};tagRender();
function sorting(){
 const raw=$("sort-input").value.trim();const parts=raw?raw.split(",").map(x=>x.trim()):[];
 if(parts.length>15||parts.some(v=>v===""||!Number.isFinite(Number(v)))){cells("sort-original",[]);set("sort-after","Invalid input");set("sort-result","Enter up to 15 numbers");set("sort-same","");return;}
 const original=parts.map(Number),mode=$("sort-mode").value,copy=$("sort-copy").checked;
 cells("sort-original",original);
 const target=copy?[...original]:original;
 const result=mode==="default"?target.sort():mode==="asc"?target.sort((a,b)=>a-b):mode==="desc"?target.sort((a,b)=>b-a):target.reverse();
 set("sort-after",show(original));set("sort-result",show(result));set("sort-same","original === result → "+(original===result));
}listen(["sort-input","sort-mode","sort-copy"],sorting);sorting();
function fillLab(){
 const start=Number($("fill-start").value),end=Number($("fill-end").value),val=Number($("fill-value").value);
 const a=[...initial],normalize=i=>i<0?Math.max(0,a.length+i):Math.min(i,a.length);
 a.fill(val,start,end);cells("fill-cells",a,i=>i>=normalize(start)&&i<normalize(end)?"highlight":"",true);set("fill-start-label",start);set("fill-end-label",end);set("fill-result",show(a));
}listen(["fill-start","fill-end","fill-value"],fillLab);fillLab();
function fromLab(){
 const string=$("from-mode").value==="string";$("from-string-wrap").hidden=!string;$("from-length-wrap").hidden=string;
 const n=Math.max(0,Math.min(12,Math.trunc(Number($("from-length").value)||0))),text=$("from-string").value;
 let items=string?Array.from(text):Array.from({length:n});
 if(!string&&$("from-fill").checked)items.fill(0);
 set("from-code",string?"Array.from("+show(text)+")":"Array.from({ length: "+n+" })"+($("from-fill").checked?".fill(0)":""));cells("from-cells",items.slice(0,20));set("from-result",items.length);
}listen(["from-mode","from-string","from-length","from-fill"],fromLab);fromLab();
