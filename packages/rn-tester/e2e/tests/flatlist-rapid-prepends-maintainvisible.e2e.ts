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

// Exercises the throttle edge case where pendingScrollUpdateCount may not decrement
// promptly, blocking render window updates. All prepends fired without waiting.
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position through rapid prepends', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Scroll to offset 500
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      // Record offset before rapid prepends
      before = await settledOffset(screen);
      // Fire 5 rapid prepends without any waits between
      await screen.getByText(buttonLabel('Add 50 items at top')).tap();
      await screen.getByText(buttonLabel('Add 50 items at top')).tap();
      await screen.getByText(buttonLabel('Add 50 items at top')).tap();
      await screen.getByText(buttonLabel('Add 50 items at top')).tap();
      await screen.getByText(buttonLabel('Add 50 items at top')).tap();
      // Wait for everything to settle (all mounts + MVCP corrections + layout)
      // Record offset after everything settles
      after = await settledOffset(screen);
      // Total delta should be approximately 50*5*44 = 11000px
      expectBetween(after - before, 10800, 11200);
      // Reset
      await screen.getByText(buttonLabel('Reset')).tap();
      after = await settledOffset(screen);
      expectBetween(after, 0, 50);
    });
  },
);
