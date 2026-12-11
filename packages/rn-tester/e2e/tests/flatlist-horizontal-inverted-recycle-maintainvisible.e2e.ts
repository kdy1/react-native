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

// Items are 200px wide + 4px margin = 204px each
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position when a horizontal inverted list recycles views', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Enable both horizontal and inverted mode
      await screen.getByText(buttonLabel('Horizontal: OFF')).tap();
      await settledOffset(screen);
      await screen.getByText(buttonLabel('Inverted: OFF')).tap();
      await settledOffset(screen);
      // Enable recycling mode (windowSize=2)
      await screen.getByText(buttonLabel('Recycle: OFF')).tap();
      await settledOffset(screen);
      // Scroll to offset 500
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      // Record offset before 50-item prepend
      before = await settledOffset(screen);
      // Prepend 50 items (delta should be ~10200px = 50 * 204)
      await screen.getByText(buttonLabel('Add 50 items at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 10000, 10400);
      // Prepend 1 item (delta should be ~204px)
      before = await settledOffset(screen);
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 200, 208);
      // Reset
      await settledOffset(screen);
      await screen.getByText(buttonLabel('Reset')).tap();
      after = await settledOffset(screen);
      expectBetween(after, 0, 5000);
    });
  },
);
