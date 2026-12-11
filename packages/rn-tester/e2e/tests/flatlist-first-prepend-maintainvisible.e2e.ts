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

// Single prepend with fixed-height items: delta should be ~44px (40px height + 4px margin)
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position on the first prepend', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Scroll to offset 500
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      // Record offset before prepend (element may be off-screen but still accessible)
      before = await settledOffset(screen);
      // Add 1 item at top
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      // Record offset after prepend
      after = await settledOffset(screen);
      // Verify delta is ~44px (40px height + 4px margin)
      expectBetween(after - before, 42, 46);
    });
  },
);
