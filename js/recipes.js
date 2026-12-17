// Recipes page: ranks recipes by the soonest date they use up.
const results = document.getElementById("results");
const message = document.getElementById("recipe-message");
const dialog = document.getElementById("cooked-dialog");
const checks = document.getElementById("cooked-items");
let tool = "all";

function render() {
  const today = todayIso();
  const items = getItems();
  const ranked = rankRecipes(RECIPES, items, today, tool);
  results.replaceChildren(...ranked.map((result) => recipeCard(result, today)));

  message.replaceChildren();
  if (items.length === 0) {
    const link = el("a", "", "Add food to your shelf");
    link.href = "shelf.html";
    message.append(link, " first. Recipes that use it will show up here.");
  } else if (ranked.length === 0) {
    message.append(tool === "all"
      ? "No recipe uses the food on your shelf yet. Try adding basics such as egg, rice or tofu."
      : "Nothing matches with this equipment. Choose another option above.");
  } else {
    message.append(`${ranked.length} ${ranked.length === 1 ? "recipe uses" : "recipes use"} food on your shelf. The most urgent is first.`);
  }
}

function recipeCard({ recipe, used, missing }, today) {
  const card = el("article", "recipe");
  const main = el("div", "recipe-main");
  main.append(el("h2", "", recipe.name), el("p", "recipe-meta", `${TOOL_NAMES[recipe.tool]}, ${recipe.minutes} minutes`));

  const uses = el("ul", "uses");
  uses.setAttribute("aria-label", "Uses from your shelf");
  for (const item of used) {
    const days = daysLeft(item.date, today);
    uses.append(el("li", `use is-${shelfFor(days)}`, `${item.name}: ${daysLabel(days).toLowerCase()}`));
  }
  main.append(uses);
  main.append(el("p", "missing", missing.length ? `You still need: ${missing.join(", ")}` : "You have every main ingredient."));

  const details = el("details");
  details.append(el("summary", "", "Show steps"));
  if (recipe.pantry.length) details.append(el("p", "", `From the pantry: ${recipe.pantry.join(", ")}`));
  const steps = el("ol");
  for (const step of recipe.steps) steps.append(el("li", "", step));
  details.append(steps);

  card.append(main, details, button("I made this", "primary", () => openCooked(recipe, used)));
  return card;
}

// Asks which ingredients are used up, because one meal rarely finishes a whole carton.
function openCooked(recipe, used) {
  document.getElementById("cooked-title").textContent = `You made ${recipe.name.toLowerCase()}. What is finished?`;
  checks.replaceChildren();
  for (const item of used) {
    const label = el("label", "check");
    const box = el("input");
    box.type = "checkbox";
    box.value = item.id;
    label.append(box, ` ${item.name}`);
    checks.append(label);
  }
  dialog.showModal();
}

document.getElementById("cooked-form").addEventListener("submit", () => {
  const ids = [...checks.querySelectorAll("input:checked")].map((box) => box.value);
  if (ids.length === 0) { showToast("Nothing ticked, so your shelf stays the same."); return; }
  const undo = finishItems(ids, "eaten");
  render();
  showToast(`${ids.length} ${ids.length === 1 ? "item" : "items"} marked as eaten.`, () => { undo(); render(); });
});
document.getElementById("cooked-cancel").addEventListener("click", () => dialog.close());

for (const filter of document.querySelectorAll("[data-tool]")) {
  filter.addEventListener("click", () => {
    tool = filter.dataset.tool;
    document.querySelectorAll("[data-tool]").forEach((node) => node.setAttribute("aria-pressed", node === filter));
    render();
  });
}

render();
