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

// Simulates scroll-to-top then prepend (like pull-to-refresh with new items)
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position when items are prepended after a pull to refresh', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Scroll to offset 200
      await screen.getByText(buttonLabel('ScrollToOffset 100')).tap();
      // Record offset before prepend
      before = await settledOffset(screen);
      // Scroll to top (simulates pull-to-refresh pull)
      await screen.swipe({
        from: {x: '50%', y: '70%'},
        to: {x: '50%', y: '30%'},
        duration: 200,
      });
      await settledOffset(screen);
      // Add items at top (simulates refresh with new data)
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      // Record offset after prepend
      after = await settledOffset(screen);
      // Delta should be ~44px (one item with margin)
      expectBetween(after - before, 42, 46);
    });
  },
);
