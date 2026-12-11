/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import {
  expectBetween,
  openScrollViewExample,
  settledOffset,
} from './helpers/maintain-visible-content-position.ts';
import {buttonLabel} from './helpers/rntester.ts';
import {describe, test} from '@e2e-dev/mobile';

// Delta should be ~40px per prepend
describe('ScrollView maintainVisibleContentPosition', () => {
  test('keeps the position with minIndexForVisible', async ({
    app,
    device,
    screen,
  }) => {
    let before: number;
    let after: number;
    await openScrollViewExample({app, device, screen});
    // Change to portrait
    await device.setOrientation('portrait');
    await settledOffset(screen);
    // Set minIndexForVisible to 0
    await screen.getByText(buttonLabel('minIndex: 0')).tap();
    await settledOffset(screen);
    // Scroll down in ScrollView to reach item 10 area
    await screen.swipe({
      from: {x: '50%', y: '70%'},
      to: {x: '50%', y: '30%'},
      duration: 200,
    });
    // Prepend
    before = await settledOffset(screen);
    await screen.getByText(buttonLabel('Add 1 item at top')).tap();
    after = await settledOffset(screen);
    expectBetween(after - before, 38, 44);
    // Multiple prepends
    before = await settledOffset(screen);
    await screen.getByText(buttonLabel('Add 1 item at top')).tap();
    after = await settledOffset(screen);
    expectBetween(after - before, 38, 44);
    await settledOffset(screen);
    await screen.getByText(buttonLabel('Reset')).tap();
    after = await settledOffset(screen);
    expectBetween(after, 0, 50);
  });
});
