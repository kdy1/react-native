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

// Issue 7.6: Orientation changes — Android horizontal flag is set at constructor
// time and never changes. If the ScrollView's orientation changes after the
// helper is created, MVCP continues on the wrong axis.
//
// This test verifies that MVCP survives an orientation change and continues
// to work correctly after the change.
describe(
  'FlatList maintainVisibleContentPosition',
  {tags: ['release-only']},
  () => {
    test(
      'keeps the position across orientation changes',
      // On Android, the mobile engine rotates the display through user_rotation,
      // which RNTester's fullSensor activity ignores, so the rotation never takes
      // effect.
      {platforms: ['ios']},
      async ({app, device, screen}) => {
        let before: number;
        let after: number;
        await openFlatListExample({app, device, screen});
        // Scroll to offset 100 (within scrollable range)
        await screen.getByText(buttonLabel('ScrollToOffset 100')).tap();
        await settledOffset(screen);
        // Change orientation to landscape
        await device.setOrientation('landscape-left');
        // Prepend — MVCP should still work after orientation change
        before = await settledOffset(screen);
        await screen.getByText(buttonLabel('Add 1 item at top')).tap();
        // Verify delta is ~44px (40px item + 4px margin)
        after = await settledOffset(screen);
        expectBetween(after - before, 42, 46);
        // Change back to portrait
        await device.setOrientation('portrait');
        // Prepend again — verify MVCP works in portrait too
        before = await settledOffset(screen);
        await screen.getByText(buttonLabel('Add 1 item at top')).tap();
        after = await settledOffset(screen);
        expectBetween(after - before, 42, 46);
        await settledOffset(screen);
        await screen.getByText(buttonLabel('Reset')).tap();
        after = await settledOffset(screen);
        expectBetween(after, 0, 50);
      },
    );
  },
);
