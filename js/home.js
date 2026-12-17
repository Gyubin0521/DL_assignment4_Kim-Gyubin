// Home page: shows the three items to eat first.
const today = todayIso();
const saved = sortByDate(getItems()).filter((item) => daysLeft(item.date, today) >= 0);
const isExample = getItems().length === 0;
const shown = isExample
  ? sortByDate(sampleItems(today)).filter((item) => daysLeft(item.date, today) >= 0)
  : saved;

const list = document.getElementById("home-shelf");
const note = document.getElementById("home-note");
list.replaceChildren(...shown.slice(0, 3).map((item) => packageCard(item, today)));

if (isExample) note.textContent = "This is an example shelf. Yours will show up here once you add food.";
else if (shown.length === 0) note.textContent = "Everything on your shelf is past its date. Open My shelf to check it.";
else note.textContent = `Next on your shelf: ${shown[0].name}.`;
