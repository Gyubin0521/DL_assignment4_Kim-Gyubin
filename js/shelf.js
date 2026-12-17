// My shelf page: add, edit, filter and finish items.
const form = document.getElementById("item-form");
const nameInput = document.getElementById("name");
const placeInput = document.getElementById("place");
const dateInput = document.getElementById("date");
const formError = document.getElementById("form-error");
const formTitle = document.getElementById("form-title");
const saveButton = document.getElementById("save-button");
const cancelButton = document.getElementById("cancel-button");
const shelves = document.getElementById("shelves");

const SHELVES = [
  { key: "past", title: "Past the date", hint: "Check these before anything else. They are left out of recipes." },
  { key: "front", title: "Front: eat now", hint: "Today up to 2 days left" },
  { key: "middle", title: "Middle: this week", hint: "3 to 7 days left" },
  { key: "back", title: "Back: no rush", hint: "8 days or more" }
];

let editingId = null;   // id of the item being edited, or null when adding
let placeFilter = "all";

function render() {
  const today = todayIso();
  const all = getItems();
  const items = sortByDate(all).filter((item) => placeFilter === "all" || item.place === placeFilter);

  document.getElementById("empty").hidden = all.length > 0;
  shelves.hidden = all.length === 0;
  document.getElementById("filters").hidden = all.length === 0;

  shelves.replaceChildren();
  for (const shelf of SHELVES) {
    const onShelf = items.filter((item) => shelfFor(daysLeft(item.date, today)) === shelf.key);
    if (shelf.key === "past" && onShelf.length === 0) continue;

    const section = el("section", `shelf shelf-${shelf.key}`);
    const head = el("div", "shelf-head");
    head.append(el("h3", "", shelf.title), el("p", "", shelf.hint));
    const list = el("ul", "shelf-items");
    for (const item of onShelf) list.append(shelfItem(item, today));
    section.append(head, onShelf.length ? list : el("p", "shelf-empty", "Nothing here"));
    shelves.append(section);
  }
  renderProgress(today);
}

function shelfItem(item, today) {
  const card = packageCard(item, today);
  const actions = el("div", "package-actions");
  const eaten = button("Eaten", "small", () => finish(item, "eaten"));
  const wasted = button("Thrown away", "small", () => finish(item, "wasted"));
  const edit = button("Edit", "small", () => startEdit(item));
  for (const node of [eaten, wasted, edit]) node.setAttribute("aria-label", `${node.textContent}: ${item.name}`);
  actions.append(eaten, wasted, edit);
  card.querySelector(".package-box").append(actions);
  return card;
}

function renderProgress(today) {
  const { eaten, wasted, percent } = monthSummary(getLog(), today);
  const text = document.getElementById("progress-text");
  const bar = document.getElementById("progress-bar");
  text.textContent = eaten + wasted === 0
    ? "Nothing finished yet this month. Mark an item as eaten to start."
    : `${eaten} eaten and ${wasted} thrown away. You ate ${percent}% of what you finished.`;
  bar.value = percent;
}

function finish(item, result) {
  const undo = finishItems([item.id], result);
  if (editingId === item.id) stopEdit();
  render();
  showToast(`${item.name} marked as ${result === "eaten" ? "eaten" : "thrown away"}.`, () => { undo(); render(); });
}

function startEdit(item) {
  editingId = item.id;
  nameInput.value = item.name;
  placeInput.value = item.place;
  dateInput.value = item.date;
  formTitle.textContent = `Edit ${item.name}`;
  saveButton.textContent = "Save changes";
  cancelButton.hidden = false;
  formError.textContent = "";
  nameInput.focus();
}

function stopEdit() {
  editingId = null;
  form.reset();
  formTitle.textContent = "Add food";
  saveButton.textContent = "Add to shelf";
  cancelButton.hidden = true;
  formError.textContent = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // Stay on this page instead of reloading it.
  const name = nameInput.value.trim();
  if (!name) { formError.textContent = "Type the name of the food."; nameInput.focus(); return; }
  if (!dateInput.value) { formError.textContent = "Choose the date printed on the package."; dateInput.focus(); return; }

  if (dateInput.value < "2000-01-01" || dateInput.value.length !== 10) {
    formError.textContent = "Check the year. Use four digits, such as 2026.";
    dateInput.focus();
    return;
  }

  const details = { name, place: placeInput.value, date: dateInput.value };
  const items = getItems();
  const updated = editingId
    ? items.map((item) => (item.id === editingId ? { ...item, ...details } : item))
    : [...items, { id: newId(), ...details }];

  if (!saveItems(updated)) {
    formError.textContent = "This browser is blocking storage. Turn off private mode and try again.";
    return;
  }
  const message = editingId ? `${name} updated.` : `${name} added to your shelf.`;
  stopEdit();
  // If the filter would hide the saved item, go back to showing everything.
  if (placeFilter !== "all" && placeFilter !== details.place) setPlaceFilter("all");
  render();
  showToast(message);
});

function setPlaceFilter(place) {
  placeFilter = place;
  for (const node of document.querySelectorAll("[data-place]")) {
    node.setAttribute("aria-pressed", node.dataset.place === place);
  }
}

cancelButton.addEventListener("click", stopEdit);

document.getElementById("sample-button").addEventListener("click", () => {
  saveItems(sampleItems(todayIso()));
  render();
  showToast("Sample food added.", () => { saveItems([]); render(); });
});

for (const filter of document.querySelectorAll("[data-place]")) {
  filter.addEventListener("click", () => {
    setPlaceFilter(filter.dataset.place);
    render();
  });
}

// Suggest the ingredient names that recipes understand.
for (const name of [...KNOWN_INGREDIENTS].sort()) {
  const option = el("option");
  option.value = name[0].toUpperCase() + name.slice(1);
  document.getElementById("food-names").append(option);
}

render();
