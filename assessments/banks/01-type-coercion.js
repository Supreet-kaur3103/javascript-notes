// Each item: id, skill, format, prompt, options, index of correct option, explanation.
// Exact outputs are strings for presentation (use quotes to identify string values).
window.REVISION_BANKS = window.REVISION_BANKS || {};
window.REVISION_BANKS["01"] = {
  questions: [
    ["01-01","Coercion","Output",'console.log("10" + 5 + 2);',['"1052"','"152"','17','"107"'],0,"+ is evaluated left to right. Once the left result is a string, the next + concatenates."],
    ["01-02","Coercion","Output",'console.log(10 + 5 + "2");',['17','"1052"','"152"','"102"'],2,"10 + 5 is numeric addition (15), then + with a string produces the string 152."],
    ["01-03","Coercion","Output",'console.log("10" - 5 + 2);',['"7"','7','"1052"','3'],1,"Subtraction converts the string to a number, then addition is numeric."],
    ["01-04","Coercion","Output",'console.log(true + true);',['true','false','1','2'],3,"In numeric arithmetic, true converts to 1; 1 + 1 produces 2."],
    ["01-05","Coercion","Output",'console.log(10 + false);',['10','0','false','NaN'],0,"false converts to numeric zero. The result is 10, a number."],
    ["01-06","Coercion","Output",'console.log("5" + true);',['6','"6"','"5true"','NaN'],2,"A primitive string triggers concatenation; true is converted to the string true."],
    ["01-07","Coercion","Output",'console.log("12" / "3");',['"4"','4','NaN','"123"'],1,"Division converts both strings to numbers."],
    ["01-08","Coercion","Output",'console.log(null + 5);',['null','NaN','5','"null5"'],2,"During numeric addition, null becomes zero."],
    ["01-09","Coercion","Output",'console.log(undefined + 5);',['5','undefined','NaN','"undefined5"'],2,"Numeric conversion of undefined produces NaN."],
    ["01-10","Explicit conversion","Output",'console.log(Number("50px"));',['50','NaN','undefined','"50"'],1,"Number() requires the entire value to represent a valid number; px prevents conversion."],
    ["01-11","Explicit conversion","Output",'console.log(parseInt("50.99px", 10));',['50.99','"50"','NaN','50'],3,"parseInt reads an integer prefix and stops at the decimal point."],
    ["01-12","Explicit conversion","Output",'console.log(parseFloat("50.99px"));',['50','50.99','NaN','"50.99"'],1,"parseFloat reads the initial numeric prefix, including its decimal part."],
    ["01-13","Explicit conversion","Output",'console.log(parseInt("£50", 10));',['50','NaN','0','"50"'],1,"Parsing cannot skip the leading currency symbol."],
    ["01-14","Explicit conversion","Output",'console.log(Number(""));',['NaN','undefined','0','""'],2,"An empty string converts to zero, not NaN."],
    ["01-15","Explicit conversion","Output",'console.log(Number(" "));',['0','NaN','" "','undefined'],0,"Number() treats whitespace-only strings as zero; validate empty forms first."],
    ["01-16","Explicit conversion","Output",'console.log(Number(null));',['null','0','NaN','undefined'],1,"Explicit numeric conversion of null returns zero."],
    ["01-17","Explicit conversion","Output",'console.log(Number(undefined));',['0','undefined','"undefined"','NaN'],3,"Undefined cannot convert into a valid numeric value."],
    ["01-18","NaN & types","Output",'console.log(typeof NaN);',['"NaN"','"undefined"','"number"','NaN'],2,"NaN is a special numeric value, not a separate data type."],
    ["01-19","NaN & types","Output",'let price;\nlet total = price * 5;\nconsole.log(total, typeof total);',['undefined, "undefined"','NaN, "number"','0, "number"','NaN, "NaN"'],1,"price is undefined; numeric coercion yields NaN, whose type is number."],
    ["01-20","NaN & types","Output",'console.log(Number.isNaN("NaN"));',['true','false','NaN','"boolean"'],1,"Number.isNaN checks whether the value itself is NaN, without converting the string."],
    ["01-21","NaN & types","Output",'console.log(Number.isNaN(Number("apple")));',['false','true','"apple"','undefined'],1,"Number(\"apple\") gives NaN, so Number.isNaN returns true."],
    ["01-22","Equality","Output",'console.log(5 == "5", 5 === "5");',['true, true','false, false','false, true','true, false'],3,"Loose equality can convert types; strict equality requires the same type."],
    ["01-23","Equality","Output",'console.log(true == 1, false === 0);',['true, false','true, true','false, false','false, true'],0,"Loose comparison can coerce true to 1, while strict equality does not coerce false into zero."],
    ["01-24","Equality","Output",'console.log(null == undefined, null === undefined);',['true, true','false, true','true, false','false, false'],2,"Loose equality has a null/undefined special case; strict equality distinguishes them."],
    ["01-25","Equality","Output",'console.log(NaN === NaN);',['true','false','NaN','Error'],1,"NaN is not strictly equal to itself. Use Number.isNaN to check it."],
    ["01-26","Equality","Output",'console.log("" == 0);',['true','false','""','0'],0,"Loose comparison converts the empty string into numeric zero."],
    ["01-27","Conditionals","Output",'let qty=12, discount=0;\nif (qty >= 5) discount=10;\nelse if (qty >= 10) discount=20;\nconsole.log(discount);',['20','10','30','0'],1,"The first true condition wins. The else-if branch is skipped."],
    ["01-28","Conditionals","Output",'let qty=12, discount=0;\nif (qty >= 5) discount=10;\nif (qty >= 10) discount=20;\nconsole.log(discount);',['10','30','0','20'],3,"Each independent if is checked. The second assignment overwrites 10 with 20."],
    ["01-29","Conditionals","Debug",'Buy 5–9 items for 10% off. Which condition includes exactly 5?',['qty > 5','qty >= 5','qty === "5"','qty < 5'],1,"Greater than or equal to includes the boundary. In a tiered chain, check >= 10 first."],
    ["01-30","Conditionals","Debug",'Which is valid JavaScript syntax?',['elseif (qty > 5) {}','else if qty > 5 {}','else if (qty > 5 {}','else if (qty > 5) {}'],3,"An else-if clause follows an if block and needs a space, matching parentheses and braces."],
    ["01-31","Checkout","Debug",'let price="250", delivery="10", discount="20";\nWhich calculation gives the intended numeric total 240?',['price + delivery - discount','Number(price + delivery) - Number(discount)','Number(price) + Number(delivery) - Number(discount)','price + Number(delivery) - discount'],2,"Convert each numeric input separately before combining it."],
    ["01-32","Checkout","Debug",'let quantity="5";\nlet qty=Number(quantity);\nWhich condition tests exactly five items?',['qty === 5','qty === quantity','qty === "5"','qty = 5'],0,"Compare the converted number to a numeric threshold. A single = assigns instead of comparing."],
    ["01-33","Code quality","Debug",'let cartTotal=102;\nWhich statement prints the stored number 102?',['console.log("cartTotal");','console.log("102");','console.log(cartTotal);','console.log(typeof cartTotal);'],2,"Without quotes JavaScript resolves the variable. With quotes, it prints literal text (even \"102\" prints a string)."],
    ["01-34","Code quality","Debug",'let price="100", qty=3;\nWhich line uses the variables and properly declares a total?',['total = 100 * 3;','const total = price * qty;','const total = "price * qty";','totalCost = price * 3;'],1,"Declare the variable and calculate from both inputs rather than hardcoding or quoting the expression."]
  ],
  coding: [
    {
      id:"01-code-01", skill:"Checkout", title:"Fix the checkout calculation",
      instructions:"Define checkoutTotal(price, delivery, discount). Each argument is a numeric string. Return the numeric total after adding delivery and subtracting discount. Do not hardcode the amounts.",
      functionName:"checkoutTotal", starter:"function checkoutTotal(price, delivery, discount) {\n  // Write your code here\n\n}",
      tests:[
        {args:["250","10","20"],expected:240},
        {args:["100","5","10"],expected:95},
        {args:["0","10","10"],expected:0},
        {args:["99.5","4.5","2"],expected:102}
      ],
      solution:"function checkoutTotal(price, delivery, discount) {\n  return Number(price) + Number(delivery) - Number(discount);\n}",
      explanation:"Explicitly convert each form input before arithmetic, so + performs addition."
    },
    {
      id:"01-code-02", skill:"Conditionals", title:"Build a tiered cart discount",
      instructions:"Define tieredTotal(price, quantity). price is a number and quantity is a numeric string. Return the discounted subtotal: 20% for 10 or more items, 10% for 5–9 items, otherwise no discount. Test exact boundaries.",
      functionName:"tieredTotal", starter:"function tieredTotal(price, quantity) {\n  // Convert quantity, calculate subtotal, and choose the discount\n\n}",
      tests:[
        {args:[50,"3"],expected:150},
        {args:[50,"5"],expected:225},
        {args:[50,"9"],expected:405},
        {args:[50,"10"],expected:400},
        {args:[50,"12"],expected:480},
        {args:[20,"7"],expected:126}
      ],
      solution:"function tieredTotal(price, quantity) {\n  const qty = Number(quantity);\n  const subtotal = price * qty;\n  let discount = 0;\n  if (qty >= 10) discount = 20;\n  else if (qty >= 5) discount = 10;\n  return subtotal - subtotal * discount / 100;\n}",
      explanation:"Evaluate the highest threshold first; the first matching branch determines the discount."
    }
  ]
};
