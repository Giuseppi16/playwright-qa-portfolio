# Playwright QA Test Repository

[![Playwright Tests](https://github.com/Giuseppi16/playwright-todo-qa-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/Giuseppi16/playwright-todo-qa-portfolio/actions/workflows/playwright.yml)

This is an **example test repository**, meant as a base for creating and maintaining different test sets for different testing sites. Each site gets its own page objects, specs and test-case document, and shares the same conventions.

The first test set covers the [Playwright TodoMVC demo](https://demo.playwright.dev/todomvc/), written in TypeScript with the Page Object Model.

## Structure

- `pages/`: page objects and fixtures. Locators and actions only, no assertions.
- `tests/todo/`: To-Do specs, split by block: add, All tab, Active tab, Done tab, delete.
- `docs/test-cases.md`: the test-case table and open questions behind the To-Do specs.
- `.github/workflows/playwright.yml`: runs the suite on every push and pull request.

## Conventions

- Test titles carry a `TC-xx` ID that matches the test-case document.
- Tests tagged `@assumption` cover behaviour the requirements do not define yet. They are listed as open questions.
- Adding a new site: create its page object in `pages/`, its specs in `tests/<site>/`, and its cases in `docs/`.

## Run

```
npm install
npx playwright install chromium
npx playwright test tests/todo
npx playwright test tests/todo --grep-invert "@assumption"
```
