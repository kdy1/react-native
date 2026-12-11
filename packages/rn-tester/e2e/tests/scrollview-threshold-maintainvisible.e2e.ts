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
import {expect} from 'e2e';

// Delta should be ~40px per prepend
describe('ScrollView maintainVisibleContentPosition', () => {
  test('scrolls to the top within autoscrollToTopThreshold', async ({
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
    // Disable threshold
    await screen.getByText(buttonLabel('Threshold: OFF')).tap();
    await settledOffset(screen);
    // Scroll down in ScrollView to reach item 10 area
    await screen.swipe({
      from: {x: '50%', y: '70%'},
      to: {x: '50%', y: '30%'},
      duration: 200,
    });
    // Prepend without threshold
    before = await settledOffset(screen);
    await screen.getByText(buttonLabel('Add 1 item at top')).tap();
    after = await settledOffset(screen);
    expectBetween(after - before, 38, 44);
    // Enable threshold
    await screen.getByText(buttonLabel('Threshold: 100')).tap();
    await settledOffset(screen);
    await screen.getByText(buttonLabel('Reset')).tap();
    after = await settledOffset(screen);
    expectBetween(after, 0, 50);
    // Prepend with threshold enabled (offset ~0 <= threshold 100, should scroll to top)
    await settledOffset(screen);
    await screen.getByText(buttonLabel('Add 1 item at top')).tap();
    after = await settledOffset(screen);
    expect(after).toBeLessThanOrEqual(10);
  });
});
