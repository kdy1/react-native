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

// Verifies the fix for #25239: FlatList keeps its scroll position when items
// are prepended. The offset grows by the height of the prepended items, about
// 44px each with their margin.
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position when items are prepended', async ({
      app,
      device,
      screen,
    }) => {
      await openFlatListExample({app, device, screen});
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();

      let before = await settledOffset(screen);
      await screen.getByText(buttonLabel('Add 1 item at top')).tap();
      let after = await settledOffset(screen);
      expectBetween(after - before, 42, 46);

      for (let i = 0; i < 3; i++) {
        before = after;
        await screen.getByText(buttonLabel('Add 50 items at top')).tap();
        after = await settledOffset(screen);
        expectBetween(after - before, 2180, 2220);
      }
    });
  },
);
