# Front Shelf

**Eat what expires first.** Front Shelf is a food date tracker and recipe finder for students who live in dorms or cook in small kitchens.

**Live site:** https://dlassignment4kim-gyubin.vercel.app

**Author:** Gyubin Kim (김규빈), student ID 20260058

## Overview

Food in a shared or small fridge is easy to forget until its date has passed. Front Shelf sorts food by the date on the package, keeps the most urgent items on the front shelf, and suggests simple recipes that use them.

## Main features

- **Shelves by urgency:** food is placed on the Front (today to 2 days), Middle (3 to 7 days) or Back (8 days or more) shelf. Food past its date is shown separately.
- **Add, edit and finish items:** with input checks, storage filters and an Undo button.
- **Recipe matching:** 17 recipes, including ramen, tteokbokki and malatang, ranked by the closest date they use, then by fewest missing ingredients. Food past its date is never used.
- **Equipment filter:** no cooking, microwave or stove.
- **"I made this":** tick the ingredients you used up and they leave the shelf.
- **Monthly progress:** how much food was eaten and how much was thrown away.

## Run it locally

No installation or build step is needed.

1. Download or clone this repository.
2. Open `index.html` in a browser.

To use a local server instead, run `python3 -m http.server 8000` in this folder and open `http://localhost:8000`.

On the My shelf page, select **Add sample food** to try every feature quickly.

## Run the tests

The date, matching and ranking rules have automated tests. They need Node.js 20 or later and no packages:

```
node --test
```

## Project structure

```
index.html           Home: introduction and the next three items to eat
shelf.html           My shelf: add, edit, filter and finish food
recipes.html         Recipes ranked for the user's shelf
about.html           How it works: rules and questions
css/style.css        All styles
js/logic.js          Date, sorting, matching and ranking rules
js/recipes-data.js   Recipe list
js/store.js          Saving to and loading from localStorage
js/ui.js             Shared page elements
js/home.js, shelf.js, recipes.js   One script for each page
tests/               Automated tests for the rules
fonts/               Gabarito font and its license
```

## Deployment

The site is static and is deployed on Vercel from this repository, with the framework preset set to **Other** and no build command.

## Limits

- The list is saved in one browser on one device. There is no account or server.
- Front Shelf compares dates only. It cannot tell whether food is safe to eat.

## Credits

Built with AI assistance from Claude, as described in the AI development report. Font: [Gabarito](https://github.com/naipefoundry/gabarito), SIL Open Font License 1.1.
