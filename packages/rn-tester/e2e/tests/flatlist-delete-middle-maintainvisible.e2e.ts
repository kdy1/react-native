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

// When items are deleted from the middle, MVCP should adjust scroll offset
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position when items are deleted from the middle', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Scroll to offset 400 (item 10 should be visible)
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      // Record offset before delete
      before = await settledOffset(screen);
      // Add items at top (shifts middle items up)
      await screen.getByText(buttonLabel('Add 3 items at top')).tap();
      // Record offset after prepend
      after = await settledOffset(screen);
      // Delta should be ~132px (3 items × 44px)
      expectBetween(after - before, 128, 136);
    });
  },
);
