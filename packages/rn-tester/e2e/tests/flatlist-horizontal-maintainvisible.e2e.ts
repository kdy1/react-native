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

// Horizontal: items are 200px wide, delta should be ~204px (200px + 4px margin)
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position when a horizontal list is prepended', async ({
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
      // Scroll to offset 500
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      // Prepend in horizontal mode
      before = await settledOffset(screen);
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 202, 206);
      await settledOffset(screen);
      await screen.getByText(buttonLabel('Reset')).tap();
      after = await settledOffset(screen);
      expectBetween(after, 0, 50);
    });
  },
);
