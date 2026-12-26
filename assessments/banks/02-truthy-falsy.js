window.REVISION_BANKS = window.REVISION_BANKS || {};
window.REVISION_BANKS["02"] = {
  questions: [
    ["02-01","Truthiness","Output",'console.log(Boolean(false));',['true','false','0','"false"'],1,"Boolean false is falsy."],
    ["02-02","Truthiness","Output",'console.log(Boolean("false"));',['true','false','NaN','"false"'],0,"The text inside a non-empty string does not determine truthiness."],
    ["02-03","Truthiness","Output",'console.log(Boolean(0), Boolean("0"));',['false, false','true, true','false, true','true, false'],2,"Numeric zero is falsy, but the non-empty string \"0\" is truthy."],
    ["02-04","Truthiness","Output",'console.log(Boolean(""), Boolean(" "));',['false, false','true, true','true, false','false, true'],3,"The first string is empty; the second contains a space and is therefore truthy."],
    ["02-05","Truthiness","Output",'console.log(Boolean(-10));',['true','false','-10','NaN'],0,"All nonzero ordinary numbers except NaN are truthy."],
    ["02-06","Truthiness","Output",'console.log(Boolean([]), Boolean({}));',['false, false','true, true','false, true','true, false'],1,"Arrays and objects are truthy even when empty."],
    ["02-07","Truthiness","Output",'console.log(Boolean(NaN));',['true','false','NaN','undefined'],1,"NaN is falsy, even though typeof NaN is number."],
    ["02-08","Truthiness","Output",'let username = "";\nif (username) console.log("Welcome");\nelse console.log("Name required");',['"Welcome"','"Name required"','undefined','Error'],1,"An empty string is falsy, so the else block runs."],
    ["02-09","Truthiness","Output",'let username="false";\nif (username) console.log("Welcome");\nelse console.log("Name required");',['"Name required"','false','"Welcome"','Error'],2,"The string \"false\" is not empty, so the if block runs."],
    ["02-10","NOT & double NOT","Output",'console.log(!0, !!0);',['false, true','true, false','0, 0','true, true'],1,"Zero is falsy: one NOT reverses false to true, two NOTs give false."],
    ["02-11","NOT & double NOT","Output",'console.log(!"false", !!"false");',['true, false','false, false','false, true','true, true'],2,"The original string is truthy, so NOT gives false; double NOT gives true."],
    ["02-12","NOT & double NOT","Output",'console.log(!undefined, !!NaN);',['true, true','false, false','false, true','true, false'],3,"Both undefined and NaN are falsy. One NOT gives true, double NOT gives false."],
    ["02-13","NOT & double NOT","Debug",'Which expression checks whether username is falsy?',['username = false','username != false','!username','username !== false'],2,"Logical NOT tests truthiness and reverses it. Inequality and assignment are different operations."],
    ["02-14","NOT & double NOT","Debug",'let username = "0";\nWhy is username != false an unreliable name check?',['It always throws','Loose comparison can coerce "0" to zero','It converts false to "false" every time','It changes username'],1,"The string \"0\" is truthy, but loose equality can equate it to false after numeric coercion."],
    ["02-15","AND / OR conditions","Output",'console.log(true && false);',['true','false','0','undefined'],1,"Both conditions must be truthy for a truthy AND result."],
    ["02-16","AND / OR conditions","Output",'console.log(false || true);',['false','true','0','undefined'],1,"OR finds the first truthy operand, even if the first is false."],
    ["02-17","AND / OR conditions","Debug",'Which condition grants a 15% discount only to members with cart totals of at least £100?',['isMember || cartTotal >= 100','isMember && cartTotal > 100','isMember && cartTotal >= 100','!isMember && cartTotal >= 100'],2,"Both must be satisfied, and >= includes exactly £100."],
    ["02-18","AND / OR conditions","Output",'let isMember=false, cartTotal=120;\nif (isMember || cartTotal>=100) console.log("Eligible");\nelse console.log("No discount");',['"Eligible"','"No discount"','false','Error'],0,"OR needs only one truthy condition. This code would grant a discount to a non-member with a large cart."],
    ["02-19","Short-circuiting","Output",'console.log(0 || 100);',['0','false','100','true'],2,"OR skips the falsy zero and returns the second operand, 100."],
    ["02-20","Short-circuiting","Output",'console.log("Hello" || "World");',['"World"','true','"Hello"','"HelloWorld"'],2,"The first string is truthy, so the right operand is not evaluated."],
    ["02-21","Short-circuiting","Output",'console.log(false && 50);',['0','50','true','false'],3,"AND returns the first falsy original value, the Boolean false, not numeric zero."],
    ["02-22","Short-circuiting","Output",'console.log(true && 50);',['50','true','false','0'],0,"The first operand is truthy, so AND evaluates and returns 50."],
    ["02-23","Short-circuiting","Output",'console.log("" || "Guest");',['""','false','"Guest"','true'],2,"The empty string is falsy, so OR returns the fallback string."],
    ["02-24","Short-circuiting","Output",'console.log(10 && 20);',['true','10','20','false'],2,"The left number is truthy, and the right value is returned unchanged."],
    ["02-25","Short-circuiting","Output",'console.log(false || "");',['false','""','0','undefined'],1,"Both are falsy; OR returns the last operand, which is an empty string."],
    ["02-26","Short-circuiting","Output",'let count = 0;\nfalse && ++count;\nconsole.log(count);',['1','NaN','0','Error'],2,"The right expression is skipped because the left operand is falsy."],
    ["02-27","Short-circuiting","Output",'let count = 0;\ntrue || ++count;\nconsole.log(count);',['0','1','true','Error'],0,"OR stops at the truthy left operand. The increment never happens."],
    ["02-28","Nullish fallback","Output",'console.log(0 ?? 100);',['100','0','null','false'],1,"Zero is not null or undefined, so the original zero is preserved."],
    ["02-29","Nullish fallback","Output",'console.log(null ?? 100);',['null','undefined','100','false'],2,"Null triggers the fallback."],
    ["02-30","Nullish fallback","Output",'console.log(undefined ?? 100);',['undefined','0','null','100'],3,"Undefined triggers the fallback."],
    ["02-31","Nullish fallback","Output",'console.log(false ?? true, "" ?? "Guest");',['true, "Guest"','false, ""','false, "Guest"','true, ""'],1,"False and the empty string are not nullish; ?? preserves both."],
    ["02-32","Nullish fallback","Output",'console.log(NaN ?? 50);',['50','false','NaN','undefined'],2,"NaN is falsy but not nullish. ?? does not validate a number."],
    ["02-33","Nullish fallback","Debug",'A stock value of 0 means out of stock. Which expression preserves zero but shows "Unknown" if missing?',['stock || "Unknown"','stock ?? "Unknown"','!stock || "Unknown"','Boolean(stock)'],1,"Nullish coalescing preserves valid zero while replacing null and undefined."],
    ["02-34","Code quality","Debug",'A name must contain at least one non-space character. Which condition rejects whitespace-only strings?',['!username','username == false','!username.trim()','username !== ""'],2,"trim() removes surrounding whitespace, so a whitespace-only name becomes an empty string."]
  ],
  coding: [
    {
      id:"02-code-01",skill:"NOT & double NOT",title:"Validate a registration form",
      instructions:'Define welcome(username). Input is a string. If it is empty or only whitespace, return "Name is required". Otherwise return "Welcome, " followed by the trimmed name.',
      functionName:"welcome",starter:"function welcome(username) {\n  // Use ! and trim()\n\n}",
      tests:[{args:[""],expected:"Name is required"},{args:["  "],expected:"Name is required"},{args:["Supreet"],expected:"Welcome, Supreet"},{args:["  Sam  "],expected:"Welcome, Sam"},{args:["0"],expected:"Welcome, 0"}],
      solution:'function welcome(username) {\n  const name = username.trim();\n  if (!name) return "Name is required";\n  return "Welcome, " + name;\n}',
      explanation:"After trim(), !name catches empty and whitespace-only strings but preserves nonempty text such as 0."
    },
    {
      id:"02-code-02",skill:"AND / OR conditions",title:"Member-only discount",
      instructions:"Define memberTotal(isMember, cartTotal). isMember is a Boolean. Return the numeric total after a 15% discount only when the customer is a member and has spent at least £100.",
      functionName:"memberTotal",starter:"function memberTotal(isMember, cartTotal) {\n  // Check both conditions with &&\n\n}",
      tests:[{args:[true,120],expected:102},{args:[false,120],expected:120},{args:[true,80],expected:80},{args:[false,80],expected:80},{args:[true,100],expected:85}],
      solution:"function memberTotal(isMember, cartTotal) {\n  if (isMember && cartTotal >= 100) {\n    return cartTotal - (cartTotal * 15) / 100;\n  }\n  return cartTotal;\n}",
      explanation:"AND requires both conditions; >= includes a cart value of exactly £100."
    },
    {
      id:"02-code-03",skill:"Nullish fallback",title:"Display product data correctly",
      instructions:'Define displayProduct(image, stock). Return an object with displayImage and displayStock. If image is empty, use "placeholder.jpg"; if stock is null or undefined, show "Unknown". Preserve zero stock.',
      functionName:"displayProduct",starter:"function displayProduct(image, stock) {\n  // Return an object using || and ??\n\n}",
      tests:[{args:["",0],expected:{displayImage:"placeholder.jpg",displayStock:0}},{args:["phone.jpg",null],expected:{displayImage:"phone.jpg",displayStock:"Unknown"}},{args:["",undefined],expected:{displayImage:"placeholder.jpg",displayStock:"Unknown"}},{args:["tablet.jpg",5],expected:{displayImage:"tablet.jpg",displayStock:5}}],
      solution:'function displayProduct(image, stock) {\n  return {\n    displayImage: image || "placeholder.jpg",\n    displayStock: stock ?? "Unknown"\n  };\n}',
      explanation:"OR replaces an empty filename; ?? replaces only missing stock and preserves zero."
    }
  ]
};
