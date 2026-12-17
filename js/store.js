// Reads and writes the two lists the app remembers. Everything stays in this browser.
const ITEMS_KEY = "front-shelf-items";
const LOG_KEY = "front-shelf-log";

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch (error) {
    return []; // Damaged or blocked storage: start with an empty list.
  }
}

// Returns false when the browser refuses to save, so the page can tell the user.
function writeList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
    return true;
  } catch (error) {
    return false;
  }
}

const getItems = () => readList(ITEMS_KEY);
const saveItems = (items) => writeList(ITEMS_KEY, items);
const getLog = () => readList(LOG_KEY);
const saveLog = (log) => writeList(LOG_KEY, log);

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// Takes items off the shelf and records the result ("eaten" or "wasted").
// Returns a function that puts everything back, used by the Undo button.
function finishItems(ids, result) {
  const itemsBefore = getItems();
  const logBefore = getLog();
  const entries = ids.map(() => ({ result, date: todayIso() }));
  saveItems(itemsBefore.filter((item) => !ids.includes(item.id)));
  saveLog([...logBefore, ...entries]);
  return () => {
    saveItems(itemsBefore);
    saveLog(logBefore);
  };
}

function sampleItems(today) {
  const samples = [
    ["Spinach", "fridge", 1], ["Tofu", "fridge", 2], ["Milk", "fridge", 4], ["Kimchi", "fridge", 21],
    ["Eggs", "fridge", 9], ["Bread", "cupboard", 3], ["Rice cakes", "fridge", 5], ["Cheese", "fridge", 12], ["Ham", "fridge", -1]
  ];
  return samples.map(([name, place, days]) => ({ id: newId(), name, place, date: addDays(today, days) }));
}
