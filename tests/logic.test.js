// Run with: node --test
// The browser files are plain scripts, so they are loaded together into one sandbox here.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const read = (file) => fs.readFileSync(path.join(__dirname, "..", "js", file), "utf8");
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(`${read("recipes-data.js")}\n${read("logic.js")}
  this.app = { RECIPES, KNOWN_INGREDIENTS, ALIASES, daysLeft, shelfFor, todayIso, addDays, sortByDate, toIngredient, rankRecipes, monthSummary };`, sandbox);
const app = sandbox.app;
const TODAY = "2026-12-17";
const item = (name, date) => ({ id: name, name, date, place: "fridge" });

test("days are counted across month and year ends", () => {
  assert.equal(app.daysLeft("2026-12-17", TODAY), 0);
  assert.equal(app.daysLeft("2027-01-01", TODAY), 15);
  assert.equal(app.daysLeft("2026-12-16", TODAY), -1);
  assert.equal(app.daysLeft("2028-03-01", "2028-02-28"), 2);
  assert.equal(app.addDays("2026-12-31", 1), "2027-01-01");
});

test("today uses the local date just after midnight", () => {
  assert.equal(app.todayIso(new Date(2026, 11, 17, 0, 5)), "2026-12-17");
});

test("shelf limits", () => {
  const expected = { "-1": "past", 0: "front", 2: "front", 3: "middle", 7: "middle", 8: "back" };
  for (const [days, shelf] of Object.entries(expected)) assert.equal(app.shelfFor(Number(days)), shelf);
});

test("names are matched as whole ingredients", () => {
  assert.equal(app.toIngredient(" Eggs "), "egg");
  assert.equal(app.toIngredient("Tomatoes"), "tomato");
  assert.equal(app.toIngredient("Cherry tomatoes"), "tomato");
  assert.equal(app.toIngredient("계란"), "egg");
  assert.notEqual(app.toIngredient("Eggplant"), "egg");
  assert.notEqual(app.toIngredient("Rice cake"), "rice");
  assert.equal(app.toIngredient("constructor"), "constructor");
  for (const name of app.KNOWN_INGREDIENTS) assert.equal(app.toIngredient(name), name);
  for (const target of Object.values(app.ALIASES)) assert.ok(app.KNOWN_INGREDIENTS.has(target), target);
});

test("favorite dishes are found from English and Korean names", () => {
  const first = (name) => app.rankRecipes(app.RECIPES, [item(name, TODAY)], TODAY).map((result) => result.recipe.id);
  assert.ok(first("떡볶이 떡").includes("tteokbokki"));
  assert.ok(first("Rice cakes").includes("tteokbokki"));
  assert.ok(first("청경채").includes("malatang"));
  assert.ok(first("라면").includes("kimchi-cheese-ramen"));
});

test("food past its date never reaches a recipe", () => {
  assert.equal(app.rankRecipes(app.RECIPES, [item("Tofu", "2026-12-16")], TODAY).length, 0);
});

test("the closest date is ranked first, then fewest missing", () => {
  const items = [item("Tofu", "2026-12-18"), item("Kimchi", "2027-01-10"), item("Potato", "2026-12-30"), item("Cheese", "2026-12-30")];
  const names = app.rankRecipes(app.RECIPES, items, TODAY).map((result) => result.recipe.id);
  assert.equal(names[0], "tofu-kimchi");
  assert.equal(names[1], "tofu-soup");
  assert.ok(names.indexOf("potato-cheese") > 1);
});

test("monthly summary ignores other months", () => {
  const log = [{ result: "eaten", date: "2026-12-01" }, { result: "eaten", date: "2026-12-02" }, { result: "wasted", date: "2026-12-03" }, { result: "wasted", date: "2026-11-30" }];
  const summary = app.monthSummary(log, TODAY);
  assert.equal(summary.eaten, 2);
  assert.equal(summary.wasted, 1);
  assert.equal(summary.percent, 67);
});
