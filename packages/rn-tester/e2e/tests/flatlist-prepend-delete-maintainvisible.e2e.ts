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

// Verifies MVCP when items are prepended and deleted in the same setData call.
// Net effect: -2 items (prepend 1, remove 3 from bottom).
// The native side is unaffected by bottom deletes since MVCP only looks at
// the first visible view, but re-ordering edge case is untested.
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position when a prepend and a delete land together', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Scroll to offset 100
      await screen.getByText(buttonLabel('ScrollToOffset 100')).tap();
      // Record offset before prepend+delete
      before = await settledOffset(screen);
      // Prepend 1 item and remove 3 from bottom in same batch (net -2 items)
      await screen.getByText(buttonLabel('Add + Remove (net -2)')).tap();
      // settledOffset waits for layout and the MVCP correction to finish
      after = await settledOffset(screen);
      // Delta should be approximately 44px (one prepended item with margin)
      // Bottom deletes don't affect MVCP since anchor is at top of viewport
      expectBetween(after - before, 40, 50);
      // Reset
      await screen.getByText(buttonLabel('Reset')).tap();
      after = await settledOffset(screen);
      expectBetween(after, 0, 50);
    });
  },
);
