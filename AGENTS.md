# AI Rules for this Playwright + TypeScript Framework

Read this file before writing or changing any code. Follow it exactly.
Stack: Playwright Test, TypeScript, Page Object Model, NO BDD/Cucumber.

## Folder map

| What | Where | Rule |
|---|---|---|
| Locators + page actions | `pages/<Name>Page.ts` | One class per page. Locators ONLY here. |
| Generic page helpers | `pages/BasePage.ts` | Shared by all pages |
| Test cases | `tests/<feature>/<feature>.spec.ts` | Steps + assertions only. No raw locators. |
| Pure helpers | `utils/reusables.ts` | Dates, random ids, retry |
| Hooks and fixtures | `fixtures/baseFixture.ts` | Auto runs for every test |
| URLs and environment values | `config/env.ts` + `.env` | Never hardcode URLs or read `process.env` elsewhere |
| Test data | `test-data/*.json` | No data hardcoded inside specs |

## Hard rules

1. Specs import `{ test, expect }` from `fixtures/baseFixture`, never from `@playwright/test` directly.
2. Do not write hooks in specs for opening the URL or screenshots. The fixture already does this.
3. Reuse existing locators and methods before adding duplicates.
4. Locators exist only in `pages/`. Specs never contain `page.locator(...)`, `getByRole(...)`, or similar calls.
5. Locator priority: `getByRole` > `getByLabel` > `getByTestId` / data attributes > `getByText` > CSS.
6. Never use generated classes or indexed XPath.
7. Do not use `waitForTimeout` or fixed sleeps. Use web-first assertions.
8. Test names are plain sentences and should use a tag such as `{ tag: '@smoke' }` or `{ tag: '@regression' }`.
9. Every test must be independent.
10. Page class names use `<Name>Page`, and file names equal class names.

## Page generator

Use:

```bash
npm run gen:page -- Login login
```

This creates `pages/LoginPage.ts` and `tests/login/login.spec.ts`.
