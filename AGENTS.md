# AI Rules for this Playwright + JavaScript Framework

Read this file before writing or changing ANY code. Follow it exactly.
Stack: Playwright Test, JavaScript (CommonJS), Page Object Model, NO BDD/Cucumber.

## Folder map: where everything goes

| What | Where | Rule |
|---|---|---|
| Locators + page actions | `pages/<Name>Page.js` | One class per page. Locators ONLY here. |
| Generic page helpers | `pages/BasePage.js` | Shared by all pages |
| Test cases | `tests/<feature>/<feature>.spec.js` | Steps + assertions only. No raw locators. |
| Pure helpers (no page) | `utils/reusables.js` | Dates, random ids, retry |
| Special helpers | `utils/visual.js` | Image/color checks |
| Hooks (before/after) | `fixtures/baseFixture.js` | Auto runs for every test |
| URLs / env values | `config/env.js` + `.env` | Never hardcode URLs or read `process.env` elsewhere |
| Test data | `test-data/*.json` | No data hardcoded inside specs |

## Hard rules

1. Specs import `{ test, expect }` from `fixtures/baseFixture`, NEVER from `@playwright/test`.
2. Do NOT write before/after hooks in specs for opening the URL or screenshots. The fixture already does it.
3. NO duplicates: before adding a locator or method, search `pages/`, `utils/` for an existing one and reuse it.
4. Locators exist only in `pages/`. A spec never contains `page.locator(...)`, `getByRole(...)` etc.
5. Locator priority: `getByRole` > `getByLabel` > `getByTestId` / `data-*` attribute > `getByText` > CSS. Never use generated classes (e.g. `sc-1f95z5i-14`) or XPath with indexes.
6. NO `waitForTimeout` / fixed sleeps. Use web-first assertions: `await expect(locator).toBeVisible()`.
7. Test names are plain sentences. Tag with `{ tag: '@smoke' }` or `{ tag: '@regression' }`.
8. Every test is independent: no order dependence, no shared state.
9. Helper files must NOT end in `.spec.js` (Playwright would run them as tests).
10. Page class names: `<Name>Page`, file name equals class name. Methods are verbs: `searchFlights()`, `selectRoundTrip()`.

## Workflow: converting `npx playwright codegen` output

1. Take the pasted codegen code. Identify which page each step happens on.
2. Move every locator into that page's `pages/<Name>Page.js` as a named property (reuse if it exists).
3. Group repeated steps into a named method on the page class.
4. Write the spec in `tests/<feature>/` calling only page methods, with `expect` assertions.
5. New page? Run `npm run gen:page -- <PageName> <folder>` instead of creating files by hand.
6. Verify: `npx playwright test <file> --headed`, then `npx playwright test --list` must show no errors.

## Commands

`npm test` | `npm run test:headed` | `npm run test:smoke` | `npm run test:ui` | `npm run codegen` | `npm run report` | `npm run gen:page -- Login login`
