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

describe('SectionList', () => {
  test('calls onEndReached', async ({app, device, screen}) => {
    await openExample(
      {app, device, screen},
      'SectionList/onEndReached',
      'start_test',
    );

    await screen.getByTestId('start_test').tap();

    await expect(screen.getByTestId('output')).toHaveText('onEndReached');
  });

  test('reports the first items of a horizontal list without interaction', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'SectionList/onViewableItemsChanged-horizontal-noWaitForInteraction',
      'section-list-viewability-horizontal-no-wait',
    );

    await expect(screen.getByTestId('output')).toHaveText(/Pizza/);
  });

  test('reports items scrolled into a horizontal list', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'SectionList/onViewableItemsChanged-horizontal-waitForInteraction',
      'section-list-viewability-horizontal-wait',
    );

    // Android can clip accessibility bounds at the edge of the viewport.
    // Revealing the next item brings Cheesecake fully into view.
    await screen
      .getByTestId('section_list')
      .scrollUntilVisible(screen.getByTestId('Brownie'), {
        direction: 'right',
        timeout: 120_000,
      });

    await expect(screen.getByTestId('output')).toHaveText(/Cheesecake/, {
      timeout: 30_000,
    });
  });

  test(
    'reports items scrolled into a vertical list',
    {platforms: ['android']},
    async ({app, device, screen}) => {
      await openExample(
        {app, device, screen},
        'SectionList/onViewableItemsChanged-waitForInteraction',
        'section-list-viewability-vertical-wait',
      );

      await screen
        .getByTestId('section_list')
        .scrollUntilVisible(screen.getByText('Brownie'), {timeout: 60_000});

      await expect(screen.getByTestId('output')).toHaveText(/Cheesecake/, {
        timeout: 30_000,
      });
    },
  );
});
