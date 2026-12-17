// Small helpers shared by every page.

// Creates an element. Text is set with textContent, so typed names can never run as HTML.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(text, className, onClick) {
  const node = el("button", className, text);
  node.type = "button";
  node.addEventListener("click", onClick);
  return node;
}

// One package standing on a shelf, with a date tag on the shelf edge.
function packageCard(item, today) {
  const days = daysLeft(item.date, today);
  const card = el("li", `package is-${shelfFor(days)}`);
  const box = el("div", "package-box");
  box.append(el("span", "package-name", item.name), el("span", "package-place", `In the ${item.place}`));
  const tag = el("p", "tag", daysLabel(days));
  tag.title = item.date;
  card.append(box, tag);
  return card;
}

let toastTimer;
function showToast(message, undo) {
  const toast = document.getElementById("toast");
  toast.replaceChildren(el("span", "", message));
  if (undo) toast.append(button("Undo", "toast-undo", () => { undo(); toast.classList.remove("is-open"); }));
  toast.classList.add("is-open");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-open"), 7000);
}
