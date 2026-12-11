/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import type {RNTesterFixtures} from './rntester.ts';
import type {Screen} from 'e2e';

import {openExample} from './rntester.ts';
import {expect} from 'e2e';

const OFFSET_DISPLAY = 'scroll-offset-display';

// How long the offset must hold still before it counts as settled. A scroll
// or momentum updates the offset on every frame, so a pause this long means it
// has stopped. A wait that ends before the list adjusts fails the offset check
// that follows, so a window too short shows up as a failure.
const SETTLE_MS = 300;

/**
 * Opens the FlatList maintainVisibleContentPosition example in portrait.
 */
export async function openFlatListExample(
  fixtures: RNTesterFixtures,
): Promise<void> {
  await fixtures.device.setOrientation('portrait');
  await openExample(
    fixtures,
    'FlatListExample/maintainVisibleContentPosition',
    OFFSET_DISPLAY,
  );
}

/**
 * Opens the ScrollView maintainVisibleContentPosition example in portrait.
 */
export async function openScrollViewExample(
  fixtures: RNTesterFixtures,
): Promise<void> {
  await fixtures.device.setOrientation('portrait');
  await openExample(
    fixtures,
    'ScrollViewMaintainVisibleContentPositionExample',
    OFFSET_DISPLAY,
  );
}

function parseOffset(text: string | null): number {
  // The example shows the offset as `offset:<number>`.
  const match = /^offset:\s*(-?\d+)$/.exec(text?.trim() ?? '');
  if (match == null) {
    throw new Error(`unexpected scroll offset text: ${String(text)}`);
  }
  return Number(match[1]);
}

/**
 * Waits until the example's scroll offset has held still, so a scroll,
 * momentum or layout change has finished, and returns it.
 */
export async function settledOffset(screen: Screen): Promise<number> {
  const display = screen.getByTestId(OFFSET_DISPLAY);
  let offset: number | undefined;
  let since = 0;
  await expect
    .poll(
      async () => {
        const next = parseOffset(await display.textContent());
        const now = Date.now();
        if (next !== offset) {
          offset = next;
          since = now;
        }
        return now - since;
      },
      {
        timeout: 15_000,
        intervals: [100],
        message: 'the scroll offset never held still',
      },
    )
    .toBeGreaterThanOrEqual(SETTLE_MS);
  if (offset === undefined) {
    throw new Error('the scroll offset was never read');
  }
  return offset;
}

/**
 * Checks that `value` is within `[min, max]`.
 */
export function expectBetween(value: number, min: number, max: number): void {
  expect(value).toBeGreaterThanOrEqual(min);
  expect(value).toBeLessThanOrEqual(max);
}
