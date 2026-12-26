"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { shoppingCart, checkoutTotal, tieredDiscount } = require("../solutions/01-type-coercion");
const { register, memberTotal, productDisplay } = require("../solutions/02-truthy-falsy");
const { checkout } = require("../solutions/03-mixed-challenge");

test("coercion and number parsing", () => {
    assert.equal("10" + 5 + 2, "1052");
    assert.equal(10 + 5 + "2", "152");
    assert.equal(true + true, 2);
    assert.equal(Number(""), 0);
    assert.equal(Number(null), 0);
    assert.ok(Number.isNaN(Number(undefined)));
    assert.ok(Number.isNaN(Number("50px")));
    assert.equal(parseInt("50.99px", 10), 50);
    assert.equal(parseFloat("50.99px"), 50.99);
    assert.equal(typeof NaN, "number");
});

test("equality", () => {
    assert.ok(10 == "10");
    assert.ok(!(10 === "10"));
    assert.ok(null == undefined);
    assert.ok(!(null === undefined));
    assert.ok(!(NaN === NaN));
});

test("checkout and threshold boundaries", () => {
    assert.equal(shoppingCart("100", 3, 5), 305);
    assert.equal(checkoutTotal("250", "10", "20"), 240);
    assert.equal(tieredDiscount(50, "3"), 150);
    assert.equal(tieredDiscount(50, "5"), 225);
    assert.equal(tieredDiscount(50, "7"), 315);
    assert.equal(tieredDiscount(50, "10"), 400);
    assert.equal(tieredDiscount(50, "12"), 480);
});

test("Boolean and logical operators", () => {
    assert.equal(Boolean("false"), true);
    assert.equal(Boolean(""), false);
    assert.equal(Boolean(" "), true);
    assert.equal(!!NaN, false);
    assert.equal(0 && 50, 0);
    assert.equal(0 || 50, 50);
    assert.equal(false || "", "");
    assert.equal(0 ?? 100, 0);
    assert.equal(null ?? 100, 100);
    assert.equal(undefined ?? 100, 100);
});

test("registration, membership, and fallback", () => {
    assert.equal(register(""), "Name is required.");
    assert.equal(register("0"), "Welcome, 0");
    assert.equal(memberTotal(true, 120), 102);
    assert.equal(memberTotal(false, 120), 120);
    assert.equal(memberTotal(true, 80), 80);
    assert.equal(memberTotal(false, 80), 80);
    assert.equal(memberTotal(true, 100), 85);
    assert.deepEqual(productDisplay("", 0), { displayImage: "placeholder.jpg", displayStock: 0 });
    assert.deepEqual(productDisplay("phone.jpg", undefined), { displayImage: "phone.jpg", displayStock: "Unknown" });
});

test("mixed checkout handles validation and valid input", () => {
    assert.deepEqual(checkout({ price: "50", quantity: "3", isMember: true, name: "", stock: 0 }),
        { name: "Guest", total: 127.5, displayStock: 0 });
    assert.deepEqual(checkout({ price: "50", quantity: "1", isMember: false, name: "Sam" }),
        { name: "Sam", total: 50, displayStock: "Unknown" });
    for (const [price, quantity] of [["abc", "2"], ["", "2"], [" ", "2"], ["50", ""], ["50", "2.5"], ["50", "0"], ["-1", "2"], ["Infinity", "2"]]) {
        assert.deepEqual(checkout({ price, quantity, isMember: true }), { error: "Invalid input" });
    }
});
