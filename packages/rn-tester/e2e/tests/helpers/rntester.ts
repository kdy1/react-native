/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import type {App, Locator, Screen} from 'e2e';

import {expect} from 'e2e';

// The parts of the `device` fixture these helpers use. `@e2e-dev/mobile`
// does not export the fixture's type.
type Device = {
  alert(action: 'accept' | 'dismiss'): Promise<void>;
  dismissKeyboard(): Promise<void>;
  setOrientation(
    orientation:
      | 'portrait'
      | 'portrait-upside-down'
      | 'landscape-left'
      | 'landscape-right',
  ): Promise<void>;
};

export type RNTesterFixtures = {app: App; device: Device; screen: Screen};

// A cold start of a Release build can take a while on CI.
const LAUNCH_TIMEOUT = 120_000;

/**
 * Launches RNTester on the component list and waits for it to render.
 */
export async function openComponentList({
  app,
  screen,
}: RNTesterFixtures): Promise<void> {
  await app.open();
  await expect(screen.getByTestId('explorer_search')).toBeVisible({
    timeout: LAUNCH_TIMEOUT,
  });
}

/**
 * Opens an RNTester example through its `rntester://example/<path>` link and
 * waits until `ready` is visible. Pass a test id, or a locator, of a view only
 * that example has.
 *
 * iOS can ask whether to open the link in RNTester. The prompt is accepted
 * when it appears.
 */
export async function openExample(
  fixtures: RNTesterFixtures,
  path: string,
  readyOn: string | Locator,
): Promise<void> {
  const {app, device, screen} = fixtures;
  const ready =
    typeof readyOn === 'string' ? screen.getByTestId(readyOn) : readyOn;
  const prompt = screen.getByRole('alert');
  // A fresh launch drops what an earlier test left on screen, such as an
  // alert, which would keep this example from presenting its own. RNTester
  // subscribes to links only after it renders, and drops a link that arrives
  // earlier, so wait for the component list before sending the link.
  await openComponentList(fixtures);
  await app.open(`/example/${path}`);
  await ready.or(prompt).waitFor({timeout: LAUNCH_TIMEOUT});
  if (await prompt.isVisible()) {
    await device.alert('accept');
  }
  await expect(ready).toBeVisible({timeout: LAUNCH_TIMEOUT});
}

/**
 * Launches RNTester and opens a module from the component list, filtered with
 * the search field. `module` is the module's title, which is also its row's
 * test id.
 */
export async function openModule(
  fixtures: RNTesterFixtures,
  module: string,
): Promise<void> {
  const {screen} = fixtures;
  await openComponentList(fixtures);
  await screen.getByTestId('explorer_search').fill(module);
  await screen.getByTestId(module).tap();
}

/**
 * Filters the examples of the open module with its search field and hides the
 * keyboard.
 */
export async function searchExamples(
  {device, screen}: RNTesterFixtures,
  query: string,
): Promise<void> {
  await screen.getByTestId('example_search').fill(query);
  await device.dismissKeyboard();
}

/**
 * Matches a button label in any case. Android shows the title of a `Button` in
 * upper case.
 */
export function buttonLabel(label: string): RegExp {
  return new RegExp(`^${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
}
