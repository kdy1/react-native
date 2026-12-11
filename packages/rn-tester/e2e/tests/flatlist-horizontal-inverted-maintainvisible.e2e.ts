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
// In inverted mode, prepending adds items to the right end
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position when a horizontal inverted list is prepended', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Enable horizontal mode
      await screen.getByText(buttonLabel('Horizontal: OFF')).tap();
      await settledOffset(screen);
      // Enable inverted mode
      await screen.getByText(buttonLabel('Inverted: OFF')).tap();
      await settledOffset(screen);
      // Scroll to offset 500
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      // Record offset before prepend
      before = await settledOffset(screen);
      // Prepend 1 item (delta should be ~204px)
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 200, 208);
      // Prepend 3 items (delta should be ~612px)
      before = await settledOffset(screen);
      await screen.getByText(buttonLabel('Add 3 items at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 600, 624);
      // Prepend 3 more items (delta should be ~612px)
      before = await settledOffset(screen);
      await screen.getByText(buttonLabel('Add 3 items at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 600, 624);
      // Reset
      await settledOffset(screen);
      await screen.getByText(buttonLabel('Reset')).tap();
      after = await settledOffset(screen);
      expectBetween(after, 0, 50);
    });
  },
);
