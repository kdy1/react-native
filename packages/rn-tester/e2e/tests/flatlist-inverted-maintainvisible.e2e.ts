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

// Delta is +44 (same as non-inverted) — frame-based delta measures actual frame shift,
// not logical order. Prepending shifts anchor view frame downward in both modes.
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position when an inverted list is prepended', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      await settledOffset(screen);
      // Enable inverted mode
      await screen.getByText(buttonLabel('Inverted: OFF')).tap();
      await settledOffset(screen);
      // Scroll to offset 100 (safe offset within scrollable range)
      await screen.getByText(buttonLabel('ScrollToOffset 100')).tap();
      // Prepend in inverted mode (delta will be +44 since inverted not supported by Fabric MVCP)
      before = await settledOffset(screen);
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 40, 48);
      await settledOffset(screen);
      await screen.getByText(buttonLabel('Reset')).tap();
      after = await settledOffset(screen);
      expectBetween(after, 0, 50);
    });
  },
);
