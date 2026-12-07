# Playwright QA Test Repository

[![Playwright Tests](https://github.com/Giuseppi16/playwright-qa-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/Giuseppi16/playwright-qa-portfolio/actions/workflows/playwright.yml)

This is an **example test repository**, meant as a base for creating and maintaining different test sets for different testing sites. Each site gets its own page objects, specs and test-case document, and shares the same conventions.

## Test sets

| Site | Specs | Cases | Test-case document |
|---|---|---|---|
| [Playwright TodoMVC demo](https://demo.playwright.dev/todomvc/) | `tests/todo/` | 28 (`TC-xx`) | [docs/todo-test-cases.md](docs/todo-test-cases.md) |
| [Swag Labs (SauceDemo)](https://www.saucedemo.com) | `tests/saucedemo/` | 30 (`SD-xx`) | [docs/saucedemo-test-cases.md](docs/saucedemo-test-cases.md) |

All sets are written in TypeScript with the Page Object Model.

## Structure

- `pages/<site>/`: page objects, shared components and fixtures. Locators and actions only, no assertions.
- `tests/<site>/`: specs, split into one file per block (for example login, cart, checkout).
- `data/`: test data per site, read from the live site and documented.
- `utils/`: small shared helpers.
- `docs/`: one test-case table with open questions per site.
- `agent/`: experimental scripts that draft tests with Claude. A human reviews every draft. See [agent/README.md](agent/README.md).
- `.github/workflows/playwright.yml`: runs the suite on every push and pull request.

## Conventions

- Test titles carry an ID (`TC-xx`, `SD-xx`) that matches the site's test-case document.
- Test data is never assumed: it is read from the site, and values that can change (such as prices) are read at run time.
- The SauceDemo password (`secret_sauce`) is a public demo credential printed on the site's own login page. It is not a secret.
- Tests tagged `@assumption` cover behaviour the requirements do not define yet. They are listed as open questions.
- Adding a new site: create `pages/<site>/`, `tests/<site>/`, `data/<site>.ts` and `docs/<site>-test-cases.md`.

## Run

```
npm install
npx playwright install chromium
npm run test:chromium
npm run typecheck
npx playwright test tests/saucedemo --project=chromium
npx playwright test --project=chromium --grep-invert "@assumption"

# All browsers (also needs: npx playwright install firefox webkit)
npm test
```
