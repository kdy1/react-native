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

// Verifies that after horizontal mode with 50 prepended items and scroll to 500,
// reset returns offset to 0.
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('returns to the start after 50 horizontal prepends and a reset', async ({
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
      // Add 50 items at top (horizontal)
      await screen.getByText(buttonLabel('Add 50 items at top')).tap();
      await settledOffset(screen);
      // Scroll to offset 500
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      // Verify we're at offset ~500
      before = await settledOffset(screen);
      expectBetween(before, 480, 520);
      // Reset - should return to offset 0
      await screen.getByText(buttonLabel('Reset')).tap();
      after = await settledOffset(screen);
      expectBetween(after, 0, 50);
    });
  },
);
