# RNTester end-to-end tests

These tests drive a Release build of RNTester on an iOS simulator or an
Android emulator with [e2e](https://e2e.com). Each test is a TypeScript file in
`tests/`, named `*.e2e.ts`.

The tests use only locators and assertions, with no model. A run needs no API
key, and the same build gives the same result every time.

## Set up

This package is not one of the repository's Yarn workspaces. It has its own
lockfile, because e2e needs Node.js `^22.22.3 || >=24.8.0`. Install its
dependencies from this directory:

```sh
cd packages/rn-tester/e2e
yarn install
```

## Run the tests

1. Build RNTester in Release, and install it on a booted simulator or
   emulator. See `e2e-build-ios` and `e2e-build-android` in
   `packages/rn-tester/package.json`.
2. Run the target for that platform:

   ```sh
   yarn test:ios
   yarn test:android
   ```

Without a device name, e2e uses a booted device that no other agent-device
session holds. To choose one, set `E2E_IOS_DEVICE` to a simulator name or UDID,
or `E2E_ANDROID_DEVICE` to an emulator serial, such as `emulator-5554`.

To run one file, or one test by its line, pass its path:

```sh
yarn test:ios tests/modal.e2e.ts
yarn test:ios tests/modal.e2e.ts:16
```

When a test fails, read `.e2e/results/<test>/trace.md`. It lists each step,
the screen at the failure, and a screenshot.

## Write a test

- Open the example under test with `openExample()` from
  `tests/helpers/rntester.ts`. It launches RNTester fresh and opens the
  example's `rntester://example/<module>/<example>` link, so a test does not
  depend on what an earlier test left on screen.
- Find views by `testID` with `screen.getByTestId()`, or by the text they show
  with `screen.getByText()`. Both match the whole string, case included, and
  fail when more than one view matches.
- Wait for a state with `expect(locator)` or `locator.waitFor()`, never with a
  fixed delay. For a value that settles over time, such as a scroll offset,
  poll it with `expect.poll()`, as `settledOffset()` in
  `tests/helpers/maintain-visible-content-position.ts` does.
- Tag a test that only runs on Release builds with `release-only`, and give a
  platform-specific test `{platforms: ['android']}` or
  `{platforms: ['ios']}`.

## Screenshots

`toHaveScreenshot()` compares a view with a PNG in the
`tests/<file>-snapshots/` directory, one per target and operating system. Take
these screenshots on the CI device of each platform with
`yarn test:<platform> --update-snapshots`, because a screenshot from another
device does not match pixel for pixel.

## Check the code

```sh
yarn typecheck
```

ESLint and Prettier run on these files from the repository root, like on the
rest of the repository.
