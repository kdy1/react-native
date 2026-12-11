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
  openFlatListExample,
  settledOffset,
} from './helpers/maintain-visible-content-position.ts';
import {buttonLabel} from './helpers/rntester.ts';
import {describe, test} from '@e2e-dev/mobile';

// Items are 40px tall + 4px margin = 44px each
// With windowSize=3, only ~3 pages of items are rendered
// In inverted mode, items display in reverse order but MVCP delta behavior is the same
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position when an inverted list recycles views', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Enable inverted mode
      await screen.getByText(buttonLabel('Inverted: OFF')).tap();
      await settledOffset(screen);
      // Enable recycling (windowSize=3)
      await screen.getByText(buttonLabel('Recycle: OFF')).tap();
      await settledOffset(screen);
      // Scroll to offset 100 (within initial 20-item range)
      await screen.getByText(buttonLabel('ScrollToOffset 100')).tap();
      // Record offset before 50-item prepend
      before = await settledOffset(screen);
      // Prepend 50 items (delta should be ~2200px = 50 * 44)
      await screen.getByText(buttonLabel('Add 50 items at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 2100, 2300);
      // Scroll to offset 500 (now within range after 70 items)
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      // Prepend 1 item (delta should be ~44px)
      before = await settledOffset(screen);
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 40, 48);
      // Reset
      await settledOffset(screen);
      await screen.getByText(buttonLabel('Reset')).tap();
      after = await settledOffset(screen);
      expectBetween(after, 0, 50);
    });
  },
);
