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

// Verifies that scroll position remains stable after momentum scroll completes
// post-prepend. MVCP correction runs asynchronously in didMountItems.
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position through a momentum scroll after a prepend', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Scroll to offset 500
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      // Record offset before prepend
      before = await settledOffset(screen);
      // Prepend 1 item
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      await settledOffset(screen);
      // Start momentum scroll (swipe up quickly)
      await screen.swipe({
        from: {x: '50%', y: '70%'},
        to: {x: '50%', y: '20%'},
        duration: 200,
      });
      // Wait for momentum to fully settle
      // Record offset after momentum settles
      after = await settledOffset(screen);
      // Verify position hasn't drifted — delta should still be ~44px
      // (MVCP correction applied before momentum started, position should be stable)
      expectBetween(after - before, 42, 46);
      // Reset
      await screen.getByText(buttonLabel('Reset')).tap();
      after = await settledOffset(screen);
      expectBetween(after, 0, 50);
    });
  },
);
