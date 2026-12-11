/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import {
  openFlatListExample,
  settledOffset,
} from './helpers/maintain-visible-content-position.ts';
import {buttonLabel} from './helpers/rntester.ts';
import {describe, test} from '@e2e-dev/mobile';
import {expect} from 'e2e';

// When the anchor item (first visible) is deleted, MVCP should select a new anchor
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test('restores the list after the anchor item is deleted', async ({
      app,
      device,
      screen,
    }) => {
      await openFlatListExample({app, device, screen});
      // Scroll to offset 200 (item 5 should be visible)
      await screen.getByText(buttonLabel('ScrollToOffset 100')).tap();
      // Record offset before delete
      await settledOffset(screen);
      // Clear the list (simulates delete of all items including anchor)
      await screen.getByText(buttonLabel('Clear (empty list)')).tap();
      await settledOffset(screen);
      // Reset to restore items
      await screen.getByText(buttonLabel('Reset')).tap();
      await settledOffset(screen);
      // Verify list is restored
      await expect(screen.getByText('0').first()).toBeVisible();
    });
  },
);
