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
import {expect} from 'e2e';

describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('keeps the position on a prepend with removeClippedSubviews', async ({
      app,
      device,
      screen,
    }) => {
      let before: number;
      let after: number;
      await openFlatListExample({app, device, screen});
      await screen.getByText(buttonLabel('Clip: default')).tap();
      await settledOffset(screen);
      await screen.getByText(buttonLabel('ScrollToOffset 500')).tap();
      before = await settledOffset(screen);
      // 50 x 44px = 2200px
      await screen.getByText(buttonLabel('Add 50 items at top')).tap();
      after = await settledOffset(screen);
      expectBetween(after - before, 2190, 2210);
      // Not a blank list
      await expect(screen.getByText('12').first()).toBeVisible();
    });
  },
);
