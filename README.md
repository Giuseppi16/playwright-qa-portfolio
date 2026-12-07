# Playwright To-Do QA Portfolio

Automated UI tests for the [Playwright TodoMVC demo](https://demo.playwright.dev/todomvc/), written in TypeScript with the Page Object Model.

## Structure

- `pages/`: page object (`TodoPage.ts`) and fixtures. Locators and actions only.
- `tests/todo/`: specs split by block: add, All tab, Active tab, Done tab, delete.

Test titles carry a `TC-xx` ID. Tests tagged `@assumption` cover behaviour the requirements do not define yet.

## Run

```
npm install
npx playwright install chromium
npx playwright test tests/todo
npx playwright test tests/todo --grep-invert "@assumption"
```
