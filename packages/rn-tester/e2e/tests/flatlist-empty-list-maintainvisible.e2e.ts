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

// Issue: Empty list nil frame — when list is empty and MVCP prop is set,
// _firstVisibleView.frame on nil returns {0,0}, causing incorrect scroll
// correction.
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position after the list was empty', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      // Scroll to item 10
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      await settledOffset(screen);
      // Clear the list (empty list)
      await screen.getByText(buttonLabel('Clear (empty list)')).tap();
      await settledOffset(screen);
      // Reset data (repopulate)
      await screen.getByText(buttonLabel('Reset')).tap();
      await settledOffset(screen);
      // Scroll to item 10 again and prepend — verify MVCP still works after empty
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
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
