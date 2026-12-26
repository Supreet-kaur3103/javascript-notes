// Copy this file to a new topic bank and register it in topics.js.
// This example is not loaded by the portal until you register a real topic.
// Replace the examples, unique IDs and topic number with the actual new topic.
window.REVISION_BANKS = window.REVISION_BANKS || {};
window.REVISION_BANKS["03"] = {
  questions: [
    ["03-01","Array indexes","Output","console.log([10, 20][1]);",["10","20","undefined","Error"],1,"Index 1 selects the second element."]
  ],
  coding: [
    {
      id:"03-code-01",
      skill:"Array indexes",
      title:"Read the first item",
      instructions:"Define firstItem(items) and return the first array item, or undefined for an empty array.",
      functionName:"firstItem",
      starter:"function firstItem(items) {\n  // Your code here\n}",
      tests:[{args:[[10,20]],expected:10},{args:[[]],expected:undefined}],
      solution:"function firstItem(items) {\n  return items[0];\n}",
      explanation:"The first array element has index zero."
    }
  ]
};
