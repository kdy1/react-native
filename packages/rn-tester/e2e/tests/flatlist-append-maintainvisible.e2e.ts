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

// Appending items should NOT affect scroll offset (delta ~0)
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position when items are appended', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Scroll to offset 500
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      // Append item (should NOT affect scroll offset)
      before = await settledOffset(screen);
      await screen.getByText(buttonLabel('Add 1 item at bottom')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, -5, 5);
      // Multiple appends
      before = await settledOffset(screen);
      await screen.getByText(buttonLabel('Add 1 item at bottom')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, -5, 5);
      await settledOffset(screen);
      await screen.getByText(buttonLabel('Reset')).tap();
      after = await settledOffset(screen);
      expectBetween(after, 0, 50);
    });
  },
);
