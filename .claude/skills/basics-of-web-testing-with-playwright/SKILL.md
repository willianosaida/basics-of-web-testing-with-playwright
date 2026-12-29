---
name: basics-of-web-testing-with-playwright
description: Write and review Playwright end-to-end tests for web pages and forms: structure, user-facing locators, web-first assertions, negative scenarios, traces, and CI. Use when creating, generating, or reviewing Playwright web tests in TypeScript.
---

# Basics of Web Testing with Playwright

Based on the "Basics of Web Testing with Playwright" course by Talking About
Testing
(<https://talkingabouttesting.school/courses/basics-of-web-testing-with-playwright>).

Written for **`@playwright/test` 1.64.0** and **TypeScript**. If the project
uses another Playwright version, check every API against the current
Playwright documentation.

This is a starting point. Every time a test you wrote or generated is wrong in
a way these rules did not prevent, the person using this skill should add a
rule here.

## What to test first

- Start with the happy path that meets the users' primary need, then add the
  non-happy paths: required fields left empty, invalid formats, and the
  messages the application shows for them.
- Assert what the application actually does, from its specification. If the
  behavior you observe disagrees with the specification, say so instead of
  encoding the observed behavior as expected.

## Structure

- Import from the runner: `import { test, expect } from '@playwright/test'`.
- Group related tests with `test.describe`, and put shared setup, such as
  navigation, in `test.beforeEach`.
- Set `baseURL` in `playwright.config.ts` and navigate with relative paths
  (`await page.goto('/index.html')`), never a full URL repeated in every test.
- One behavior per test, with Arrange, Act, Assert visible, and a title that
  states the behavior and the result ("displays an error when submitting with
  an invalid email").
- Every test is independent: it never relies on another test having run.

## Locators

- Prefer user-facing locators: `page.getByLabel()` for form controls and
  `page.getByRole(role, { name })` for buttons, links, and headings. They find
  elements the way a user does and fail when accessibility breaks.
- Use a CSS selector only for an element with no accessible handle, and then
  the most stable one available (a test id, an id), never a positional or
  generated class.
- If a generated test uses a fragile selector where a role or label exists,
  replace it.

## Actions and assertions

- `await` every action and every assertion. A missing `await` makes the test
  finish before the step happens.
- Use web-first assertions (`await expect(locator).toBeVisible()`,
  `.toHaveText()`, `.toHaveValue()`), which wait and retry. Never add fixed
  waits (`page.waitForTimeout()`) to make a test pass.
- Assert what the user sees. An element that is always in the DOM and only
  shown or hidden with CSS passes `toHaveText()` while hidden; assert
  `toBeVisible()` first, then its text.
- Assert the exact message the specification names, not merely that some
  message appeared.
- Every test asserts something. A test that only clicks and fills checks
  nothing.

## Running and debugging

- Run headless by default (`npx playwright test`), with `--headed` to watch,
  `--ui` to author and debug, and a spec path or `--project` to narrow a run.
- Configure traces with `trace: 'on-first-retry'` or
  `'retain-on-failure'`, and open them from the HTML report
  (`npx playwright show-report`) to see a DOM snapshot before and after each
  action, the network, and the console.
- Investigate a failure from its trace before changing the test. Never
  "fix" a failure by loosening an assertion.

## CI

- Run the suite on every push and pull request (for example, GitHub
  Actions): `npm ci`, then `npx playwright install --with-deps`, then
  `npx playwright test`.
- Upload the HTML report as an artifact with `if: ${{ !cancelled() }}`, so a
  failed run keeps its report and traces.

## Before you say you are done

1. Run every new test and watch it pass.
2. Make each one fail once on purpose (change an expected text, skip a
   required field) and confirm it fails for the right reason.
3. Read every locator: user-facing where possible, nothing positional.
4. Read every assertion: awaited, web-first, visible before text, and exact.
