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

// Issue: scrollToOffset additive conflict — programmatic scrollToOffset
// during MVCP active causes additive correction (MVCP delta added on top
// of the scrollTo target).
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('scrolls to the requested offset after a prepend', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      let scrollToOffsetResult: number;
      await openFlatListExample({app, device, screen});
      // Scroll to offset 100 (within scrollable range for 20 items)
      await screen.getByText(buttonLabel('ScrollToOffset 100')).tap();
      // Record offset before prepend
      before = await settledOffset(screen);
      // Prepend 1 item — offset should increase by ~44px
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 42, 46);
      // Now call scrollToOffset(100) — should land at ~100, NOT ~100 + MVCP delta
      await screen.getByText(buttonLabel('ScrollToOffset 100')).tap();
      // Verify scroll position is approximately 100 (not 100 + 44 = 144)
      scrollToOffsetResult = await settledOffset(screen);
      expectBetween(scrollToOffsetResult, 90, 110);
      // Prepend again after scrollToOffset — verify MVCP still works correctly
      before = await settledOffset(screen);
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 42, 46);
      await settledOffset(screen);
      await screen.getByText(buttonLabel('Reset')).tap();
      after = await settledOffset(screen);
      expectBetween(after, 0, 50);
    });
  },
);
