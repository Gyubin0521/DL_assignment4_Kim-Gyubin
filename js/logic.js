// Pure functions: they take values in and return values out.
// Nothing here touches the page or localStorage, so it is easy to test.

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Other names people may type for the same food.
const ALIASES = {
  "leftover rice": "rice", "cooked rice": "rice", "instant rice": "rice", "밥": "rice", "즉석밥": "rice",
  "계란": "egg", "달걀": "egg", "김치": "kimchi", "두부": "tofu", "우유": "milk", "식빵": "bread", "빵": "bread",
  "치즈": "cheese", "햄": "ham", "양파": "onion", "대파": "green onion", "파": "green onion",
  "scallion": "green onion", "spring onion": "green onion", "버섯": "mushroom", "감자": "potato",
  "토마토": "tomato", "cherry tomato": "tomato", "요거트": "yogurt", "요구르트": "yogurt", "yoghurt": "yogurt",
  "바나나": "banana", "참치": "tuna", "canned tuna": "tuna", "tuna can": "tuna", "상추": "lettuce",
  "오이": "cucumber", "시금치": "spinach", "라면": "ramen", "오트밀": "oats", "oatmeal": "oats",
  "떡": "rice cake", "떡볶이떡": "rice cake", "떡볶이 떡": "rice cake", "tteok": "rice cake", "어묵": "fish cake", "오뎅": "fish cake",
  "마라소스": "malatang sauce", "마라탕 소스": "malatang sauce", "mala sauce": "malatang sauce",
  "당면": "glass noodles", "glass noodle": "glass noodles", "청경채": "bok choy"
};

// "2026-12-17" -> a whole day number. Date.UTC avoids time-zone and clock-change errors.
function dayNumber(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return Date.UTC(year, month - 1, day) / MS_PER_DAY;
}

// Today's date in the user's own time zone, as "YYYY-MM-DD".
function todayIso(now = new Date()) {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// Today plus a number of days, as "YYYY-MM-DD". Used for the sample items.
function addDays(isoDate, count) {
  return new Date((dayNumber(isoDate) + count) * MS_PER_DAY).toISOString().slice(0, 10);
}

function daysLeft(isoDate, today) {
  return dayNumber(isoDate) - dayNumber(today);
}

// Decides which shelf an item stands on.
function shelfFor(days) {
  if (days < 0) return "past";
  if (days <= 2) return "front";
  if (days <= 7) return "middle";
  return "back";
}

function daysLabel(days) {
  if (days < -1) return `${-days} days past`;
  if (days === -1) return "1 day past";
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `${days} days left`;
}

// Soonest date first. Items with the same date are sorted by name.
function sortByDate(items) {
  return [...items].sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name));
}

// "Eggs " -> "egg", "계란" -> "egg", "Cherry tomatoes" -> "tomato"
function toIngredient(name) {
  const text = name.trim().toLowerCase().replace(/\s+/g, " ");
  const candidates = [text, text.replace(/s$/, ""), text.replace(/es$/, "")];
  for (const candidate of candidates) {
    if (Object.hasOwn(ALIASES, candidate)) return ALIASES[candidate];
    if (KNOWN_INGREDIENTS.has(candidate)) return candidate;
  }
  return text;
}

// Finds recipes that use at least one item on the shelf.
// Order: soonest date used, then fewest missing ingredients, then shortest time.
function rankRecipes(recipes, items, today, tool = "all") {
  const usable = sortByDate(items).filter((item) => daysLeft(item.date, today) >= 0);

  return recipes
    .filter((recipe) => tool === "all" || recipe.tool === tool)
    .map((recipe) => {
      const used = [];
      const missing = [];
      for (const ingredient of recipe.ingredients) {
        const match = usable.find((item) => toIngredient(item.name) === ingredient);
        if (match) used.push(match);
        else missing.push(ingredient);
      }
      const soonest = used.length ? Math.min(...used.map((item) => daysLeft(item.date, today))) : Infinity;
      used.sort((a, b) => a.date.localeCompare(b.date)); // Show the most urgent item first.
      return { recipe, used, missing, soonest };
    })
    .filter((result) => result.used.length > 0)
    .sort((a, b) =>
      a.soonest - b.soonest ||
      a.missing.length - b.missing.length ||
      a.recipe.minutes - b.recipe.minutes);
}

// Counts this month's results for the progress bar.
function monthSummary(log, today) {
  const thisMonth = log.filter((entry) => entry.date.slice(0, 7) === today.slice(0, 7));
  const eaten = thisMonth.filter((entry) => entry.result === "eaten").length;
  const total = thisMonth.length;
  return { eaten, wasted: total - eaten, percent: total ? Math.round((eaten / total) * 100) : 0 };
}
