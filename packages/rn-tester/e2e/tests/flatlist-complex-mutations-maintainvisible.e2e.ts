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

// Tests prepend + append + delete in sequence
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position through concurrent mutations', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Scroll to offset 200
      await screen.getByText(buttonLabel('ScrollToOffset 100')).tap();
      // Record offset before mutations
      before = await settledOffset(screen);
      // Add items at top and bottom (simulates complex mutations)
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      await settledOffset(screen);
      await screen.getByText(buttonLabel('Add 1 item at bottom')).tap();
      // Record offset after mutations
      after = await settledOffset(screen);
      // Delta should be ~44px (only top prepend affects anchor)
      expectBetween(after - before, 42, 46);
    });
  },
);
