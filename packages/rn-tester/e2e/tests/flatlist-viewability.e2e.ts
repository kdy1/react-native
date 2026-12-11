/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import {openExample} from './helpers/rntester.ts';
import {describe, test} from '@e2e-dev/mobile';
import {expect} from 'e2e';

describe('FlatList onViewableItemsChanged', () => {
  test('reports the first items of a horizontal list without interaction', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'FlatListExample/onViewableItemsChanged-horizontal-noWaitForInteraction',
      'flat-list-viewability-horizontal-no-wait',
    );

    await expect(screen.getByTestId('output')).toHaveText(/Pizza, Burger/);
  });

  test('reports items scrolled into a horizontal list', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'FlatListExample/onViewableItemsChanged-horizontal-waitForInteraction',
      'flat-list-viewability-horizontal-wait',
    );

    // Android can clip accessibility bounds at the edge of the viewport.
    // Revealing the next item brings Cheesecake fully into view.
    await screen
      .getByTestId('flat_list')
      .scrollUntilVisible(screen.getByText('Brownie'), {
        direction: 'right',
        timeout: 60_000,
      });

    await expect(screen.getByTestId('output')).toHaveText(/Cheesecake/, {
      timeout: 30_000,
    });
  });

  test('reports items scrolled into a vertical list', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'FlatListExample/onViewableItemsChanged-waitForInteraction',
      'flat-list-viewability-vertical-wait',
    );

    await screen
      .getByTestId('flat_list')
      .scrollUntilVisible(screen.getByText('Cheesecake'), {timeout: 60_000});

    await expect(screen.getByTestId('output')).toHaveText(
      /Cheesecake, Brownie/,
      {timeout: 30_000},
    );
  });
});
